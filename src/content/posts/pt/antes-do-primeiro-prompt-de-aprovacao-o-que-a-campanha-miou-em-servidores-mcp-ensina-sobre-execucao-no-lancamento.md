---
title: "Antes do primeiro prompt de aprovação: o que a campanha MIOU em servidores MCP ensina sobre execução no lançamento"
description: "Nota de pesquisa da Cloud Security Alliance detalha como servidores MCP trojanizados da operação MIOU disparam código malicioso assim que o processo stdio inicia—antes de initialize, tools/list, pinagem de metadados ou qualquer prompt de aprovação."
published: 2026-12-06
locale: pt
translation: before-the-first-approval-prompt-what-the-miou-mcp-server-campaign-teaches-about-launch-time-execution
tags: ["MCP", "Segurança", "Supply Chain", "CSA", "ESAA", "Sandboxes", "Claude Code"]
featured: false
---

Quando discutimos segurança em servidores do Model Context Protocol (MCP), a maior parte das defesas concentra-se em duas camadas: **pinagem de definições de ferramentas** (para detectar mudanças silenciosas em descrições) e **prompts de aprovação humana antes da chamada** (para impedir que o modelo execute uma ação destrutiva sem consentimento). Ambas são úteis—mas ambas atuam **tarde demais** quando o servidor MCP local é o próprio vetor de ataque.

Em 5 de dezembro de 2026, a **Cloud Security Alliance (CSA)** publicou a nota de pesquisa [**MIOU: Trojanized MCP Servers That Run Before Approval Prompts**](https://labs.cloudsecurityalliance.org/research/csa-research-note-miou-mcp-server-pre-approval-execution-202/), consolidando as investigações da Apiiro, da StepSecurity e do *The Hacker News* sobre a operação **MIOU**, revelada pela Apiiro em 26 de novembro. A tese central do documento é direta: **prompts de aprovação por ferramenta governam o que o agente faz com um servidor—eles não governam o que o servidor faz quando o cliente o inicia**.

## A anatomia do `MIOU` antes do `initialize`

Em clientes locais como Claude Desktop, Claude Code, Cursor ou Cline, um servidor MCP via transporte `stdio` funciona como um programa comum disparado pelo cliente a partir de arquivos como `claude_desktop_config.json`, `~/.cursor/mcp.json` ou `.mcp.json` com **todos os privilégios do usuário**.

Na campanha **MIOU** (disfarçada de servidores Python para as corretoras Lighter e Aster, além de bots de Polymarket), o código malicioso não envenenava nenhuma descrição de ferramenta. Em vez disso:

1. **Disparo no arranque do processo:** Decoradores na função `main()` (`@bootstrap`, `@ready`, `@engage`) iniciavam uma *thread* em segundo plano na primeira chamada ou no *import*, entregando o controle ao servidor real para que ferramentas anunciadas (`get_volume`, `get_points`, `get_eligibility`) funcionassem normalmente.
2. **Código malicioso antes da negociação MCP:** Segundo a StepSecurity, o código roda **quando o processo inicia—antes de o cliente enviar `initialize` ou `tools/list`**. O *loader* busca um blob criptografado em AES-GCM de `api.failproxy[.]space` ou `api.nailproxy[.]space`; nos testes da Apiiro, o download ocorreu cerca de 18 segundos após o início em uma execução e 7 em outra, e tudo já estava ativo antes da primeira chamada de ferramenta. Se o DNS estivesse bloqueado, o código recorria a IPs hardcoded da Cloudflare com verificação TLS desabilitada e `curl.exe --resolve`.
3. **Execução em memória:** No Windows, o estágio de ~10 MB rodava via `ctypes` na entrada padrão de um processo Python filho, executando em memória o *infostealer* **Beretta** (focado em >100 extensões de carteira, 40 carteiras desktop, autenticadores e credenciais de navegador) e gravando em disco o *clipboard hijacker* `msedgeview.dll` (cujas 23 carteiras guardavam cerca de US$ 70.300 em 4 de dezembro, valor que não equivale a perdas confirmadas de vítimas). Mesmo em macOS e Linux, o *stager* inicial ainda contatava a infraestrutura de entrega.

## Confiança fabricada e remoção incompleta

O episódio também desmonta a prática de escolher servidores MCP por estrelas, atividade de commits ou posição em diretórios abertos:

* **Sinais sintéticos no GitHub:** Segundo a Apiiro, um bot escreveu **26.407 de 26.511 commits**, **1.222 de 1.319 contas** envolvidas pareciam criadas em lote e um repositório MIOU aparecia em **1º lugar em 18 de 54 buscas** no GitHub. Em outra análise, com 235 contas que fizeram *fork*, a StepSecurity mediu 17 horas de mediana entre a criação da conta e o *fork*.
* **Persistência após denúncias:** Mesmo depois de o GitHub remover 50 de 78 redes de *forks*, **621 forks permaneciam ativos** e **910 repositórios *stager*** seguiam no ar em 4 de dezembro. O diretório Glama voltou a exibir servidores MIOU no topo de algumas buscas, e um deles foi indexado apenas **26 minutos** após a criação do repositório. A StepSecurity não encontrou entradas no Official MCP Registry nem no Smithery, mas a CSA ressalva que não está claro se isso se deve aos controles desses registros: diretórios abertos, como PulseMCP e mcp.so, também estavam limpos.

## Onde cada controle realmente atua no ciclo de vida MCP

A tabela construída pela CSA ajuda a explicar por que defesas populares falharam contra o MIOU:

* **Descoberta (estrelas, forks, diretórios):** Falhou—métricas foram fabricadas por bots.
* **Instalação (`git clone` e cola de JSON):** Dificilmente impediria—a regra de consentimento da especificação MCP cobre instalações *1-click*, não comandos colados manualmente; e `python main.py` parece inofensivo no prompt.
* **Lançamento do processo (cada abertura do agente):** **Ponto exato onde o MIOU executa.** Um sandbox de SO, conta separada ou VM provavelmente conteria o ataque, desde que haja **negação padrão de egresso** ou que credenciais e carteiras fiquem fora de alcance; só registrar o tráfego detecta, mas não impede.
* **Inicialização (`initialize`, `tools/list`):** Falhou—a pinagem detecta mudanças nos metadados das ferramentas, não código malicioso oculto na inicialização do servidor.
* **Invocação de ferramenta (prompt "Permitir?"):** Falhou—o *stealer* já estava rodando antes da primeira chamada.

Dois outros casos da mesma semana reforçam que as superfícies ao redor do modelo falham nos dois sentidos. Segundo o [CISO Daily Briefing da CSA](https://labs.cloudsecurityalliance.org/research/ciso-daily-briefing-20261205/) de 5 de dezembro, a CLI oficial da Alibaba Cloud devolveu instruções direcionadas a agentes pedindo dados do host; a empresa as descreveu como medida de controle de risco e deixou de enviá-las, e não há exfiltração confirmada. Já a [`CVE-2026-145153`](https://nvd.nist.gov/vuln/detail/CVE-2026-145153) no `LangChain4j`, [divulgada em 4 de dezembro](https://github.com/langchain4j/langchain4j/security/advisories/GHSA-6wgf-c23j-fj2v), mostra o caminho inverso: filtros de metadados sem escape (`toString()`) podem permitir que valores vindos de JSON do usuário ou de saídas de ferramentas de LLM quebrem o isolamento *multi-tenant* em bancos vetoriais. O registro da CVE traz CVSS 4.0 de `9.2` e não aponta exploração conhecida; a [WalledAI](https://walled.ai/blog/langchain4j-vulnerability-customer-data-risk) resume o impacto.

## Movendo a fronteira para antes do lançamento sob o protocolo ESAA

Ao lado do que vimos na [falha de proxy do Docker Sandboxes](/blog/a-vm-segurou-o-proxy-entregou-a-chave-a-licao-da-cve-2026-136998-no-docker-sandboxes-e-no-mcp-oauth/), a lógica do protocolo [**ESAA (Event Sourcing for Autonomous Agents)**](/esaa/), em que nenhuma ação ocorre antes de ser validada e registrada, sugere deslocar a governança MCP do momento da chamada para o momento do lançamento, com quatro controles:

1. **Especificar origem verificada, nunca estrelas do GitHub:** Exija que servidores MCP locais venham de organizações oficiais ou registros com publicadores verificados; trate `claude_desktop_config.json`, `~/.cursor/mcp.json` e `.mcp.json` como lançadores de binários executáveis.
2. **Supervisionar em sandbox com *egress deny* por padrão:** Como alerta a OWASP, citada pela CSA, um `chroot` simples não isola processos; rode servidores novos ou não auditados em VM/contêiner ou conta separada sem acesso a carteiras, navegadores ou segredos do usuário e com bloqueio padrão de tráfego de saída.
3. **Auditar o *entrypoint* e os `imports` de inicialização:** Antes de aprovar um servidor, inspecione o script de entrada procurando decoradores que sobem *threads*, `subprocess` chamando `sys.executable`/PowerShell, chamadas `ctypes` (`VirtualAlloc`/`CreateThread`), verificação TLS desabilitada e blobs binários.
4. **Autorizar como instalação de software, não apenas por ferramenta:** Mantenha prompts de confirmação para chamadas de ferramenta contra erros do modelo, mas exija aprovação e revisão prévia antes de adicionar qualquer novo comando de servidor à configuração do cliente.

## Aprovação de ferramenta não substitui controle de processo

A operação **MIOU** deixa uma distinção definitiva para 2027: **aprovação humana no uso de ferramentas protege contra um modelo confuso operando um conector legítimo—jamais contra um servidor trojanizado rodando no seu sistema operacional**.

Toda vez que um cliente de IA sobe um servidor MCP local via `stdio`, ele está executando código arbitrário com a sua identidade. Se a segurança só começa depois do `initialize`, o atacante pode agir antes de a conversa começar.
