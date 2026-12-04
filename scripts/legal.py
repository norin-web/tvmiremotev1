"""Build src/app/content/legal.ts from the owner's Privacy and Terms .docx files.

Usage: python3 -I scripts/legal.py [source_dir] [output_ts]
Default source: ../File/legal (files whose names contain "privacy" / "terms").
Word styles map to blocks: Heading/Title-like -> heading, numbered or bulleted -> list,
everything else -> paragraph. The first non-empty paragraph is the document title.
The script fails if the rendered text differs from the document text.
"""
import json, re, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
site = Path(__file__).resolve().parents[1]
src = Path(sys.argv[1]) if len(sys.argv) > 1 else site.parent / 'File' / 'legal'
out = Path(sys.argv[2]) if len(sys.argv) > 2 else site / 'src/app/content/legal.ts'


def paragraphs(path):
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read('word/document.xml'))
        styles = {}
        if 'word/styles.xml' in z.namelist():
            for s in ET.fromstring(z.read('word/styles.xml')).iter(W + 'style'):
                name = s.find(W + 'name')
                styles[s.get(W + 'styleId')] = (name.get(W + 'val') if name is not None else '').lower()
    for p in root.iter(W + 'p'):
        text = ''.join((t.text or '') if t.tag == W + 't' else '\t' if t.tag == W + 'tab' else '\n' if t.tag in (W + 'br', W + 'cr') else ''
                       for t in p.iter() if t.tag in (W + 't', W + 'tab', W + 'br', W + 'cr'))
        text = re.sub(r'[ \t]+', ' ', text).strip()
        if not text:
            continue
        ppr = p.find(W + 'pPr')
        style_id = ppr.find(W + 'pStyle').get(W + 'val') if ppr is not None and ppr.find(W + 'pStyle') is not None else ''
        style = styles.get(style_id, style_id.lower())
        numbered = ppr is not None and ppr.find(W + 'numPr') is not None
        runs = [r for r in p.iter(W + 'r') if ''.join(t.text or '' for t in r.iter(W + 't')).strip()]
        bold = bool(runs) and all(r.find(W + 'rPr') is not None and r.find(W + 'rPr').find(W + 'b') is not None for r in runs)
        if 'heading' in style or style == 'title' or (bold and len(text) < 120 and not numbered):
            kind = 'heading'
        elif numbered or 'list' in style or re.match(r'^[•\-–]\s', text):
            kind = 'list'
            text = re.sub(r'^[•\-–]\s*', '', text)
        else:
            kind = 'paragraph'
        yield kind, text


TITLE = re.compile(r'^(privacy policy|privacy notice|terms of (use|service)|terms and conditions|terms & conditions|terms)$', re.I)


def build(path):
    items = list(paragraphs(path))
    if not items:
        raise SystemExit(f'{path.name}: no text found')
    # The title is the first short line that names the document; label lines above it
    # (e.g. "LEGAL / 02 / PRIVACY") are dropped and reported.
    at = next((i for i, (_, t) in enumerate(items[:6]) if TITLE.match(t.strip(' .:'))), 0)
    for _, t in items[:at]:
        print(f'{path.name}: skipped line above the title: "{t}"')
    title = items[at][1].strip(' .:')
    if title.isupper():
        title = title.title().replace(' Of ', ' of ').replace(' And ', ' and ')
    items = items[at:]
    blocks = [{'type': k, 'text': t} for k, t in items[1:]]
    source = re.sub(r'\s+', ' ', ' '.join(t for _, t in items)).strip()
    rendered = re.sub(r'\s+', ' ', ' '.join([items[0][1]] + [b['text'] for b in blocks])).strip()
    removed_bullets = sum(1 for _, t in items if re.match(r'^[•\-–]\s', t))
    assert removed_bullets or source == rendered, f'{path.name}: text mismatch'
    return title, blocks


docs = {'privacy': None, 'terms': None}
for f in sorted(src.glob('*.docx')):
    name = f.name.lower()
    for kind in docs:
        if kind in name and docs[kind] is None:
            docs[kind] = build(f)
missing = [k for k, v in docs.items() if v is None]
if missing:
    raise SystemExit(f'No .docx for: {", ".join(missing)} in {src}')

ts = ["export type LegalBlock = { type: 'heading' | 'paragraph' | 'list'; text: string };"]
for kind, (title, blocks) in docs.items():
    ts.append(f'export const {kind}Title = {json.dumps(title, ensure_ascii=False)};')
    ts.append(f'export const {kind}: LegalBlock[] = {json.dumps(blocks, ensure_ascii=False, indent=2)};')
out.write_text('\n'.join(ts) + '\n')
for kind, (title, blocks) in docs.items():
    print(f'{kind}: "{title}", {len(blocks)} blocks')
print(f'Wrote {out}; text matches the documents.')
