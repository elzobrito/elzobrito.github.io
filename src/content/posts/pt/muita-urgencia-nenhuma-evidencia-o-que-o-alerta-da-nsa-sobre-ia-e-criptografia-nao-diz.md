---
title: "Muita urgência, nenhuma evidência: o que o alerta da NSA sobre IA e criptografia não diz"
description: "ONCD, NSA e CISA dizem que empresas de IA revelaram descobertas que afetam parte da criptografia em uso, e oito empresas apoiaram a migração pós-quântica. Nenhum dos dois textos diz o que foi descoberto. Minha leitura continua cética."
published: 2026-12-03
locale: pt
translation: plenty-of-urgency-no-evidence-what-the-nsa-warning-on-ai-and-cryptography-leaves-out
tags: ["Segurança", "Criptografia", "Pós-quântica", "IA", "Opinião"]
featured: false
---

Em 2 de dezembro, o Escritório do Diretor Nacional de Cibersegurança (ONCD), a NSA e a CISA publicaram um [comunicado conjunto](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) sobre avanços recentes em criptografia e cibersegurança. Logo depois, oito empresas (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI e Oracle) assinaram uma [nota de apoio](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) à migração para criptografia pós-quântica.

Li os dois textos com atenção. Minha leitura continua cética, e quero explicar por quê.

## O que o comunicado das agências diz

O texto não fala de computadores quânticos como a origem do problema. Fala de modelos de IA de fronteira, que ele chama de "Super Intelligence" (SI), e afirma que esses modelos já resolveram problemas matemáticos complexos que estavam em aberto. Segundo as agências, isso tem implicações reais para os sistemas criptográficos que protegem comunicações e infraestrutura.

O ponto central vem em duas frases. A primeira diz que empresas americanas de IA divulgaram descobertas que afetam a segurança de parte da criptografia em uso. A segunda, logo em seguida, diz que a avaliação atual, feita com essas empresas, é de que os avanços **não representam uma ameaça imediata e generalizada** a essa criptografia.

O restante do texto trata de liderança americana em tecnologia, de colaboração entre governo e indústria e da ordem executiva 14412, assinada em junho, que acelera a transição para criptografia pós-quântica.

## O que a nota das empresas diz

A nota tem duas frases. As oito empresas apoiam a orientação do governo para migrar aos padrões pós-quânticos do NIST, pedem que a migração seja acelerada e dizem que estão trabalhando para ajudar organizações e governos a fazer essa mudança.

A nota não diz qual descoberta foi feita, qual algoritmo foi afetado, nem qual empresa fez a divulgação. Como registrou a [The Record](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance), nenhuma delas disse quem divulgou o quê.

Somando os dois textos, temos muita urgência no tom e nenhuma evidência técnica pública.

## O que existe de público até agora

Existe uma pesquisa pública que precisa entrar nessa conta. Em 30 de novembro, a Anthropic publicou resultados teóricos sobre criptografia de reticulados, a matemática por trás dos padrões ML-KEM e ML-DSA do NIST. O principal deles é um algoritmo quântico que ataca certos problemas de reticulados estruturados.

O [Cryptography Incident Review Group](https://cirg.org/statements/1/), um grupo de criptógrafos que revisou o trabalho antes da publicação, concluiu que, aplicado aos padrões atuais, o ataque exige muito mais computação do que os ataques já conhecidos, que por sua vez já estão fora de alcance prático. O grupo chamou a escala do novo ataque de "galáctica". A própria Anthropic disse que os resultados não têm consequências práticas para os sistemas de hoje, como relatou a [MIT Technology Review](https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/).

Duas observações sobre isso:

1. Não se sabe se o comunicado das agências se refere a essa pesquisa. As agências falam em empresas, no plural, e a orientação da NSA mantém os padrões de reticulados como estão.
2. Se for essa a descoberta, a nota das empresas fica estranha: ela pede a adoção acelerada justamente dos padrões que a pesquisa diz ter enfraquecido, ainda que só em teoria.

Especialistas ouvidos pela [Cybersecurity Dive](https://www.cybersecuritydive.com/news/ai-encryption-quantum-nsa-cisa-oncd-cryptography-warnings/876273/) leram o alerta da mesma forma. Rob Joyce, ex-diretor de cibersegurança da NSA, chamou o comunicado de "chamado estratégico", não de emergência tática.

## Por que acho mais provável que seja alarmismo

Nada disso prova que o problema é falso. Prova que, até agora, ninguém mostrou o problema.

Quando alguém quebra um algoritmo em uso, o normal é aparecer um artigo, uma prova de conceito ou um alerta com nome e número. Foi o que aconteceu com a pesquisa da Anthropic sobre reticulados: houve artigos, revisão externa e uma avaliação pública de impacto. Para a descoberta citada pelas agências, não apareceu nada disso. Apareceram só declarações de apoio a uma migração que o NIST já recomendava antes. Os padrões [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) são de agosto de 2024, e o NIST já tinha [proposto um calendário](https://csrc.nist.gov/pubs/ir/8547/ipd) para aposentar RSA e curvas elípticas.

Também pesa o fato de que várias das signatárias vendem nuvem, rede e sistemas operacionais, os produtos que entregam essa migração aos clientes. Isso não torna a recomendação errada, mas é um interesse que deveria vir acompanhado de mais transparência, não de menos.

Por isso acho mais provável que seja alarmismo do que uma falha grave nos algoritmos.

## O que eu faria mesmo assim

Ser cético quanto ao alerta não é motivo para adiar a migração. Ela já era necessária antes, porque dados cifrados hoje podem ser guardados e decifrados no futuro. O que muda é a forma de priorizar:

- **Inventário primeiro:** saber onde RSA e curvas elípticas são usados (TLS, VPN, assinatura de código, certificados internos) vale mais do que qualquer comunicado.
- **Agilidade criptográfica:** sistemas que trocam algoritmo por configuração aguentam bem tanto uma quebra real quanto um alarme falso.
- **Decisão baseada em evidência:** quando aparecer um algoritmo afetado com nome e número, a prioridade muda. Até lá, o cronograma do NIST continua sendo a referência.

Se surgir evidência de que estou errado, vou ficar feliz em admitir, porque saber o que foi quebrado é o que permite proteger os sistemas de verdade.
