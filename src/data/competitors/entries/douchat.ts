import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'douchat',
  name: 'Douchat',
  maker: 'Douchat',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Douchat Alternative for Android — Native Multi-Model AI, Free | EchoFlow',
    description:
      'EchoFlow vs Douchat for Android users: a desktop and web chat where agents are contacts, against a native, MIT-licensed Android app with Echo Fusion and your own API keys.',
    primaryKeyword: 'Douchat alternative',
    secondaryKeywords: ['Douchat alternative Android', 'Douchat vs EchoFlow', 'Douchat pricing', 'AI agent chat app Android'],
  },
  heading: 'Douchat alternative for Android',
  lead: 'Douchat is a chat app whose contacts are AI agents, run from a desktop app and the web. EchoFlow is a native Android app with its own multi-model tools.',
  overview: [
    '<strong>Douchat</strong> is a chat app where the contacts are agents. You can turn agent command-line tools on your computer, such as Claude Code, Codex or Gemini, into contacts, create cloud agents, put them in group chats with @mentions and a lead agent, and share groups with friends who bring their own agents. It offers a desktop app and a web app.',
    'A <strong>Douchat alternative</strong> suits you if you want AI on an Android phone rather than a desktop, and prefer several models answering one question over managing a team of agent contacts.',
  ],
  pricing:
    'Douchat’s pricing page lists no named plans. It sells one-time credit top-ups ($5, $10, $50 or a custom amount; $1 adds 1,000 credits) for its hosted models, with no automatic renewal. You can also add your own OpenAI- or Anthropic-compatible provider such as OpenRouter. Source: douchat.ai, December 2026.',
  platforms: 'Desktop app and web (app.douchat.ai); an Android app is not mentioned on its pricing page',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Credit top-ups ($1 = 1,000 credits), or your own provider' },
    { label: 'Built for', echoflow: 'Android phones, native Kotlin and Compose', competitor: 'Desktop app and web' },
    { label: 'Account', echoflow: 'None; data stays on the device', competitor: 'Account for cloud sync and shared groups' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion: 2–8 models and a judge', competitor: 'Group chats of several agents with a lead agent' },
    { label: 'Your own keys', echoflow: 'Many providers plus Ollama and custom endpoints', competitor: 'Any OpenAI- or Anthropic-compatible provider' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF, offline', competitor: 'Not offered as far as its site shows' },
    { label: 'Shared groups with friends', echoflow: 'No', competitor: 'Yes, each friend brings their own agents' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Not stated as open source on its site' },
  ],
  advantages: [
    {
      title: 'Made for the phone you carry',
      body: 'Douchat runs agents from a desktop app and the web. EchoFlow is a native Android app with <a href="/dictation">dictation into any app</a>, <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/scheduled-tasks">scheduled tasks</a> that notify you.',
    },
    {
      title: 'Multi-model answers without setting up agents',
      body: '<a href="/echo-fusion">Echo Fusion</a> has 2–8 models answer and a judge combine them; <a href="/echo-adviser">Echo Adviser</a> and <a href="/echo-agents">Echo Agents</a> add a stronger model and tools. No agent contacts, roles or CLIs to configure.',
    },
    {
      title: 'No credits to buy',
      body: 'EchoFlow has no hosted credits. You use your own keys from <a href="/providers">many providers</a> at their prices, tracked in the on-device <a href="/spend-tracking">Spend ledger</a>.',
    },
    {
      title: 'Offline and private by design',
      body: 'EchoFlow needs no account, and <a href="/local-models">on-device models</a> run with no connection. Nothing syncs to an EchoFlow server because there isn’t one (<a href="/privacy">privacy</a>).',
    },
    {
      title: 'Research and browsing in the app',
      body: '<a href="/deep-research">Deep Research</a> returns cited reports in the background, and <a href="/browser-flow">Browser Flow</a> drives a live browser with your Firecrawl key. The whole app is <a href="/open-source">MIT-licensed</a>.',
    },
  ],
  theirStrengths: [
    'Turns agent CLIs on your computer, such as Claude Code and Codex, into chat contacts',
    'Shared groups where friends and their agents join in, plus routines and IM bridges',
    'Desktop and web clients with cloud sync across them',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want multi-model AI on an Android phone with your own keys, local models and no account.',
  chooseThem:
    'Choose <strong>Douchat</strong> if you want to chat with your desktop agent tools as contacts, or share agent groups with friends.',
  faqs: [
    {
      question: 'Is Douchat free?',
      answer: 'Douchat’s pricing page shows credit top-ups rather than plans, and does not mention a free tier. You can also connect your own compatible provider. EchoFlow is free; you pay your providers directly.',
    },
    {
      question: 'Does Douchat have an Android app?',
      answer: 'Its site describes a desktop app and a web app. An Android app is not mentioned on the pages we checked. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I use OpenRouter in EchoFlow?',
      answer: 'Yes. EchoFlow supports OpenRouter, and Echo Fusion, Echo Adviser and Echo Agents use an OpenRouter key.',
    },
    {
      question: 'Can EchoFlow use my Claude Code or Codex agents?',
      answer: 'No. EchoFlow talks to models through API keys and on-device runtimes, not to agent command-line tools on your computer.',
    },
  ],
  sources: [
    { label: 'Douchat home', url: 'https://douchat.ai/' },
    { label: 'Douchat pricing', url: 'https://douchat.ai/pricing' },
    { label: 'Douchat group chats', url: 'https://douchat.ai/features/group-chats' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Custom endpoints', href: '/custom-endpoints' },
    { label: 'Alook alternative', href: '/alternatives/alook' },
  ],
};

export default entry;
