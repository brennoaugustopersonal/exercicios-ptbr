# Exercícios PT-BR (Brazilian Portuguese Exercise Dataset)

An open JSON dataset of strength-training and conditioning exercises with names in **Brazilian Portuguese and English**, muscle group, primary/secondary muscles, equipment, movement pattern, level, and **biomechanics** and **pain-consideration** tags.

Built for anyone shipping a workout app, spreadsheet, bot, or fitness content in Portuguese who does not want to hand-translate a foreign dataset — or invent exercise names.

> Versão em português: [README.md](README.md)

## What's inside

- [`data/exercises.json`](data/exercises.json) — **116 real, varied exercises** (barbell, dumbbells, cable, machine, bodyweight, kettlebell, and more) covering chest, back, shoulders, arms, legs, glutes, calves, abs/core, lower back, traps, adductors/abductors, full body, and cardio.
- [`schema/exercises.schema.json`](schema/exercises.schema.json) — JSON Schema (draft 2020-12) with closed enums for group, equipment, pattern, level, and tags.
- [`scripts/validate.mjs`](scripts/validate.mjs) — a pure Node.js validator, **zero dependencies**: unique slug ids, required fields, enums, duplicates, and consistency between the `unilateral` flag and the tags.
- [`tests/dataset.test.mjs`](tests/dataset.test.mjs) — tests using Node's native runner (`node --test`).
- GitHub Actions CI running validation + tests on every push and pull request.

## Example exercise

```json
{
  "id": "agachamento-bulgaro",
  "name_pt": "Agachamento búlgaro",
  "name_en": "Bulgarian Split Squat",
  "muscle_group": "quadriceps",
  "primary_muscles": ["quadríceps", "glúteo máximo"],
  "secondary_muscles": ["glúteo médio", "posterior de coxa"],
  "equipment": "halteres",
  "movement_pattern": "passada",
  "level": "intermediario",
  "unilateral": true,
  "biomechanics_tags": ["multiarticular", "unilateral", "plano_sagital", "cadeia_cinetica_fechada", "dominante_de_joelho"],
  "pain_consideration_tags": ["cuidado_joelho"]
}
```

Enum values are Portuguese slugs (e.g. `peito` = chest, `costas` = back, `halteres` = dumbbells, `iniciante` = beginner); see the schema for the full lists.

## Fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique, stable slug derived from the Portuguese name without accents. Never changes once published. |
| `name_pt` / `name_en` | string | Exercise name in Brazilian Portuguese and English. |
| `muscle_group` | enum | Main group: `peito`, `costas`, `ombros`, `biceps`, `triceps`, `antebracos`, `quadriceps`, `posterior_coxa`, `gluteos`, `panturrilhas`, `abdomen`, `lombar`, `trapezio`, `adutores`, `abdutores`, `corpo_inteiro`, `cardio`. |
| `primary_muscles` / `secondary_muscles` | string[] | Prime movers and synergists, in Portuguese. |
| `equipment` | enum | `barra`, `halteres`, `maquina`, `cabo`, `peso_corporal`, `kettlebell`, `elastico`, `smith`, `banco`, `ergometro`, `roda_abdominal`, `corda_naval`, `bola`, `trx`. |
| `movement_pattern` | enum | Movement pattern (e.g. `empurrar_horizontal`, `puxar_vertical`, `agachar`, `dobradica_quadril`, `passada`, `anti_rotacao`). Full list in the schema. |
| `level` | enum | `iniciante`, `intermediario`, or `avancado` — technical complexity and stabilization demand, not "who is allowed to do it". |
| `unilateral` | boolean | `true` when the exercise trains one side at a time. |
| `biomechanics_tags` | enum[] | E.g. `multiarticular`, `isolado`, `cadeia_cinetica_fechada`, `dominante_de_quadril`, `plano_sagital`, `estabilidade_lombo_pelvica`. |
| `pain_consideration_tags` | enum[] | Regions that call for load/range-of-motion attention: `cuidado_ombro`, `cuidado_joelho`, `cuidado_lombar`, `carga_axial`, etc. |

> ⚠️ Pain tags are a **caution flag**, not a diagnosis or medical contraindication. Persistent pain calls for assessment by a health professional.

## Usage

```js
import data from './data/exercises.json' with { type: 'json' };

// every cable back exercise
const cableBack = data.exercises.filter(
  (e) => e.muscle_group === 'costas' && e.equipment === 'cabo'
);
```

```python
import json
data = json.load(open('data/exercises.json', encoding='utf-8'))
beginner = [e for e in data['exercises'] if e['level'] == 'iniciante']
```

## Validate and test

Requires Node.js 18+. No `npm install` — there are no dependencies.

```bash
node scripts/validate.mjs   # or: npm run validate
node --test tests/*.test.mjs          # or: npm test
```

## Contributing

Want to add an exercise or fix a name/tag? See [CONTRIBUTING.md](CONTRIBUTING.md) for the exercise template and PR walkthrough. New to open source? Check the [good first issues](docs/good-first-issues.md).

## License

[MIT](LICENSE) © 2026 Brenno Augusto de Oliveira Lima. Use it in a commercial app, spreadsheet, or bot — just keep the copyright notice.
