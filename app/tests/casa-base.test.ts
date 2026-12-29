import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { readProject } from '$lib/utils/projectValidation';
import { resolveRoomGeometry } from '$lib/utils/roomDetection';
import { furnitureCatalog } from '$lib/utils/furnitureCatalog';

const project = readProject(JSON.parse(readFileSync(resolve('../plantas/propostas/base-dois-quartos.json'), 'utf8')));
const floor = project.floors[0];

test('modelo contém os ambientes solicitados e respeita o terreno 14 × 30 m', () => {
  expect(floor.rooms.map(room => room.name)).toEqual(expect.arrayContaining([
    'Quarto 1', 'Quarto 2', 'Banheiro', 'Sala', 'Cozinha', 'Alpendre / área de serviço', 'Jardim frontal', 'Quintal livre',
  ]));
  const points = floor.walls.flatMap(wall => [wall.start, wall.end]);
  expect(Math.max(...points.map(point => point.x)) - Math.min(...points.map(point => point.x))).toBe(1400);
  expect(Math.max(...points.map(point => point.y)) - Math.min(...points.map(point => point.y))).toBe(3000);
  expect(resolveRoomGeometry(floor)).toHaveLength(9);
});

test('portas e janelas cabem inteiras na parede de referência', () => {
  for (const opening of [...floor.doors, ...floor.windows]) {
    const wall = floor.walls.find(wall => wall.id === opening.wallId)!;
    const length = Math.hypot(wall.end.x - wall.start.x, wall.end.y - wall.start.y);
    const centre = opening.position * length;
    expect(centre - opening.width / 2, opening.id).toBeGreaterThanOrEqual(5);
    expect(length - centre - opening.width / 2, opening.id).toBeGreaterThanOrEqual(5);
  }
});

test('móveis têm modelos conhecidos e a prévia publicada corresponde à versionada', () => {
  const ids = new Set(furnitureCatalog.map(item => item.id));
  for (const item of floor.furniture) expect(ids.has(item.catalogId), item.catalogId).toBe(true);
  expect(readFileSync('static/base-dois-quartos.svg', 'utf8')).toBe(readFileSync('../exportacoes/base-dois-quartos.svg', 'utf8'));
});
