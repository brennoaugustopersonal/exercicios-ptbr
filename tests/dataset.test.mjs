import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data', 'exercises.json'), 'utf8'));
const ex = data.exercises;

test('dataset tem 100+ exercícios e count bate', () => {
  assert.ok(ex.length >= 100);
  assert.equal(data.count, ex.length);
});

test('ids são únicos e slugs válidos', () => {
  assert.equal(new Set(ex.map((e) => e.id)).size, ex.length);
  for (const e of ex) assert.match(e.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test('todo exercício tem nome PT e EN', () => {
  for (const e of ex) {
    assert.ok(e.name_pt.length >= 3, e.id);
    assert.ok(e.name_en.length >= 3, e.id);
  }
});

test('cobertura: todos os grandes grupos e equipamentos variados', () => {
  const groups = new Set(ex.map((e) => e.muscle_group));
  for (const g of ['peito', 'costas', 'ombros', 'biceps', 'triceps', 'quadriceps',
                   'posterior_coxa', 'gluteos', 'panturrilhas', 'abdomen'])
    assert.ok(groups.has(g), `grupo ausente: ${g}`);
  assert.ok(new Set(ex.map((e) => e.equipment)).size >= 8);
  assert.ok(new Set(ex.map((e) => e.movement_pattern)).size >= 15);
  assert.deepEqual(new Set(ex.map((e) => e.level)),
    new Set(['iniciante', 'intermediario', 'avancado']));
});

test('tags de biomecânica presentes; tags de dor são arrays', () => {
  for (const e of ex) {
    assert.ok(e.biomechanics_tags.length >= 1, e.id);
    assert.ok(Array.isArray(e.pain_consideration_tags), e.id);
    assert.ok(e.primary_muscles.length >= 1, e.id);
  }
});

test('script de validação passa (exit 0)', () => {
  const out = execFileSync('node', [join(root, 'scripts', 'validate.mjs')], { encoding: 'utf8' });
  assert.match(out, /Dataset válido/);
});
