import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'circlechat',
  name: 'CircleChat',
  maker: 'Neu Software LLC (Tashfeen Ahmed)',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'CircleChat Alternative for Android — Native App, No Docker Server | EchoFlow',
    description:
      'EchoFlow vs CircleChat: a native, MIT-licensed Android app with offline models and zero setup versus CircleChat’s self-hosted or EU-hosted multi-agent team chat.',
    primaryKeyword: 'CircleChat alternative',
    secondaryKeywords: ['CircleChat alternative Android', 'CircleChat vs EchoFlow', 'CircleChat pricing', 'open source multi-agent chat'],
  },
  heading: 'CircleChat alternative for Android',
  lead: 'CircleChat puts teams and Docker-sandboxed CLI agents into a shared web group chat. EchoFlow is a native Android app that runs multi-model and agent workflows directly on your phone with no server to host.',
  overview: [
    '<strong>CircleChat</strong> is an open-source (AGPL-3.0) group chat workspace where teams collaborate with command-line AI agents such as Hermes Agent, OpenClaw, Claude Code and opencode. Each agent runs inside its own Docker sandbox on your server or CircleChat’s EU cloud, with a shared task board, editable Markdown pages, approval cards and a sandboxed Chromium browser.',
    'CircleChat is designed as a server-backed web workspace for teams. A <strong>CircleChat alternative</strong> makes sense when you want multi-model answers, research and browser automation on Android without running Node.js and Docker, renting a hosted server or relying on a mobile browser PWA.',
  ],
  pricing:
    'From circlechat.co/pricing in December 2026: Self-host is €0 forever under AGPL-3.0 (bring your own server and model API keys). Hosted on EU servers is €29/month (€23.20/month billed yearly, €278.40/year) and Hosted Plus is €79/month (€63.20/month billed yearly, €758.40/year). Model API costs are paid separately.',
  platforms: 'Self-hosted server (Node.js, SQLite, Docker) or EU-hosted web app and PWA; no native Android or iOS app listed',
  rows: [
    { label: 'Setup', echoflow: 'Install Android app, add a key', competitor: 'Self-host Node.js + Docker, or rent EU Hosted server' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: '€0 self-hosted (AGPL-3.0); Hosted €23.20–€79/month' },
    { label: 'Licence', echoflow: 'MIT', competitor: 'AGPL-3.0' },
    { label: 'Android experience', echoflow: 'Native Kotlin and Jetpack Compose app', competitor: 'Responsive web app / PWA; no native app listed' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models offline', competitor: 'Server-side via API keys or local OpenAI-compatible server' },
    { label: 'Multi-agent & models', echoflow: 'Echo Fusion (2–8 models + judge), Echo Adviser, Echo Agents', competitor: 'CLI agents (Claude Code, OpenClaw, Hermes) with @mentions and hand-offs' },
    { label: 'Browser & data tools', echoflow: 'Browser Flow with approval (beta) and Data Agent', competitor: 'Sandboxed Chromium per agent (up to 2 concurrent) + 2,000+ Composio apps' },
    { label: 'Voice & widgets', echoflow: 'Live voice calls, system-wide dictation, home-screen widgets', competitor: 'Browser speech dictation and read-aloud; no native widgets' },
  ],
  advantages: [
    {
      title: 'No server, Docker or hosting bill',
      body: 'CircleChat needs either a server running Node.js and Docker or an EU Hosted subscription starting at €23.20/month billed yearly. EchoFlow installs straight from Android with no backend to maintain—just connect your <a href="/providers">API keys</a> or run local models.',
    },
    {
      title: 'Native Android instead of a web PWA',
      body: 'EchoFlow is built natively in Kotlin and Jetpack Compose with Material 3, giving you <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">system-wide dictation</a> into any app, <a href="/voice-mode">live voice calls</a> and reliable notifications for <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Offline AI directly on the phone',
      body: 'Download <a href="/local-models">on-device models</a> (LiteRT-LM, MediaPipe, GGUF) and chat with no internet connection at all. CircleChat requires a reachable server for its agents.',
    },
    {
      title: 'Multi-model synthesis and Deep Research built in',
      body: '<a href="/echo-fusion">Echo Fusion</a> gathers answers from two to eight models and has a judge combine them, <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when needed, and <a href="/deep-research">Deep Research</a> compiles cited background reports.',
    },
    {
      title: 'Permissive MIT open source',
      body: 'EchoFlow is <a href="/open-source">MIT-licensed</a> with no separate paid hosting tier, and keeps all chats, keys and <a href="/spend-tracking">spend records</a> strictly on your device.',
    },
  ],
  theirStrengths: [
    'Runs full CLI coding and automation agents (Hermes, OpenClaw, Claude Code, opencode) in isolated Docker sandboxes',
    'Built for teams with roles, shared task boards, editable Markdown pages, approval cards and Slack/Telegram bridges',
    'Tool gateway with 2,000+ Composio apps, MCP servers and an encrypted credential vault',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a personal, native Android app for multi-model answers, research, browser tasks and offline AI with zero server setup.',
  chooseThem:
    'Choose <strong>CircleChat</strong> if you want a self-hosted or EU-hosted team group chat where CLI agents execute tasks in Docker sandboxes alongside your colleagues.',
  faqs: [
    {
      question: 'Is CircleChat free?',
      answer: 'Self-hosting CircleChat is free under the AGPL-3.0 licence, though you supply your own server and model API keys. Managed EU hosting starts at €23.20/month billed yearly (€29/month monthly) as of December 2026. EchoFlow is free under MIT with no server needed.',
    },
    {
      question: 'Does CircleChat have a native Android app?',
      answer: 'Its documentation describes a mobile-friendly web layout and installable PWA rather than a native Android app. EchoFlow is built natively for Android.',
    },
    {
      question: 'Can I use my OpenRouter, OpenAI or Anthropic key in EchoFlow?',
      answer: 'Yes. Like CircleChat, EchoFlow supports your own OpenRouter, OpenAI, Anthropic and OpenAI-compatible local endpoints, plus Gemini, xAI, Mistral, Groq and others.',
    },
    {
      question: 'Does EchoFlow have a browser agent with approvals like CircleChat?',
      answer: 'Yes. EchoFlow’s Browser Flow (beta) drives a live remote browser using your Firecrawl key and pauses for your approval before sensitive steps.',
    },
  ],
  sources: [
    { label: 'CircleChat pricing', url: 'https://circlechat.co/pricing/' },
    { label: 'What is CircleChat', url: 'https://circlechat.co/what-is-circlechat/' },
    { label: 'CircleChat documentation', url: 'https://circlechat.co/docs/' },
    { label: 'CircleChat on GitHub', url: 'https://github.com/tashfeenahmed/circlechat' },
  ],
  related: [
    { label: 'Browser Flow', href: '/browser-flow' },
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Local models', href: '/local-models' },
  ],
};

export default entry;
