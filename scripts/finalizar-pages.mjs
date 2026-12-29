import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const build = fileURLToPath(new URL('../app/build/', import.meta.url));
copyFileSync(build + '404.html', build + 'index.html');
mkdirSync(build + 'editor', { recursive: true });
copyFileSync(build + '404.html', build + 'editor/index.html');
writeFileSync(build + '.nojekyll', '');
console.log('Pages: entrada inicial, editor e fallback gerados.');
