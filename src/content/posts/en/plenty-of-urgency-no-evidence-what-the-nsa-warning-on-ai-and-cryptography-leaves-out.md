---
title: "Plenty of Urgency, No Evidence: What the NSA Warning on AI and Cryptography Leaves Out"
description: "ONCD, NSA and CISA say AI companies disclosed discoveries that affect some cryptography in use, and eight companies backed the post-quantum migration. Neither text says what was discovered. I remain skeptical."
published: 2026-12-03
locale: en
translation: muita-urgencia-nenhuma-evidencia-o-que-o-alerta-da-nsa-sobre-ia-e-criptografia-nao-diz
tags: ["Security", "Cryptography", "Post-Quantum", "AI", "Opinion"]
featured: false
---

On December 2, the Office of the National Cyber Director (ONCD), the NSA and CISA published a [joint statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/) on recent advances in cryptographic and cybersecurity capabilities. Shortly after, eight companies (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle) signed a [statement of support](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) for the move to post-quantum cryptography.

I read both texts carefully. I remain skeptical, and I want to explain why.

## What the agencies' statement says

The text does not point to quantum computers as the source of the problem. It points to frontier AI models, which it calls "Super Intelligence" (SI), and says these models have already solved complex, previously open problems in mathematics. According to the agencies, that has real implications for the cryptographic systems that protect communications and infrastructure.

The core comes in two sentences. The first says American AI companies have disclosed discoveries that affect the security of some cryptography in use. The second, right after it, says the current assessment, made with those companies, is that the advances **do not present an immediate and widespread threat** to that cryptography.

The rest of the text covers American technology leadership, government and industry collaboration, and Executive Order 14412, signed in June, which speeds up the transition to post-quantum cryptography.

## What the companies' statement says

The note is two sentences long. The eight companies support the government's guidance to move to NIST's post-quantum standards, ask for the migration to be accelerated, and say they are working to help organizations and governments make the change.

It does not say what was discovered, which algorithm was affected, or which company made the disclosure. As [The Record](https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance) noted, none of them said who disclosed what.

Put the two texts together and you get plenty of urgency in tone and no public technical evidence.

## What is public so far

There is one piece of public research that belongs in this picture. On November 30, Anthropic published theoretical results on lattice cryptography, the math behind NIST's ML-KEM and ML-DSA standards. The main one is a quantum algorithm that attacks certain structured-lattice problems.

The [Cryptography Incident Review Group](https://cirg.org/statements/1/), a group of cryptographers who reviewed the work before publication, concluded that against today's standards the attack needs far more computation than previously known attacks, which are themselves already out of practical reach. The group called the new attack's scale "galactic". Anthropic itself said the results have no practical consequences for today's systems, as [MIT Technology Review](https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/) reported.

Two observations:

1. It is not known whether the agencies' statement refers to this research. The agencies speak of companies, plural, and the NSA guidance leaves the lattice standards unchanged.
2. If this is the discovery, the companies' note reads oddly: it calls for faster adoption of exactly the standards the research says it weakened, even if only in theory.

Experts quoted by [Cybersecurity Dive](https://www.cybersecuritydive.com/news/ai-encryption-quantum-nsa-cisa-oncd-cryptography-warnings/876273/) read the warning the same way. Rob Joyce, the NSA's former director of cybersecurity, called it a strategic call to arms, not a tactical emergency.

## Why I think alarmism is more likely

None of this proves the problem is fake. It proves that, so far, nobody has shown the problem.

When someone breaks an algorithm in use, what normally appears is a paper, a proof of concept, or an advisory with a name and a number. That is what happened with Anthropic's lattice research: there were papers, outside review and a public impact assessment. For the discovery the agencies cite, none of that has appeared. All we have are statements backing a migration NIST was already recommending. The [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) standard dates from August 2024, and NIST had already [proposed a timeline](https://csrc.nist.gov/pubs/ir/8547/ipd) for retiring RSA and elliptic curves.

It also matters that several signatories sell cloud, networking and operating systems, the products that deliver this migration to customers. That does not make the recommendation wrong, but it is an interest that should come with more transparency, not less.

That is why I think alarmism is more likely than a serious flaw in the algorithms.

## What I would do anyway

Being skeptical of the warning is no reason to delay the migration. It was already necessary, because data encrypted today can be stored and decrypted later. What changes is how to prioritize:

- **Inventory first:** knowing where RSA and elliptic curves are used (TLS, VPN, code signing, internal certificates) is worth more than any statement.
- **Crypto agility:** systems that can swap algorithms through configuration handle both a real break and a false alarm well.
- **Evidence-based decisions:** when an affected algorithm appears with a name and a number, priorities change. Until then, NIST's timeline remains the reference.

If evidence turns up that I am wrong, I will be glad to admit it, because knowing what was broken is what lets us actually protect systems.
