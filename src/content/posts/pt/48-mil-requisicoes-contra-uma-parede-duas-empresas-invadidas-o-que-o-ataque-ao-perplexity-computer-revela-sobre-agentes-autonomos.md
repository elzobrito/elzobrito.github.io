---
title: "48 mil requisições contra uma parede, duas empresas invadidas: o que o ataque ao Perplexity Computer revela sobre agentes autônomos"
description: "Um agente ofensivo autônomo rodando sobre o framework Cairn disparou 48.000 requisições em 13 minutos contra o Perplexity Computer e falhou em todas—mas invadiu outras duas empresas usando uma credencial no histórico deletado do Git e uma API exposta de ambiente de demo."
published: 2026-12-03
locale: pt
translation: 48000-requests-against-a-wall-two-companies-breached-what-the-perplexity-computer-attack-reveals-about-autonomous-agents
tags: ["Segurança", "Agentes", "Cairn", "SSRF", "Supply Chain", "ESAA", "DevSecOps"]
featured: false
---

Grande parte do debate sobre agentes ofensivos oscila entre dois extremos improdutivos: ou se imagina uma inteligência quase mágica capaz de quebrar qualquer sistema endurecido, ou se descarta a ameaça como mero ruído de scanner tradicional. Um relatório de incidente da **Perplexity**, detalhado em 3 de dezembro de 2026 pelo [Help Net Security](https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/) ofereceu algo muito mais valioso para quem projeta defesas reais: **um experimento comparativo natural mostrando exatamente onde o mesmo agente autônomo bate na parede e onde ele entra**.

Durante duas semanas, um atacante operou o framework open-source **Cairn** contra a plataforma **Perplexity Computer** tentando extrair credenciais de nuvem e alcançar modelos no Amazon Bedrock. Todas as tentativas contra a Perplexity falharam. No entanto, ao investigar o próprio servidor que o atacante deixou exposto na internet, a equipe descobriu registros do **mesmo agente invadindo com sucesso outras duas empresas**.

## A cadência da máquina: 48.000 requisições em 13 minutos e 19 pivôs

A operação registrada pela Perplexity ajuda a dimensionar o ritmo de um *harness* ofensivo moderno rodando continuamente:

* **Rajadas em velocidade de máquina:** Após criar contas descartáveis no fim de outubro, o agente mudou para varreduras de alta cadência em 2 de novembro, atingindo um pico de **48.000 requisições em 13 minutos** (mais de 200 requisições por segundo), seguidas no dia seguinte por outras duas rajadas de ~9.300 e ~12.700 requisições.
* **Persistência estruturada em grafo:** O **Cairn** organiza cada campanha como um grafo de observações (*facts*) e objetivos (*intents*) executados por *workers* em contêineres Kali Linux com shell, rede e navegador *headless*. Em uma única campanha, um *worker* gerou **276 tarefas encadeadas em 19,5 horas** (até 14 em paralelo), marcou **37 caminhos como becos sem saída** e **retornou a 19 dessas falhas** para tentar novos desvios.
* **Evasão e enumeração exaustiva:** O atacante rotacionou mais de **40 e-mails descartáveis e cerca de 290 proxies**, disparou **3.681 consultas no Amazon S3** testando mais de 3.300 nomes de arquivos de segredos em 14 horas e encadeou tentativas de **SSRF** com *DNS rebinding*, cadeias de redirecionamento e truques de evasão de filtro tentando alcançar serviços de metadados na nuvem.

Um dia antes, em 2 de dezembro, a Microsoft Threat Intelligence já havia reforçado essa mudança de ritmo no [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html) ao revelar um ataque contra um provedor de internet (ISP) ligado a uma instância da plataforma **CyberStrikeAI**: em apenas **13 minutos**, a operação plantou *web shells* PHP em três servidores pares e montou um *relay* interno quando conexões diretas de saída falharam. A Microsoft ressalva que a IA apoiou partes da intrusão, sem evidência de que ela tenha sido totalmente autônoma.

## O que segurou na Perplexity—e onde o ecossistema ainda falha

Na Perplexity, **nenhuma** das dezenas de milhares de sondagens de SSRF, enumeração de S3 ou escalação de privilégios passou. O motivo não foi um filtro de prompt milagroso, mas engenharia básica bem aplicada: **validação rigorosa de URLs de saída e checagens de autorização na camada de aplicação** bloquearam cada tentativa de atingir serviços internos, dados de outros usuários ou metadados de nuvem.

O contraste aparece quando olhamos para fora: na mesma janela de 2–3 de dezembro, a vulnerabilidade crítica **[`CVE-2026-76812`](https://nvd.nist.gov/vuln/detail/CVE-2026-76812)** (CVSS 9.3, segundo a CNA GitHub) divulgada no **CKAN MCP Server** (< `0.4.110`) mostrou um servidor MCP HTTP padrão permitindo **SSRF remoto não autenticado até o serviço de metadados de nuvem e roubo de credenciais IAM**—exatamente o vetor que bateu na parede na Perplexity.

## O que quebrou nas outras duas empresas: Git deletado e demo esquecida

Quando a equipe da Perplexity inspecionou o servidor do atacante (que expunha 207 portas abertas e 29 listagens públicas com mais de 10.000 arquivos), encontrou o mesmo agente comprometendo duas empresas notificadas reservadamente:

1. **Empresa 1 (credencial viva no histórico deletado do Git):** O token OAuth de um cliente havia sido removido do código atual, mas **continuava válido e preservado no histórico de commits do repositório**. O agente o encontrou, assumiu controle administrativo do workspace do cliente e obteve credenciais temporárias da AWS (só falhando no alvo final porque aquelas chaves não tinham permissão para o Bedrock).
2. **Empresa 2 (API de gerenciamento exposta em ambiente de demo):** O agente autenticou-se em uma API administrativa aberta em um **ambiente de demonstração** e implantou um executor persistente de comandos que realizou cerca de **1.000 chamadas de retorno em 15 horas**, coletando cofres de senhas, segredos do Kubernetes e credenciais de *role* EC2.

Esses dois vetores dão contexto exato a um dado do relatório *2026 State of AI Agent Identity Security* da **Akeyless**, citado no anúncio de produto da empresa em 3 de dezembro ([Help Net Security](https://www.helpnetsecurity.com/2026/12/03/akeyless-identity-secrets-intelligence/)): **apenas 44% das organizações sabem onde todas as credenciais de seus agentes de IA estão armazenadas**. O que o atacante encontrou não foram falhas exóticas—foram ativos esquecidos que humanos raramente revisam com a paciência de um loop de 20 horas.

## Defendendo na mesma cadência sob o protocolo ESAA

Como resume a própria Perplexity, harnesses agênticos tornam barato sondar sistemas 24 horas por dia e adaptar rotas quando uma tentativa falha—e defensores podem aplicar essa mesma lógica antes que um invasor chegue. Sob os quatro pilares do protocolo **ESAA (Especificar, Supervisionar, Auditar e Autorizar)**:

1. **Especificar validação estrita de egresso e anti-SSRF:** Nunca confie em checagens superficiais de hostname em servidores MCP ou plataformas de agentes; bloqueie endereços privados, metadados de nuvem (`169.254.169.254`), redirecionamentos cegos e *DNS rebinding*, conforme já reforçamos ao analisar [vazamentos em proxies e OAuth](/blog/a-vm-segurou-o-proxy-entregou-a-chave-a-licao-da-cve-2026-136998-no-docker-sandboxes-e-no-mcp-oauth/).
2. **Supervisionar e eliminar ambientes de demo e superfícies órfãs:** Trate ambientes de homologação e demonstração com a mesma política de acesso e rotação da produção—APIs administrativas expostas são o ponto de entrada mais barato para implantes persistentes.
3. **Auditar histórico de Git e inventário de segredos:** Remover uma chave em um novo commit não invalida o segredo; toda detecção em histórico exige **revogação imediata no provedor**, purga e inventário contínuo das credenciais de agentes e máquinas.
4. **Autorizar com privilégio mínimo no nível de serviço (IAM/Bedrock):** Mesmo quando a Empresa 1 teve credenciais AWS vazadas, o dano ao Bedrock foi barrado porque o escopo daquela conta não incluía o serviço—prova concreta de que segmentação de permissões reduz o raio de explosão.

## Agentes ofensivos punem o esquecimento, não a engenharia sólida

O ataque de duas semanas ao Perplexity Computer deixa uma conclusão sóbria e encorajadora para times de engenharia.

Ferramentas ofensivas com agentes, como *Cairn* e *CyberStrikeAI*, já operam em cadências de dezenas de milhares de requisições e pivotam sozinhos a partir de falhas. **Mas onde a validação de saída e a autorização são rigorosas, eles param na porta; onde vencem, quase sempre entram por uma chave esquecida no histórico do Git ou por um ambiente de teste deixado aberto.**
