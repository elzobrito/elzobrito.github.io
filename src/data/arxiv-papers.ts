/**
 * arXiv preprints by Elzo Brito dos Santos Filho (single author).
 * Source: arXiv search "elzo brito", read on 2026-12-01. Newest first.
 */
export interface ArxivPaper {
  id: string;
  title: string;
  submitted: string; // ISO date shown on arXiv
  category: string;
  pages?: number;
  summary: { pt: string; en: string };
  code?: string;
}

export const arxivAuthorSearch =
  'https://arxiv.org/search/?query=elzo+brito&searchtype=all&abstracts=show&order=-announced_date_first&size=50';

export const arxivPapers: ArxivPaper[] = [
  {
    id: '2611.34272',
    title: 'Data Centers: The Error of Generalizing Environmental and Socioeconomic Impacts. The Need for a Contextualized Assessment of Computing Infrastructure in Brazil and Worldwide',
    submitted: '2026-11-25', category: 'cs.CY', pages: 11,
    summary: {
      pt: 'Os impactos de data centers dependem de clima, energia e regulação locais. O artigo usa o Brasil como caso e propõe uma avaliação multiescala, em vez de generalizar estudos de outras regiões.',
      en: 'Data center impacts depend on local climate, energy and regulation. Using Brazil as a case, the paper proposes a multiscale assessment instead of generalizing studies from other regions.',
    },
  },
  {
    id: '2611.15644',
    title: 'When Agents Need to Consolidate Memories: What RRR Consolidation Explains, and What It Does Not Explain, in Conversation ESAA',
    submitted: '2026-11-11', category: 'cs.SE', pages: 8,
    summary: {
      pt: 'Apresenta o Memory-TCG, extensão do Conversation ESAA para consolidar memória de agentes. Numa avaliação sintética exploratória, a recuperação RRR recupera mais decisões vigentes que a cronológica.',
      en: 'Introduces Memory-TCG, a Conversation ESAA extension for consolidating agent memory. In an exploratory synthetic evaluation, RRR retrieval recalls more current decisions than chronological retrieval.',
    },
    code: 'https://github.com/elzobrito/conversation-esaa-rrr-artifacts',
  },
  {
    id: '2606.23752',
    title: 'ESAA-Conversational: An Event-Sourced Memory Layer for Continuity, Handoff, and Curation Across Heterogeneous LLM Coding Agents',
    submitted: '2026-06-21', category: 'cs.SE', pages: 11,
    summary: {
      pt: 'Um log de eventos compartilhado e append-only registra os turnos de vários agentes de código e projeta arquivos de handoff e estado. Inclui estudo de caso com 570 eventos.',
      en: 'A shared, append-only event log records turns from several coding agents and projects handoff and state files. Includes a case study with 570 events.',
    },
    code: 'https://github.com/elzobrito/conversation-esaa',
  },
  {
    id: '2603.06365',
    title: 'ESAA-Security: An Event-Sourced, Verifiable Architecture for Agent-Assisted Security Audits of AI-Generated Code',
    submitted: '2026-03-06', category: 'cs.CR',
    summary: {
      pt: 'Pipeline verificável para auditorias de segurança feitas por agentes: 26 tarefas, 16 domínios e 95 verificações, com relatórios rastreáveis até a evidência.',
      en: 'A verifiable pipeline for agent-run security audits: 26 tasks, 16 domains and 95 checks, with reports traceable to evidence.',
    },
    code: 'https://github.com/elzobrito/ESAA-Security',
  },
  {
    id: '2603.00856',
    title: 'PARCER as an Operational Contract to Reduce Variance, Cost, and Risk in LLM Systems',
    submitted: '2026-02-28', category: 'cs.SE', pages: 11,
    summary: {
      pt: 'Contrato operacional em YAML que governa interações com LLMs em sete fases, com higiene de decisão, orçamento adaptativo de tokens, fallbacks e observabilidade.',
      en: 'A YAML operational contract that governs LLM interactions in seven phases, with decision hygiene, adaptive token budgets, fallbacks and observability.',
    },
  },
  {
    id: '2602.23193',
    title: 'ESAA: Event Sourcing for Autonomous Agents in LLM-Based Software Engineering',
    submitted: '2026-02-26', category: 'cs.AI', pages: 13,
    summary: {
      pt: 'Separa a intenção do agente da mudança de estado: um orquestrador determinístico valida a saída e a grava num log append-only com verificação por replay. Dois estudos de caso.',
      en: 'Separates agent intent from state change: a deterministic orchestrator validates output and writes it to an append-only log with replay verification. Two case studies.',
    },
    code: 'https://github.com/elzobrito/ESAA-Core',
  },
];

export const arxivAbs = (id: string) => `https://arxiv.org/abs/${id}`;
export const arxivPdf = (id: string) => `https://arxiv.org/pdf/${id}`;
