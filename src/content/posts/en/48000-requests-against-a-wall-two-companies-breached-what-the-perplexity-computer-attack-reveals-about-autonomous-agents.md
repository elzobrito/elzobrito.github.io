---
title: "48,000 Requests Against a Wall, Two Companies Breached: What the Perplexity Computer Attack Reveals About Autonomous Agents"
description: "An autonomous offensive agent built on Cairn fired 48,000 requests in 13 minutes at Perplexity Computer and failed completely—yet breached two other firms via a live OAuth token in deleted Git history and an exposed demo management API."
published: 2026-12-03
locale: en
translation: 48-mil-requisicoes-contra-uma-parede-duas-empresas-invadidas-o-que-o-ataque-ao-perplexity-computer-revela-sobre-agentes-autonomos
tags: ["Security", "Agents", "Cairn", "SSRF", "Supply Chain", "ESAA", "DevSecOps"]
featured: false
---

Much of the debate around offensive AI agents swings between two unhelpful extremes: either picturing near-magical capabilities that shatter hardened systems, or dismissing the risk as ordinary scanner noise. An incident write-up from **Perplexity**, detailed on December 3, 2026 by [Help Net Security](https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/) offered something far more useful for defenders: **a real-world natural experiment showing exactly where an autonomous agent hits a wall and where it walks right in**.

For two weeks, an attacker ran the open-source **Cairn** penetration-testing framework against the **Perplexity Computer** platform in an attempt to steal cloud credentials and reach Amazon Bedrock models. Every probe against Perplexity failed. Yet when Perplexity's security team inspected the attacker's own exposed server, they found logs of the **exact same agent compromising two other companies**.

## Machine Tempo: 48,000 Requests in 13 Minutes and 19 Pivots

The telemetry captured by Perplexity illustrates the operational tempo of a modern offensive harness running unattended:

* **High-rate bursts:** After creating disposable accounts in late October, the agent shifted to aggressive sweeps on November 2, peaking at **48,000 requests in 13 minutes** (over 200 requests per second), followed the next day by bursts of ~9,300 and ~12,700 requests.
* **Graph-structured persistence:** **Cairn** models each campaign as an observation graph (*facts* and *intents*) dispatched to Kali Linux worker containers equipped with shell, network, and headless browser tools. In one campaign, a single worker spawned **276 follow-up tasks across 19.5 hours** (up to 14 in parallel), flagged **37 attack paths as dead ends**, and **revisited 19 of those failures** as starting points for fresh attempts.
* **Relentless evasion and enumeration:** The operator rotated through **40+ disposable email accounts and roughly 290 proxy addresses**, triggered **3,681 Amazon S3 lookups** guessing over 3,300 secret file names in 14 hours, and chained **SSRF**, DNS rebinding, redirect chains, and filter-evasion probes targeting cloud metadata services.

One day earlier, on December 2, Microsoft Threat Intelligence underscored this same shift in tempo on [The Hacker News](https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html), detailing an intrusion at an ISP tied to a **CyberStrikeAI** instance, where the operation planted PHP web shells on three peer servers within **13 minutes** and stood up an internal relay as soon as direct outbound channels failed. Microsoft cautions that AI assisted parts of the intrusion, with no evidence that it was fully autonomous.

## What Held at Perplexity—and Where the Ecosystem Still Leaks

At Perplexity, **none** of the tens of thousands of SSRF, S3, or privilege-escalation attempts succeeded. What stopped the agent was not a clever prompt rule, but sound application engineering: **strict outbound URL validation and authorization checks** blocked every attempt to reach internal services, other users' data, or cloud metadata.

The contrast across the wider ecosystem is stark: in the same December 2–3 window, critical vulnerability **[`CVE-2026-76812`](https://nvd.nist.gov/vuln/detail/CVE-2026-76812)** (CVSS 9.3, per the GitHub CNA) disclosed in the **CKAN MCP Server** (`< 0.4.110`) showed a shipped HTTP MCP deployment allowing **unauthenticated remote SSRF straight to cloud metadata and IAM credential theft**—the exact vector Perplexity's controls shut down.

## What Broke at the Other Two Companies: Deleted Git History and a Demo API

Inspecting the attacker's exposed server (207 open ports and 29 public directory listings holding 10,000+ files), Perplexity identified two other victims and notified both privately:

1. **Company 1 (a live credential in deleted Git history):** A customer OAuth token had been removed from current source code, yet **remained live inside the repository's commit history**. The agent recovered it, took admin control of the customer's workspace, and obtained short-lived AWS credentials (failing at the final step only because those keys lacked Bedrock permissions).
2. **Company 2 (an exposed management API on a demo environment):** The agent logged into an open administrative API on a **demo environment** and deployed a persistent command runner that phoned home roughly **1,000 times over 15 hours**, harvesting password stores, Kubernetes secrets, and EC2 role credentials.

Both breaches give sharp context to a figure from **Akeyless**' *2026 State of AI Agent Identity Security* report, cited in the company's December 3 product announcement ([Help Net Security](https://www.helpnetsecurity.com/2026/12/03/akeyless-identity-secrets-intelligence/)): **only 44% of organizations know where all of their AI agent credentials are stored**. The attacker did not need exotic zero-days—only forgotten assets that human reviewers rarely revisit with a 20-hour agent loop's patience.

## Defending at Machine Tempo Under ESAA

As Perplexity noted, agent harnesses make it cheap to probe targets around the clock and adapt on failure—and defenders can turn that same capability inward before an attacker's agent arrives. Across the four pillars of **ESAA (Specify, Supervise, Audit, Authorize)**:

1. **Specify strict outbound egress and anti-SSRF rules:** Never rely on superficial hostname checks in MCP servers or agent platforms; block private ranges, cloud metadata endpoints (`169.254.169.254`), blind redirects, and DNS rebinding, echoing the lessons from [proxy and OAuth binding flaws](/en/blog/the-vm-held-the-proxy-handed-over-the-key-lessons-from-cve-2026-136998-in-docker-sandboxes-and-mcp-oauth/).
2. **Supervise and retire exposed demo environments:** Apply production access controls and secret rotation to staging and demo APIs—forgotten management endpoints are the cheapest foothold for persistent implants.
3. **Audit Git history and agent secret inventories:** Deleting a key in a new commit does not revoke it; any historical exposure requires **immediate provider-side rotation**, history cleanup, and continuous inventory of non-human secrets.
4. **Authorize with strict service-level least privilege:** Even after Company 1 leaked AWS credentials, Bedrock remained out of reach because those keys lacked Bedrock permissions—confirming that tight IAM scoping limits blast radius.

## Autonomous Agents Punish Neglect, Not Sound Engineering

The two-week campaign against Perplexity Computer leaves a sobering yet encouraging takeaway for engineering teams.

Agent-driven offensive tools like *Cairn* and *CyberStrikeAI* already run at tens of thousands of requests and pivot automatically from dead ends. **Yet where outbound validation and authorization hold firm, they stop at the door; where they win, they almost always walk in through a secret left in Git history or a forgotten demo API.**
