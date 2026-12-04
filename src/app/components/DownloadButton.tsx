import { site } from '../content/site';

function AppleMark() {
  return <svg className="apple-mark" viewBox="0 0 24 24" width="21" height="24" fill="currentColor" aria-hidden="true"><path d="M16.55 12.73c.02 3.17 2.78 4.23 2.81 4.24-.02.08-.44 1.5-1.45 2.97-.87 1.27-1.77 2.54-3.19 2.56-1.4.03-1.85-.83-3.45-.83-1.59 0-2.09.81-3.41.86-1.37.05-2.42-1.37-3.3-2.64C2.77 17.3 1.4 12.59 3.24 9.41c.91-1.58 2.54-2.58 4.31-2.61 1.35-.03 2.62.91 3.45.91.82 0 2.37-1.13 4-0.96.68.03 2.59.28 3.82 2.08-.1.06-2.28 1.33-2.26 3.9ZM13.91 5.12c.73-.88 1.23-2.09 1.1-3.31-1.06.04-2.35.71-3.11 1.59-.68.78-1.28 2.03-1.12 3.22 1.18.09 2.39-.6 3.13-1.5Z" /></svg>;
}

export function DownloadButton({ large = false }: { large?: boolean }) {
  const content = <><AppleMark /><span>Download</span></>;
  const className = `download-button${large ? ' download-large' : ''}`;
  return site.appStoreId
    ? <a className={className} href={`https://apps.apple.com/app/id${site.appStoreId}`} target="_blank" rel="noreferrer">{content}</a>
    : <button className={className} disabled>{content}</button>;
}
