# Como contribuir

Obrigado por querer melhorar o dataset! Contribuições bem-vindas: exercício novo, correção de nome/tradução, ajuste de músculo/tag, melhoria no validador ou na documentação.

## Antes de começar

- Procure nas issues abertas se alguém já está fazendo o mesmo.
- Para exercício novo, confira se ele já não existe em [`data/exercises.json`](data/exercises.json) com outro nome (ex.: "elevação de quadril" × "hip thrust").
- Dúvida sobre um campo? Abra uma issue de correção/pergunta antes do PR.

## Template de um exercício

Copie, preencha e cole no array `exercises` de `data/exercises.json` (mantenha o agrupamento por grupo muscular) e atualize o campo `count` no topo do arquivo:

```json
{
  "id": "nome-do-exercicio-sem-acentos",
  "name_pt": "Nome do exercício em português",
  "name_en": "Exercise Name in English",
  "muscle_group": "peito",
  "primary_muscles": ["músculo primário"],
  "secondary_muscles": ["músculo sinergista"],
  "equipment": "halteres",
  "movement_pattern": "empurrar_horizontal",
  "level": "iniciante",
  "unilateral": false,
  "biomechanics_tags": ["multiarticular", "bilateral", "plano_sagital", "cadeia_cinetica_aberta"],
  "pain_consideration_tags": []
}
```

### Regras dos campos

- **`id`**: slug do `name_pt` sem acentos, minúsculo, hífens no lugar de espaços. Único e **nunca reutilizado** — apps podem depender dele.
- **`muscle_group`, `equipment`, `movement_pattern`, `level` e tags**: use somente valores dos enums em [`schema/exercises.schema.json`](schema/exercises.schema.json). Precisa de um valor novo? Proponha no PR alterando também o schema e justificando.
- **`primary_muscles`**: motores primários de verdade (1–3). **`secondary_muscles`**: sinergistas/estabilizadores relevantes; pode ser `[]`.
- **`level`**: complexidade técnica e demanda de estabilização — não é "quem pode fazer".
- **`unilateral`**: se `true`, inclua a tag `unilateral` em `biomechanics_tags`; se `false`, inclua `bilateral`. O validador confere.
- **`pain_consideration_tags`**: marque só regiões com demanda conhecida de atenção (ex.: `cuidado_ombro` em desenvolvimento atrás da cabeça). Não é diagnóstico — na dúvida, deixe `[]` e comente no PR.

## Passo a passo do PR

1. Faça um **fork** do repositório e clone o seu fork.
2. Crie uma branch descritiva: `git checkout -b feat/exercicio-rosca-21` (ou `fix/nome-supino-inclinado`).
3. Edite `data/exercises.json` usando o template acima e atualize o `count`.
4. Rode a validação e os testes (Node.js 18+, sem instalar nada):
   ```bash
   node scripts/validate.mjs
   node --test tests/*.test.mjs
   ```
   Os dois precisam passar. O CI roda o mesmo no seu PR.
5. Faça commit com mensagem clara: `feat: adiciona rosca 21 (bíceps, barra)`.
6. Envie a branch para o seu fork e abra o **Pull Request** para a branch `main`, preenchendo o template do PR: o que mudou, por quê, e como você validou.
7. Responda aos comentários da revisão. Ajustes pedidos são normais — dataset bom é dataset revisado.

## O que faz um PR ser aceito rápido

- Um exercício (ou um tema) por PR — PRs pequenos revisam rápido.
- Nome em PT como é falado na academia brasileira, sem tradução literal estranha.
- Tags coerentes com o movimento (ex.: agachamento = `multiarticular` + `dominante_de_joelho`).
- Validação e testes verdes.

## Código de conduta

Seja respeitoso e objetivo. Discordância técnica é bem-vinda com argumento (anatomia, biomecânica, referência); ataque pessoal, não.
