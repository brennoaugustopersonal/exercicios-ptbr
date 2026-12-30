# Exercícios PT-BR

Dataset aberto, em JSON, de exercícios de musculação e condicionamento físico com nomes em **português brasileiro e inglês**, grupo muscular, músculos primários/secundários, equipamento, padrão de movimento, nível e tags de **biomecânica** e de **cuidado com dor**.

Pensado para quem constrói apps de treino, planilhas, bots ou conteúdo fitness em português e não quer traduzir dataset gringo na mão — nem inventar nome de exercício.

> English version: [README.en.md](README.en.md)

## O que tem aqui

- [`data/exercises.json`](data/exercises.json) — **116 exercícios** reais e variados (barra, halteres, cabo, máquina, peso corporal, kettlebell e mais), cobrindo peito, costas, ombros, braços, pernas, glúteos, panturrilhas, abdômen/core, lombar, trapézio, adutores/abdutores, corpo inteiro e cardio.
- [`schema/exercises.schema.json`](schema/exercises.schema.json) — JSON Schema (draft 2020-12) com todos os enums fechados: grupo, equipamento, padrão, nível e tags.
- [`scripts/validate.mjs`](scripts/validate.mjs) — validador em Node.js puro, **zero dependências**: ids únicos em formato slug, campos obrigatórios, enums, duplicatas e coerência entre a flag `unilateral` e as tags.
- [`tests/dataset.test.mjs`](tests/dataset.test.mjs) — testes com o runner nativo do Node (`node --test`).
- CI no GitHub Actions rodando validação + testes a cada push e pull request.

## Exemplo de um exercício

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

## Campos

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | Slug único e estável, derivado do nome em PT sem acentos. Nunca muda depois de publicado. |
| `name_pt` / `name_en` | string | Nome do exercício em português brasileiro e em inglês. |
| `muscle_group` | enum | Grupo principal: `peito`, `costas`, `ombros`, `biceps`, `triceps`, `antebracos`, `quadriceps`, `posterior_coxa`, `gluteos`, `panturrilhas`, `abdomen`, `lombar`, `trapezio`, `adutores`, `abdutores`, `corpo_inteiro`, `cardio`. |
| `primary_muscles` / `secondary_muscles` | string[] | Músculos motores primários e sinergistas, em português. |
| `equipment` | enum | `barra`, `halteres`, `maquina`, `cabo`, `peso_corporal`, `kettlebell`, `elastico`, `smith`, `banco`, `ergometro`, `roda_abdominal`, `corda_naval`, `bola`, `trx`. |
| `movement_pattern` | enum | Padrão de movimento (ex.: `empurrar_horizontal`, `puxar_vertical`, `agachar`, `dobradica_quadril`, `passada`, `anti_rotacao`). Lista completa no schema. |
| `level` | enum | `iniciante`, `intermediario` ou `avancado` — complexidade técnica e demanda de estabilização, não "quem pode fazer". |
| `unilateral` | boolean | `true` quando o exercício trabalha um lado por vez. |
| `biomechanics_tags` | enum[] | Ex.: `multiarticular`, `isolado`, `cadeia_cinetica_fechada`, `dominante_de_quadril`, `plano_sagital`, `estabilidade_lombo_pelvica`. |
| `pain_consideration_tags` | enum[] | Regiões que pedem atenção de carga/amplitude: `cuidado_ombro`, `cuidado_joelho`, `cuidado_lombar`, `carga_axial` etc. |

> ⚠️ As tags de dor são um sinal de **atenção**, não diagnóstico nem contraindicação médica. Dor persistente pede avaliação de profissional de saúde.

## Como usar

```js
import data from './data/exercises.json' with { type: 'json' };

// todos os exercícios de costas com cabo
const costasCabo = data.exercises.filter(
  (e) => e.muscle_group === 'costas' && e.equipment === 'cabo'
);

// exercícios amigáveis para quem relata dor no joelho (sem a tag de cuidado)
const semCuidadoJoelho = data.exercises.filter(
  (e) => !e.pain_consideration_tags.includes('cuidado_joelho')
);
```

```python
import json
data = json.load(open('data/exercises.json', encoding='utf-8'))
iniciantes = [e for e in data['exercises'] if e['level'] == 'iniciante']
```

## Validar e testar

Requer Node.js 18+. Sem `npm install` — não há dependências.

```bash
node scripts/validate.mjs   # ou: npm run validate
node --test tests/*.test.mjs          # ou: npm test
```

## Contribuir

Quer adicionar um exercício, corrigir um nome ou uma tag? Veja o [CONTRIBUTING.md](CONTRIBUTING.md) — tem o template do exercício e o passo a passo do PR. Começando no open source? Veja as [good first issues](docs/good-first-issues.md).

## Licença

[MIT](LICENSE) © 2026 Brenno Augusto de Oliveira Lima. Use em app comercial, planilha ou bot — só mantenha o aviso de copyright.
