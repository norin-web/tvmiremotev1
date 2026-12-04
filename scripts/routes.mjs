import { mkdir, copyFile, readFile } from 'node:fs/promises';
const routes = ['app', 'about', 'support', 'contact', 'feedback'];
// Legal routes are published only once scripts/legal.py has filled them from the .docx files.
const legal = await readFile('src/app/content/legal.ts', 'utf8');
for (const kind of ['privacy', 'terms']) if (!new RegExp(`export const ${kind}: LegalBlock\\[\\] = \\[\\];`).test(legal)) routes.push(kind);
await copyFile('dist/index.html', 'dist/404.html');
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}
console.log('Routes:', routes.join(', '));
