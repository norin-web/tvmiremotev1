import { mkdir, copyFile } from 'node:fs/promises';
const routes = ['app', 'about', 'support', 'contact', 'feedback'];
await copyFile('dist/index.html', 'dist/404.html');
for (const route of routes) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}
