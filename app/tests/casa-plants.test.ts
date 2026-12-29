import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { readProject } from '$lib/utils/projectValidation';
function files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? files(path) : entry.name.endsWith('.json') ? [path] : [];
  });
}
for (const path of files(resolve(process.cwd(), '../plantas'))) {
  test(`planta nativa válida: ${path}`, () => {
    const project = readProject(JSON.parse(readFileSync(path, 'utf8')));
    expect(project.floors.length).toBeGreaterThan(0);
  });
}
