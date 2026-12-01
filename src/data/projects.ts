/**
 * Public project catalog for /projetos/ and /en/projects/.
 * Only projects that are already public (public repository or public app) belong here.
 */
import type { Locale } from '../i18n';

export type ProjectGroup = 'apps' | 'esaa' | 'tools' | 'education' | 'php';

export interface ProjectLink {
  label: { pt: string; en: string };
  href: string;
}

export interface Project {
  id: string;
  name: string;
  group: ProjectGroup;
  tag: string;
  summary: { pt: string; en: string };
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
}

const gh = (repo: string) => `https://github.com/elzobrito/${repo}`;
const code: ProjectLink['label'] = { pt: 'Código', en: 'Source' };

export const groups: Record<ProjectGroup, { pt: string; en: string; text: { pt: string; en: string } }> = {
  apps: {
    pt: 'Aplicativos no ar', en: 'Live apps',
    text: { pt: 'Produtos pequenos, completos e abertos para uso.', en: 'Small, complete products open for anyone to use.' },
  },
  esaa: {
    pt: 'Ecossistema ESAA', en: 'ESAA ecosystem',
    text: { pt: 'Governança, memória e auditoria para agentes de código.', en: 'Governance, memory and auditing for coding agents.' },
  },
  tools: {
    pt: 'Ferramentas', en: 'Tools',
    text: { pt: 'Utilitários locais para escrita, pesquisa, mídia e dados.', en: 'Local utilities for writing, research, media and data.' },
  },
  education: {
    pt: 'Educação e jogos', en: 'Education and games',
    text: { pt: 'Material didático que roda: jogos, algoritmos e casos.', en: 'Teaching material that runs: games, algorithms and cases.' },
  },
  php: {
    pt: 'Framework PHP', en: 'PHP framework',
    text: { pt: 'Base usada em sistemas web institucionais.', en: 'Foundation used in institutional web systems.' },
  },
};

export const groupOrder: ProjectGroup[] = ['apps', 'esaa', 'tools', 'education', 'php'];

export const projects: Project[] = [
  {
    id: 'laco-secreto', name: 'Laço Secreto', group: 'apps', tag: 'WEB APP', featured: true,
    summary: {
      pt: 'Amigo secreto entre famílias: ninguém tira alguém da própria família e todos formam um único círculo. Sem conta, com revelação privada por código.',
      en: 'Secret Santa across families: nobody draws someone from their own family and everyone forms a single circle. No account, private reveal by code.',
    },
    stack: ['Cloudflare Workers', 'D1', 'JavaScript'],
    links: [
      { label: { pt: 'Abrir o app', en: 'Open the app' }, href: 'https://laco.elzobrito.com' },
    ],
  },
  {
    id: 'arquivo-zero', name: 'Arquivo Zero', group: 'education', tag: 'GAME',
    summary: {
      pt: 'Jogo investigativo educacional: viagens entre cidades, pistas, suspeitos e mandado de prisão, todo definido em um arquivo JSON.',
      en: 'Educational detective game: travel between cities, clues, suspects and an arrest warrant, all defined in a single JSON file.',
    },
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: [
      { label: { pt: 'Jogar', en: 'Play' }, href: 'https://elzobrito.com/Arquivo-Zero/' },
      { label: code, href: gh('Arquivo-Zero') },
    ],
  },
  {
    id: 'esaa-core', name: 'ESAA-Core', group: 'esaa', tag: 'PROTOCOL', featured: true,
    summary: {
      pt: 'Governança para agentes de código: escopo por tarefa, revisão de entregas e histórico de eventos reproduzível.',
      en: 'Governance for coding agents: per-task scope, delivery review and a reproducible event history.',
    },
    stack: ['Python', 'Event sourcing', 'JSON Schema'],
    links: [
      { label: { pt: 'Conhecer', en: 'Overview' }, href: '/esaa/' },
      { label: code, href: gh('ESAA-Core') },
      { label: { pt: 'Artigo', en: 'Paper' }, href: 'https://arxiv.org/abs/2602.23193' },
    ],
  },
  {
    id: 'conversation-esaa', name: 'Conversation ESAA', group: 'esaa', tag: 'MEMORY', featured: true,
    summary: {
      pt: 'Camada de memória event-sourced para continuidade, handoff e curadoria entre agentes como Codex, Claude Code e Grok.',
      en: 'Event-sourced memory layer for continuity, handoff and curation across agents such as Codex, Claude Code and Grok.',
    },
    stack: ['Python', 'Event sourcing'],
    links: [
      { label: code, href: gh('conversation-esaa') },
      { label: { pt: 'Artigo', en: 'Paper' }, href: 'https://arxiv.org/abs/2606.23752' },
      { label: { pt: 'Artefatos RRR', en: 'RRR artifacts' }, href: gh('conversation-esaa-rrr-artifacts') },
    ],
  },
  {
    id: 'esaa-security', name: 'ESAA-Security', group: 'esaa', tag: 'AUDIT',
    summary: {
      pt: 'Auditoria de segurança assistida por agentes em 16 domínios, com achados registrados em log imutável e projeções verificadas por hash.',
      en: 'Agent-assisted security auditing across 16 domains, with findings recorded in an immutable log and hash-verified projections.',
    },
    stack: ['Python', 'LLM agents'],
    links: [
      { label: code, href: gh('ESAA-Security') },
      { label: { pt: 'Artigo', en: 'Paper' }, href: 'https://arxiv.org/abs/2603.06365' },
    ],
  },
  {
    id: 'esaa-esd', name: 'ESAA ESD', group: 'esaa', tag: 'DASHBOARD',
    summary: {
      pt: 'Painel somente leitura no navegador que reconstrói status, atividade e sinais de integridade a partir do ledger de eventos.',
      en: 'Read-only browser dashboard that rebuilds status, activity and integrity signals from the event ledger.',
    },
    stack: ['JavaScript'],
    links: [{ label: code, href: gh('esaa-esd') }],
  },
  {
    id: 'esaa-supervisor', name: 'ESAA Supervisor', group: 'esaa', tag: 'WEB UI',
    summary: {
      pt: 'Supervisor web local para operar roadmaps ESAA e orquestrar execuções de Codex, Claude Code e Gemini CLI.',
      en: 'Local web supervisor to operate ESAA roadmaps and orchestrate Codex, Claude Code and Gemini CLI runs.',
    },
    stack: ['FastAPI', 'React', 'Vite'],
    links: [{ label: code, href: gh('ESAA-supervisor') }],
  },
  {
    id: 'esaa-codex-plugin', name: 'ESAA Codex Plugin', group: 'esaa', tag: 'PLUGIN',
    summary: {
      pt: 'Plugin para Codex que transforma requisitos em roadmaps compatíveis com o ESAA.',
      en: 'Codex plugin that turns requirements into ESAA-compatible roadmaps.',
    },
    stack: ['Codex', 'JSON'],
    links: [{ label: code, href: gh('esaa-codex-plugin') }],
  },
  {
    id: 'md-studio', name: 'md-studio', group: 'tools', tag: 'DESKTOP',
    summary: {
      pt: 'Editor Markdown local-first para Linux, com wiki links, backlinks, preview e exportação HTML sanitizada.',
      en: 'Local-first Markdown editor for Linux with wiki links, backlinks, preview and sanitized HTML export.',
    },
    stack: ['Tauri 2', 'Rust', 'TypeScript'],
    links: [{ label: code, href: gh('md-studio') }],
  },
  {
    id: 'rag-sqlite', name: 'rag-sqlite', group: 'tools', tag: 'CLI',
    summary: {
      pt: 'RAG determinístico em um único script sobre SQLite, com CLI em JSON pensada para agentes.',
      en: 'Deterministic single-script RAG over SQLite, with a JSON CLI designed for agents.',
    },
    stack: ['Python', 'SQLite', 'Ollama'],
    links: [{ label: code, href: gh('rag-sqlite') }],
  },
  {
    id: 'down-youtube', name: 'down-youtube', group: 'tools', tag: 'DESKTOP',
    summary: {
      pt: 'Baixa, transcreve, organiza e exporta vídeos e mídias locais, com chat opcional via Ollama.',
      en: 'Downloads, transcribes, organizes and exports videos and local media, with optional Ollama chat.',
    },
    stack: ['Python', 'whisper.cpp', 'FFmpeg', 'SQLite'],
    links: [{ label: code, href: gh('down-youtube') }],
  },
  {
    id: 'elzo-clock', name: 'elzo-clock', group: 'tools', tag: 'TERMINAL',
    summary: {
      pt: 'Relógio e painel pessoal para o terminal, com widgets alimentados por comandos.',
      en: 'Personal terminal clock and dashboard with command-driven widgets.',
    },
    stack: ['Rust', 'ratatui'],
    links: [{ label: code, href: gh('elzo-clock') }],
  },
  {
    id: 'cargueiro', name: 'Cargueiro', group: 'tools', tag: 'WEB',
    summary: {
      pt: 'Manutenção de bases MySQL: carga de CSVs grandes com retentativa, scripts SQL e conexões.',
      en: 'MySQL maintenance: large CSV loads with retries, SQL scripts and connection management.',
    },
    stack: ['FastAPI', 'Tailwind', 'MySQL'],
    links: [{ label: code, href: gh('Cargueiro') }],
  },
  {
    id: 'jogos-python', name: 'jogos-python', group: 'education', tag: 'CLASSROOM',
    summary: {
      pt: 'Jogos didáticos para aulas de programação, do Snake ao Xadrez, com roteiros por aula.',
      en: 'Teaching games for programming classes, from Snake to Chess, with lesson scripts.',
    },
    stack: ['Python', 'Pygame-CE'],
    links: [{ label: code, href: gh('jogos-python') }],
  },
  {
    id: 'tetris', name: 'Tetris didático', group: 'education', tag: 'CLASSROOM',
    summary: {
      pt: 'Tetris para aulas de IHC e UX, com trilha chiptune sintetizada no próprio código.',
      en: 'Tetris for HCI and UX classes, with a chiptune soundtrack synthesized in code.',
    },
    stack: ['Python', 'Pygame'],
    links: [{ label: code, href: gh('tetris') }],
  },
  {
    id: 'ia-numpy', name: '30 algoritmos de IA', group: 'education', tag: 'ALGORITHMS',
    summary: {
      pt: 'Trinta algoritmos de IA implementados em NumPy puro, sem scikit-learn.',
      en: 'Thirty AI algorithms implemented in pure NumPy, without scikit-learn.',
    },
    stack: ['Python', 'NumPy'],
    links: [{ label: code, href: gh('python') }],
  },
  {
    id: 'olivia', name: 'Olivia Framework', group: 'php', tag: 'COMPOSER',
    summary: {
      pt: 'Framework PHP MVC com roteamento, middlewares, CSRF e views em componentes, publicado como pacote Composer.',
      en: 'PHP MVC framework with routing, middleware, CSRF and component views, published as a Composer package.',
    },
    stack: ['PHP', 'Composer'],
    links: [{ label: code, href: gh('OliviaApp') }],
  },
];

/** Locale-aware internal href (external links pass through). */
export function localHref(href: string, locale: Locale): string {
  if (locale === 'en' && href === '/esaa/') return '/en/esaa/';
  return href;
}

export const projectPaths = {
  pt: { index: '/projetos/', laco: '/projetos/laco-secreto/' },
  en: { index: '/en/projects/', laco: '/en/projects/laco-secreto/' },
} as const;
