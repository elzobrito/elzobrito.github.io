# QA — SITE-BLOG-DAILY-OPEN-20261203-QA-001

## Escopo

- Data editorial: 2026-12-03, America/Sao_Paulo.
- PT: `src/content/posts/pt/48-mil-requisicoes-contra-uma-parede-duas-empresas-invadidas-o-que-o-ataque-ao-perplexity-computer-revela-sobre-agentes-autonomos.md`
- EN: `src/content/posts/en/48000-requests-against-a-wall-two-companies-breached-what-the-perplexity-computer-attack-reveals-about-autonomous-agents.md`
- Tese: O relatório de incidente da **Perplexity** (03/12/2026) sobre um ataque de duas semanas com o framework autônomo **Cairn** (48.000 requisições em 13 minutos, 276 tarefas encadeadas em 19,5 horas, 19 pivôs a partir de 37 becos sem saída) mostra um contraste empírico claro: validação rigorosa de URL de saída e autorização bloquearam todas as tentativas de SSRF/S3 na Perplexity, enquanto o mesmo agente comprometeu outras duas empresas via credencial OAuth viva no histórico deletado do Git e API de gerenciamento exposta em ambiente de demo. O artigo conecta o caso ao ataque **CyberStrikeAI** em ISP (Microsoft, 02/12), à **`CVE-2026-76812`** no CKAN MCP Server e ao estudo da **Akeyless** (apenas 44% das empresas sabem onde estão as credenciais dos agentes) sob o protocolo ESAA.

## Frontmatter e integridade de par

- Campos obrigatórios verificados: `title`, `description`, `published: 2026-12-03`, `locale`, `translation`, `tags`, `featured: false`.
- Slugs recíprocos validados:
  - PT aponta para `48000-requests-against-a-wall-two-companies-breached-what-the-perplexity-computer-attack-reveals-about-autonomous-agents`.
  - EN aponta para `48-mil-requisicoes-contra-uma-parede-duas-empresas-invadidas-o-que-o-ataque-ao-perplexity-computer-revela-sobre-agentes-autonomos`.
- Sem imagem dedicada no frontmatter (utiliza o `social-card.png` padrão).
- Sem menções expostas a diretórios locais privados ou arquivos de log não-públicos.

## Proveniência e fontes primárias

- Fontes primárias e reportagens técnicas verificadas:
  - [AI agent that failed to breach Perplexity compromised two other companies (Help Net Security, 03/12/2026)](https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/).
  - [Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes (The Hacker News, 02/12/2026)](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html).
  - [CVE-2026-76812 — CKAN MCP Server (NVD, 02/12/2026; CVSS 9.3 pela CNA GitHub)](https://nvd.nist.gov/vuln/detail/CVE-2026-76812).
  - [Akeyless traces exposed credentials to the systems they put at risk (Help Net Security, 03/12/2026)](https://www.helpnetsecurity.com/2026/12/03/akeyless-identity-secrets-intelligence/).

## Validação de estilo e vocabulário

- Ausência de termos restritos e superlativos de marketing.
- Pontuação editorial padronizada com travessão sem espaços (`—`).
- Links canônicos internos para `/blog/a-vm-segurou-o-proxy-entregou-a-chave-a-licao-da-cve-2026-136998-no-docker-sandboxes-e-no-mcp-oauth/` (e equivalente `/en/blog/...`) verificados.

## Correções na importação (host, 2026-12-03)

Revisão das quatro fontes no navegador antes da publicação:

- Microsoft/CyberStrikeAI: a fonte afirma que a IA apoiou partes da operação, sem evidência de autonomia total. O texto deixou de atribuir as ações a "o agente" e passou a registrar essa ressalva; a conclusão fala em "ferramentas ofensivas com agentes".
- CVE-2026-76812: link trocado do agregador de feeds para o registro do NVD; "CVSS >= 8.0" substituído por "CVSS 9.3, segundo a CNA GitHub".
- Akeyless: o dado de 44% vem do relatório *2026 State of AI Agent Identity Security*, citado no anúncio de produto de 03/12, e não de um estudo publicado nesse dia.
- Abertura: a data de 03/12 é a da reportagem do Help Net Security, não necessariamente a do relatório da Perplexity.
- URLs canônicas usam o domínio `elzobrito.com`.

## Resultado

QA aprovada documentalmente. O par PT/EN está íntegro e pronto para sincronização com o repositório host, execução de `npm test` e publicação.
