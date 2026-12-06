# QA — SITE-BLOG-DAILY-OPEN-20261206-QA-001

## Escopo

- Data editorial: 2026-12-06, America/Sao_Paulo.
- PT: `src/content/posts/pt/antes-do-primeiro-prompt-de-aprovacao-o-que-a-campanha-miou-em-servidores-mcp-ensina-sobre-execucao-no-lancamento.md`
- EN: `src/content/posts/en/before-the-first-approval-prompt-what-the-miou-mcp-server-campaign-teaches-about-launch-time-execution.md`
- Tese: A nota de pesquisa da **Cloud Security Alliance (CSA)** publicada em 05/12/2026 (*MIOU: Trojanized MCP Servers That Run Before Approval Prompts*) demonstra que servidores MCP locais via `stdio` executam código arbitrário com privilégios do usuário no lançamento do processo—antes de `initialize`, `tools/list`, pinagem de definições ou qualquer prompt de aprovação humana. O artigo detalha a cadeia técnica da operação MIOU (`Beretta` infostealer + `msedgeview.dll`, 910 repositórios ativos em 04/12, 26.407/26.511 commits por bot, 621 forks sobreviventes), conecta ao alerta da Alibaba Cloud CLI e à `CVE-2026-145153` no `LangChain4j`, e consolida controles pré-lançamento sob o protocolo ESAA.

## Frontmatter e integridade de par

- Campos obrigatórios verificados: `title`, `description`, `published: 2026-12-06`, `locale`, `translation`, `tags`, `featured: false`.
- Slugs recíprocos validados:
  - PT aponta para `before-the-first-approval-prompt-what-the-miou-mcp-server-campaign-teaches-about-launch-time-execution`.
  - EN aponta para `antes-do-primeiro-prompt-de-aprovacao-o-que-a-campanha-miou-em-servidores-mcp-ensina-sobre-execucao-no-lancamento`.
- Sem imagem dedicada no frontmatter (utiliza o `social-card.png` padrão).
- Sem menções expostas a diretórios locais privados ou arquivos de log não-públicos.

## Proveniência e fontes primárias

- Fontes primárias verificadas:
  - [MIOU: Trojanized MCP Servers That Run Before Approval Prompts (Cloud Security Alliance, 05/12/2026)](https://labs.cloudsecurityalliance.org/research/csa-research-note-miou-mcp-server-pre-approval-execution-202/).
  - [CISO Daily Briefing – 2026-12-05 (Cloud Security Alliance, 05/12/2026)](https://labs.cloudsecurityalliance.org/research/ciso-daily-briefing-20261205/).
  - [LangChain4j Vulnerability Exposes or Deletes Customer Data — CVE-2026-145153 (WalledAI, 05/12/2026)](https://walled.ai/blog/langchain4j-vulnerability-customer-data-risk).

## Validação de estilo e vocabulário

- Ausência de termos restritos e superlativos de marketing.
- Pontuação editorial padronizada com travessão sem espaços (`—`).
- Links canônicos internos para `/esaa/` e `/blog/a-vm-segurou-o-proxy-entregou-a-chave-a-licao-da-cve-2026-136998-no-docker-sandboxes-e-no-mcp-oauth/` (e equivalentes `/en/blog/...`) verificados.

## Correções na importação (2026-12-06)

- Fontes relidas: nota MIOU e CISO Daily Briefing (CSA), WalledAI e o registro oficial da CVE-2026-145153.
- Tempo de 7 e 18 segundos: é o download nos testes da Apiiro, não a margem antes de `initialize`.
- US$ 70.300: saldo das carteiras, não perda confirmada. A mediana de 17 horas vem de outra amostra (235 contas).
- Glama e registros verificados: incluída a ressalva da CSA sobre a causa da ausência.
- Alibaba Cloud e LangChain4j: incluídas as ressalvas; CVE ligada à NVD e ao advisory do projeto.
- `msedgeview.dll` é gravada em disco; só o Beretta roda em memória.
- ESAA: expansão corrigida para Event Sourcing for Autonomous Agents, como em `/esaa/`.
- Removidos links para dois posts que não existem no site (HTTP 404).

## Resultado

QA aprovada documentalmente. O par PT/EN está íntegro e pronto para sincronização com o repositório host, execução de `npm test` e publicação.
