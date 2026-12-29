import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { readProject } from '$lib/utils/projectValidation';
import { resolveRoomGeometry } from '$lib/utils/roomDetection';

const project = readProject(JSON.parse(readFileSync(resolve('../plantas/propostas/base-dois-quartos.json'), 'utf8')));
const floor = project.floors[0];

test('modelo contém os ambientes solicitados e respeita o terreno 14 × 30 m', () => {
  expect(floor.rooms.map(room => room.name)).toEqual(expect.arrayContaining([
    'Quarto 1', 'Quarto 2', 'Banheiro', 'Sala', 'Cozinha', 'Alpendre / área de serviço', 'Quintal livre',
  ]));
  const points = floor.walls.flatMap(wall => [wall.start, wall.end]);
  expect(Math.max(...points.map(point => point.x)) - Math.min(...points.map(point => point.x))).toBe(1400);
  expect(Math.max(...points.map(point => point.y)) - Math.min(...points.map(point => point.y))).toBe(3000);
  expect(resolveRoomGeometry(floor)).toHaveLength(8);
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

test('modelo não contém móveis e a prévia publicada corresponde à versionada', () => {
  expect(floor.furniture).toHaveLength(0);
  expect(readFileSync('static/base-dois-quartos.svg', 'utf8')).toBe(readFileSync('../exportacoes/base-dois-quartos.svg', 'utf8'));
});

test('portão frontal permite entrada e o telhado fica sobre a casa', () => {
  const gate = floor.doors.find(door => door.id === 'portao-madeira')!;
  const wall = floor.walls.find(item => item.id === gate.wallId)!;
  expect(wall.start.y).toBe(3000);
  expect(wall.end.y).toBe(3000);
  expect(Math.min(wall.start.x, wall.end.x) + gate.position * Math.abs(wall.end.x - wall.start.x)).toBeLessThan(800);
  expect(floor.roof).toMatchObject({ shape: 'gable' });
});

test('fachada junto à rua e alpendre com meia parede e pilar', () => {
  const facade = floor.walls.filter(w => ['w2', 'w3'].includes(w.id));
  expect(facade).toHaveLength(2);
  for (const wall of facade) expect([wall.start.y, wall.end.y]).toEqual([3000, 3000]);
  const halfWall = floor.walls.find(w => w.id === 'meia-parede-alpendre')!;
  expect(halfWall.start).toEqual({ x: 1100, y: 1700 });
  expect(halfWall.end).toEqual({ x: 1400, y: 1700 });
  expect(halfWall.height).toBeGreaterThan(0);
  expect(halfWall.height).toBeLessThan(200);
  expect(floor.columns.find(column => column.id === 'pilar-alpendre')?.position).toEqual(halfWall.start);
});

 test('planta detecta dois quartos seguidos de banheiro da rua aos fundos', () => {
  const faces = resolveRoomGeometry(floor);
  const row = faces.filter(face => ['Quarto 1', 'Quarto 2', 'Banheiro'].includes(face.room.name))
    .map(face => ({ name: face.room.name, y: face.polygon.reduce((sum, point) => sum + point.y, 0) / face.polygon.length }))
    .sort((a, b) => b.y - a.y);
  expect(row.map(face => face.name)).toEqual(['Quarto 1', 'Quarto 2', 'Banheiro']);
});
