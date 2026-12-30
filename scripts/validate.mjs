#!/usr/bin/env node
// Validador do dataset — Node.js puro, zero dependências externas.
// Uso: node scripts/validate.mjs [caminho-do-json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = process.argv[2] ?? join(root, 'data', 'exercises.json');
const schemaPath = join(root, 'schema', 'exercises.schema.json');

const data = JSON.parse(readFileSync(dataPath, 'utf8'));
const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
const defs = schema.$defs.exercise.properties;
const errors = [];
const fail = (msg) => errors.push(msg);

const enumOf = (field) => new Set(defs[field].enum);
const GROUPS = enumOf('muscle_group');
const EQUIPMENT = enumOf('equipment');
const PATTERNS = enumOf('movement_pattern');
const LEVELS = enumOf('level');
const BIOMECH = new Set(defs.biomechanics_tags.items.enum);
const PAIN = new Set(defs.pain_consideration_tags.items.enum);
const REQUIRED = schema.$defs.exercise.required;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// --- nível do arquivo ---
if (!/^\d+\.\d+\.\d+$/.test(data.version ?? '')) fail('version deve ser semver (ex.: 1.0.0)');
if (data.language !== 'pt-BR') fail('language deve ser "pt-BR"');
if (data.license !== 'MIT') fail('license deve ser "MIT"');
if (!Array.isArray(data.exercises)) fail('exercises deve ser um array');
const exercises = Array.isArray(data.exercises) ? data.exercises : [];
if (exercises.length < 100) fail(`dataset precisa de 100+ exercícios (tem ${exercises.length})`);
if (data.count !== exercises.length) fail(`count (${data.count}) != exercises.length (${exercises.length})`);

// --- cada exercício ---
const seenIds = new Set();
const seenNames = new Set();
for (const [i, ex] of exercises.entries()) {
  const at = `exercises[${i}]${ex?.id ? ` (${ex.id})` : ''}`;
  for (const field of REQUIRED) if (!(field in ex)) fail(`${at}: campo obrigatório ausente: ${field}`);
  for (const field of Object.keys(ex)) if (!REQUIRED.includes(field)) fail(`${at}: campo desconhecido: ${field}`);

  if (!SLUG.test(ex.id ?? '')) fail(`${at}: id fora do padrão slug`);
  if (seenIds.has(ex.id)) fail(`${at}: id duplicado`);
  seenIds.add(ex.id);

  for (const f of ['name_pt', 'name_en']) {
    if (typeof ex[f] !== 'string' || ex[f].trim().length < 3) fail(`${at}: ${f} inválido`);
  }
  const nameKey = (ex.name_pt ?? '').toLowerCase();
  if (seenNames.has(nameKey)) fail(`${at}: name_pt duplicado`);
  seenNames.add(nameKey);

  if (!GROUPS.has(ex.muscle_group)) fail(`${at}: muscle_group inválido: ${ex.muscle_group}`);
  if (!EQUIPMENT.has(ex.equipment)) fail(`${at}: equipment inválido: ${ex.equipment}`);
  if (!PATTERNS.has(ex.movement_pattern)) fail(`${at}: movement_pattern inválido: ${ex.movement_pattern}`);
  if (!LEVELS.has(ex.level)) fail(`${at}: level inválido: ${ex.level}`);
  if (typeof ex.unilateral !== 'boolean') fail(`${at}: unilateral deve ser boolean`);

  for (const f of ['primary_muscles', 'secondary_muscles']) {
    if (!Array.isArray(ex[f]) || ex[f].some((m) => typeof m !== 'string' || m.trim().length < 2))
      fail(`${at}: ${f} deve ser array de strings`);
    if (new Set(ex[f]).size !== ex[f]?.length) fail(`${at}: ${f} com duplicatas`);
  }
  if (Array.isArray(ex.primary_muscles) && ex.primary_muscles.length === 0)
    fail(`${at}: primary_muscles não pode ser vazio`);

  for (const [f, allowed] of [['biomechanics_tags', BIOMECH], ['pain_consideration_tags', PAIN]]) {
    if (!Array.isArray(ex[f])) { fail(`${at}: ${f} deve ser array`); continue; }
    for (const tag of ex[f]) if (!allowed.has(tag)) fail(`${at}: tag inválida em ${f}: ${tag}`);
    if (new Set(ex[f]).size !== ex[f].length) fail(`${at}: ${f} com duplicatas`);
  }
  if (Array.isArray(ex.biomechanics_tags) && ex.biomechanics_tags.length === 0)
    fail(`${at}: biomechanics_tags não pode ser vazio`);
  // coerência: flag unilateral <-> tag unilateral
  if (Array.isArray(ex.biomechanics_tags) &&
      ex.unilateral !== ex.biomechanics_tags.includes('unilateral'))
    fail(`${at}: unilateral=${ex.unilateral} não bate com biomechanics_tags`);
}

if (errors.length) {
  console.error(`✗ Validação falhou com ${errors.length} erro(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const by = (f) => exercises.reduce((acc, e) => ((acc[e[f]] = (acc[e[f]] ?? 0) + 1), acc), {});
console.log(`✓ Dataset válido: ${exercises.length} exercícios (versão ${data.version})`);
console.log('  grupos:', JSON.stringify(by('muscle_group')));
console.log('  equipamentos:', JSON.stringify(by('equipment')));
console.log('  níveis:', JSON.stringify(by('level')));
