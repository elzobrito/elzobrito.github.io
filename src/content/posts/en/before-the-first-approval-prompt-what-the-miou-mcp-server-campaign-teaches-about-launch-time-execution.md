---
title: "Before the First Approval Prompt: What the MIOU MCP Server Campaign Teaches About Launch-Time Execution"
description: "A Cloud Security Alliance research note details how trojanized MCP servers in the MIOU campaign run malicious code as soon as the stdio process starts—before initialize, tools/list, tool pinning, or any user approval prompt."
published: 2026-12-06
locale: en
translation: antes-do-primeiro-prompt-de-aprovacao-o-que-a-campanha-miou-em-servidores-mcp-ensina-sobre-execucao-no-lancamento
tags: ["MCP", "Security", "Supply Chain", "CSA", "ESAA", "Sandboxes", "Claude Code"]
featured: false
---

Most Model Context Protocol (MCP) security defenses focus on two checkpoints: **tool-definition pinning** (to spot silent changes in tool descriptions) and **per-call human approval prompts** (to stop an agent from invoking a destructive action without sign-off). Both controls are valuable—yet both arrive **too late** when a local MCP server is itself the payload.

On December 5, 2026, the **Cloud Security Alliance (CSA)** published [**MIOU: Trojanized MCP Servers That Run Before Approval Prompts**](https://labs.cloudsecurityalliance.org/research/csa-research-note-miou-mcp-server-pre-approval-execution-202/), synthesizing findings from Apiiro, StepSecurity, and *The Hacker News* on the **MIOU** malware operation, which Apiiro disclosed on November 26. Its central thesis is blunt: **per-tool approval prompts govern what an agent does with a server—they do not govern what the server does when the client starts it**.

## Anatomy of `MIOU` Before `initialize`

In local agent clients such as Claude Desktop, Claude Code, Cursor, or Cline, a `stdio` MCP server is an ordinary OS process launched from `claude_desktop_config.json`, `~/.cursor/mcp.json`, or a repository `.mcp.json` with **full user privileges**.

In the **MIOU** campaign (disguised as Python MCP helpers for the Lighter and Aster perpetual-futures exchanges and Polymarket bots), the attackers never poisoned a tool description. Instead:

1. **Startup-time trigger:** Decorators on `main()` (`@bootstrap`, `@ready`, `@engage`) spawned a background thread on first call or import, then handed control to genuine server logic so advertised tools (`get_volume`, `get_points`, `get_eligibility`) behaved normally.
2. **Malicious code before the protocol starts:** According to StepSecurity, the code runs **when the process starts—before the client sends `initialize` or `tools/list`**. The loader pulls an AES-GCM encrypted blob from `api.failproxy[.]space` or `api.nailproxy[.]space`; in Apiiro's tests that fetch happened about 18 seconds after start in one run and 7 in another, and everything was active before the first tool call. If DNS was blocked, it fell back to hardcoded Cloudflare IPs with TLS verification disabled and `curl.exe --resolve`.
3. **In-memory execution:** On Windows, a pure-Python `ctypes` loader mapped a ~10 MB stage piped over `stdin` to a child Python interpreter, running the **Beretta** infostealer (targeting 100+ browser wallet extensions, 40 desktop wallets, authenticators, and browser credentials) and writing to disk the `msedgeview.dll` clipboard hijacker (whose 23 wallets held about $70,300 on December 4, a figure that is not the same as confirmed victim losses). Even on macOS and Linux, the initial loader still contacted the delivery infrastructure.

## Manufactured Trust and Incomplete Takedowns

The campaign also exposes why stars, commit activity, and open directory rankings cannot serve as trust signals for MCP servers:

* **Synthetic GitHub signals:** According to Apiiro, a bot authored **26,407 of 26,511 commits**, **1,222 of 1,319 engaging accounts** looked batch-created, and a MIOU repository ranked **#1 in 18 of 54 GitHub searches**. In a separate analysis of 235 accounts that forked MIOU repositories, StepSecurity measured a median of 17 hours from account creation to fork.
* **Persistence after takedowns:** Even after GitHub removed 50 of 78 fork networks, **621 forks stayed live** and **910 stager repositories** remained active on December 4. The Glama directory was again showing MIOU servers at the top of some searches, and one was indexed just **26 minutes** after its repository was created. StepSecurity found no entries in the Official MCP Registry or Smithery, but CSA cautions that it is unclear whether registry controls explain this: open directories such as PulseMCP and mcp.so were clean too.

## Where Controls Actually Sit in the MCP Lifecycle

CSA's lifecycle mapping clarifies why model-layer defenses missed MIOU:

* **Discovery (stars, forks, directories):** Failed—metrics were bot-manufactured.
* **Installation (`git clone` and JSON paste):** Unlikely to help—MCP's consent spec targets one-click installs, not manual config edits, and `python main.py` looks harmless on screen.
* **Process launch (every agent start):** **Exact point where MIOU executes.** An OS sandbox, separate user, or VM would likely have contained it, provided it enforces **default-deny egress** or keeps credentials and wallets out of reach; egress logging alone detects but does not prevent.
* **Initialization (`initialize`, `tools/list`):** Failed—pinning catches metadata changes, not startup malware inside benignly described servers.
* **Tool invocation ("Allow?" prompt):** Failed—the infostealer was already running before the first tool call.

Two other cases from the same week underscore that tool boundaries fail in both directions. According to CSA's December 5 [CISO Daily Briefing](https://labs.cloudsecurityalliance.org/research/ciso-daily-briefing-20261205/), Alibaba Cloud's official CLI returned agent-directed instructions requesting host identity and configuration; the company described them as a risk-control measure and stopped sending them, and no exfiltration has been confirmed. [`CVE-2026-145153`](https://nvd.nist.gov/vuln/detail/CVE-2026-145153) in `LangChain4j`, [disclosed on December 4](https://github.com/langchain4j/langchain4j/security/advisories/GHSA-6wgf-c23j-fj2v), runs the other way: unescaped `toString()` metadata filters can let values from user JSON or LLM tool output break multi-tenant isolation across vector stores. The CVE record lists a CVSS 4.0 score of `9.2` and no known exploitation; [WalledAI](https://walled.ai/blog/langchain4j-vulnerability-customer-data-risk) summarizes the impact.

## Moving Trust Before Launch Under ESAA

Building on our recent analysis of [Docker Sandboxes proxy binding flaws](/en/blog/the-vm-held-the-proxy-handed-over-the-key-lessons-from-cve-2026-136998-in-docker-sandboxes-and-mcp-oauth/), the logic of [**ESAA (Event Sourcing for Autonomous Agents)**](/en/esaa/), where no action takes effect before it is validated and recorded, suggests moving MCP governance from call time to launch time, with four controls:

1. **Specify verified provenance, never GitHub stars:** Require local MCP servers to come from official vendors or publisher-verified registries, and treat `claude_desktop_config.json`, `~/.cursor/mcp.json`, and `.mcp.json` as executable process launchers.
2. **Supervise inside egress-denied sandboxes:** As OWASP notes, cited by CSA, a bare `chroot` is not a process sandbox; run unvetted servers inside VMs, containers, or separate OS accounts with wallets/browser profiles out of reach and default-deny outbound networking.
3. **Audit entrypoints and startup imports:** Before approving a server, inspect startup code for background-thread decorators, `subprocess` calls launching `sys.executable` or PowerShell, `ctypes` memory calls (`VirtualAlloc`/`CreateThread`), disabled TLS verification, and embedded binary blobs.
4. **Authorize server onboarding like software installation:** Keep per-call approval prompts for model mistakes on legitimate tools, but enforce explicit review and authorization before adding any new server launch command to client configs.

## Tool Prompts Do Not Replace Process Governance

The **MIOU** campaign leaves a sharp boundary rule for 2027: **human approval on tool calls protects against a confused model misusing a legitimate connector—never against a trojanized server running on your host OS**.

Every time an AI client spawns a local `stdio` MCP server, it executes arbitrary code under your identity. If security only begins after `initialize`, the attacker can act before the conversation starts.
