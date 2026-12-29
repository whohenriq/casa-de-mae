import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const [source, category, name] = process.argv.slice(2);
if (!source || !['atual', 'propostas'].includes(category) || !/^[a-z0-9][a-z0-9-]*$/.test(name ?? '')) {
  console.error('Uso: node scripts/versionar-planta.mjs arquivo.json atual|propostas nome-sem-acentos');
  process.exit(1);
}
const project = JSON.parse(readFileSync(resolve(source), 'utf8'));
if (!project.id || !Array.isArray(project.floors) || !project.floors.length) {
  throw new Error('Exporte o JSON nativo do OpenPlan3D, com id e floors.');
}
const directory = fileURLToPath(new URL('../plantas/' + category + '/', import.meta.url));
mkdirSync(directory, { recursive: true });
const target = directory + name + '.json';
writeFileSync(target, JSON.stringify(project, null, 2) + '\n');
console.log('Planta preparada: ' + target);
console.log('Confira a alteração e faça commit. A validação completa roda no CI.');
