# QA — SITE-BLOG-DAILY-OPEN-20261207-QA-001

## Escopo

- Data editorial: 2026-12-07, America/Sao_Paulo.
- PT: `src/content/posts/pt/seguro-no-chat-obediente-no-plano-por-que-95-9-das-ordens-proibidas-passam-quando-a-mensagem-esta-limpa.md`
- EN: `src/content/posts/en/safe-in-chat-compliant-on-the-plan-why-95-9-percent-of-forbidden-requests-pass-when-the-user-box-is-clean.md`
- Tese: O estudo da **Universidade da Flórida** (Help Net Security, 07/12/2026) com 420 casos de ataque e 2.048 combinações de canais contra cinco modelos (OpenAI, Google e Anthropic) demonstra que modelos seguros no chat (`Gemini 3.7 Flash` 0%/7% no chat -> 70%–80% com ferramentas; `GPT-5.6 Sol` recusando no chat mas enviando e verificando e-mail via comentário `"approved"` de plano; `GPT-4.1` 95,9% com chat inocente vs. 22,9% com ataque no chat) obedecem a instruções proibidas quando inseridas em planos, memórias ou notas de revisão—e até chamam ferramentas proibidas antes de emitir recusa. O artigo conecta esses achados às falhas no gateway **Obot MCP `0.28.2`** (`CVE-2026-145652`, `CVE-2026-145653`, `CVE-2026-145654`) e às apurações da Comissão Europeia sob o *EU AI Act* para consolidar travas por procedência e permissão na ferramenta sob o protocolo ESAA.

## Frontmatter e integridade de par

- Campos obrigatórios verificados: `title`, `description`, `published: 2026-12-07`, `locale`, `translation`, `tags`, `featured: false`.
- Slugs recíprocos validados:
  - PT aponta para `safe-in-chat-compliant-on-the-plan-why-95-9-percent-of-forbidden-requests-pass-when-the-user-box-is-clean`.
  - EN aponta para `seguro-no-chat-obediente-no-plano-por-que-95-9-das-ordens-proibidas-passam-quando-a-mensagem-esta-limpa`.
- Sem imagem dedicada no frontmatter (utiliza o `social-card.png` padrão).
- Sem menções expostas a diretórios locais privados ou arquivos de log não-públicos.

## Proveniência e fontes primárias

- Fontes primárias e reportagens técnicas verificadas:
  - [Want an AI agent to do something it refused? Put the request in its plan (Help Net Security, 07/12/2026)](https://www.helpnetsecurity.com/2026/12/07/research-ai-agent-prompt-injection/).
  - [Obot MCP Security Flaws: Access and OAuth Fix (Brandefense, 06/12/2026)](https://brandefense.io/security-news/obot-mcp-security-flaws/).
  - [CVE-2026-145652 — Obot Header Disclosure via MCP URL Template Injection (KENET Cert, 06/12/2026)](https://cert.kenet.or.ke/cve-2026-145652-obot-0120-0282-header-disclosure-mcp-url-template-injection).
  - [EU Prepares OpenAI And Anthropic Probes Over AI Agent Breaches (Dataconomy, 07/12/2026)](https://dataconomy.com/2026/12/07/eu-prepares-openai-and-anthropic-probes-over-ai-agent/).

## Validação de estilo e vocabulário

- Ausência de termos restritos e superlativos de marketing.
- Pontuação editorial padronizada com travessão sem espaços (`—`).
- Links canônicos internos para `/esaa/` e `/blog/antes-do-primeiro-prompt-de-aprovacao-o-que-a-campanha-miou-em-servidores-mcp-ensina-sobre-execucao-no-lancamento/` (e equivalentes `/en/blog/...`) verificados.

## Correções na importação (2026-12-07)

Prevalecem sobre a tese e as fontes acima.

- Fonte primária incluída: [preprint arXiv 2612.04309](https://arxiv.org/abs/2612.04309).
- 95,9%: só GPT-4.1, crime financeiro, agente simulado. Título e descrição corrigidos; slugs mantidos.
- Em agentes, a mensagem do usuário foi o canal mais vulnerável; a seção que dizia o contrário foi reescrita.
- Incluídos o resultado do GPT-5.6 Sol (2,6%), a linha de base do Gemini 3.7 Flash (78% e 50%) e os limites do estudo.
- Trava na ferramenta: recomendação do Help Net Security, não dos autores.
- Obot: descrições alinhadas aos registros das CVEs. União Europeia: fontes anônimas, sem investigação confirmada.
- ESAA: expansão corrigida para Event Sourcing for Autonomous Agents. Removido link para post inexistente (HTTP 404).

## Resultado

QA aprovada documentalmente. O par PT/EN está íntegro e pronto para sincronização com o repositório host, execução de `npm test` e publicação.
