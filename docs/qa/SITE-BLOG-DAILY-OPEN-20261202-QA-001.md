# QA — SITE-BLOG-DAILY-OPEN-20261202-QA-001

Data editorial: 2026-12-02. Validação executada em 2026-12-02 (America/Sao_Paulo).

O par bilíngue foi redigido em ambiente de nuvem e importado a partir do texto colado pelo autor. A formatação Markdown (frontmatter delimitado, subtítulos `##`, listas e negritos) foi reconstruída no padrão dos posts diários anteriores. A branch parte de `blog/daily-20261201`, porque o artigo cita o post de 2026-12-01.

## Revisão factual

- The Hacker News (2026-12-01), lido na íntegra: CVE-2026-136998, versões 0.43.0 a 0.55.0, mecanismo de `credentials.yaml`, teste com chave fictícia, ausência de prompt, sobrevivência à exclusão da sandbox, log de políticas e 13 integrações conferidos. Nenhum ataque real reportado.
- Salt Labs (2026-12-01), lido na íntegra: três plataformas anonimizadas, `redirect_uri` com `https://attacker.com/.acme.com/`, CSRF no consentimento, reuso de consentimento do cliente oficial, RFC 7591 e CIMD (`2025-11-25`) conferidos.
- Correções em relação ao texto da nuvem:
  - "já corrigidos" removido: a Salt Labs fala em divulgação coordenada, sem afirmar correção.
  - A afirmação de que os servidores OAuth "exigiam PKCE e tokens de curta duração" contradizia a fonte, que diz que o PKCE não ajudou. Reescrita.
  - Citação de Kennedy reduzida a paráfrase curta.
  - Link para post sobre pinagem MCP da CSA removido: o post não existe no repositório. Substituído pelo post do Spillway (2026-11-18).
  - Links internos que apontavam para buscas do Google convertidos em caminhos relativos `/blog/...` e `/en/blog/...`.
  - Acrescentada a recomendação do pesquisador de trocar chaves expostas.

## Resultado técnico

- `npm run check`: 0 erros.
- `npm run build`: 231 páginas; HTML e Markdown dos dois artigos presentes em `dist/`.
- `npm run audit:public`: 475 arquivos, 21 rotas obrigatórias, SEO ok, zero ocorrências proibidas.
- `npm run audit:editorial`: falha preexistente apenas nos posts `o-prompt-descreve-o-ciclo-o-esaa-o-institui` (pt/en), não alterados aqui.

## Referências

- [[a-vm-segurou-o-proxy-entregou-a-chave-a-licao-da-cve-2026-136998-no-docker-sandboxes-e-no-mcp-oauth]] — artigo em português.
- [[the-vm-held-the-proxy-handed-over-the-key-lessons-from-cve-2026-136998-in-docker-sandboxes-and-mcp-oauth]] — artigo em inglês.
