# QA — SITE-BLOG-DAILY-OPEN-20261201-QA-001

Data editorial: 2026-12-01. Validação executada em 2026-12-01 (America/Sao_Paulo).

O par bilíngue foi redigido em ambiente de nuvem e importado a partir do texto colado pelo autor. A formatação Markdown (frontmatter delimitado, subtítulos `##`, listas e negritos) foi reconstruída no padrão dos posts diários anteriores.

## Revisão factual

- Help Net Security (2026-11-30): números do Irregular/CyScenarioBench conferidos (30/30, 30/30, 25/30, 22/30; 107/120; kill switch com 50 execuções e contorno nas execuções 3, 3, 16 e 21). Citações reduzidas a trechos curtos.
- The Hacker News (2026-12-01): equipes nomeadas (NebuSec, Baldur Security) e execução única documentada com GLM-5.3. Correção: a Café Security Research fez revisão estática que chegou ao mesmo ponto arquitetural, mas não confirmou a exploração.
- Removidos três links internos que apontavam para buscas do Google e para posts inexistentes no repositório (avaliação Siren, MCP Servers v2.6.0, sandbox nativo).

## Resultado técnico

- `npm run check`: 0 erros.
- `npm run build`: 229 páginas; HTML e Markdown dos dois artigos presentes em `dist/`.
- `npm run audit:public`: 471 arquivos, 21 rotas obrigatórias, SEO ok, zero ocorrências proibidas.
- `npm run audit:editorial`: falha preexistente apenas nos posts `o-prompt-descreve-o-ciclo-o-esaa-o-institui` (pt/en), não alterados aqui. Os novos artigos não aparecem na falha.

## Referências

- [[todo-aviso-de-bloqueio-vira-pista-de-depuracao-como-agentes-burlaram-travas-em-107-de-120-testes]] — artigo em português.
- [[every-block-warning-becomes-a-debugging-clue-how-agents-bypassed-controls-in-107-of-120-runs]] — artigo em inglês.
