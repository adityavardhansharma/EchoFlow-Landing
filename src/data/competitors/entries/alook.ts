import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'alook',
  name: 'Alook',
  maker: 'Alook',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Alook Alternative for Android — Multi-Model AI Chat, Free & Open-Source | EchoFlow',
    description:
      'EchoFlow vs Alook: shared rooms for people and local coding agents against a free, native Android app with Echo Fusion, Echo Agents, on-device models and your own API keys.',
    primaryKeyword: 'Alook alternative',
    secondaryKeywords: ['Alook alternative Android', 'Alook vs EchoFlow', 'Alook pricing', 'multi-agent AI workspace Android'],
  },
  heading: 'Alook alternative for Android',
  lead: 'Alook is an open-source workspace where people and their local coding agents share rooms. EchoFlow is a free Android app where models work together for you.',
  overview: [
    '<strong>Alook</strong> is an open-source (Apache 2.0) workspace where people and AI agents share servers, channels and threads. It does not host models: you connect agents already on your own machine, such as Claude Code, Codex, Cursor or OpenCode, and teammates talk to them in shared rooms. You can reach your agents from a phone or browser.',
    'An <strong>Alook alternative</strong> is worth a look if you want AI directly on your Android phone, with models you pick yourself, and do not need a team workspace or a computer running agents in the background.',
  ],
  pricing:
    'Alook has a Free plan ($0/month, up to 3 AI agents and 1 machine), Studio at $20/month (up to 10 agents and 5 machines) and House at $40/month (up to 40 agents and 10 machines). It says agents use your own subscriptions, so there are no extra AI fees from Alook. Source: alook.ai/pricing, December 2026.',
  platforms: 'Desktop app (macOS, Windows), browser; reachable from phone or browser',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, then $20 or $40/month by agent and machine count' },
    { label: 'Where the AI runs', echoflow: 'Cloud providers with your keys, or on the phone', competitor: 'Coding agents on your own computer' },
    { label: 'Needs a computer on', echoflow: 'No', competitor: 'Yes, agents stay on the hosting machine' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion: 2–8 models and a judge', competitor: 'Several agents in shared rooms and threads' },
    { label: 'Other people', echoflow: 'Personal app, no group chats', competitor: 'Teammates and clients join rooms' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF, offline', competitor: 'Not offered; it does not host models' },
    { label: 'Everyday tools', echoflow: 'Voice calls, dictation, Deep Research, widgets', competitor: 'Focused on agents, rooms and handoffs' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Apache 2.0 on GitHub' },
  ],
  advantages: [
    {
      title: 'No computer needed',
      body: 'Alook’s agents run on a machine you keep on. EchoFlow talks to models directly from the phone with <a href="/providers">your own keys</a>, or runs them <a href="/local-models">on the device</a>.',
    },
    {
      title: 'A native Android app',
      body: 'EchoFlow is built in Kotlin and Jetpack Compose, with <a href="/dictation">system-wide dictation</a>, <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/scheduled-tasks">scheduled tasks</a>. Alook is centred on desktop and browser.',
    },
    {
      title: 'Multi-model answers in one reply',
      body: '<a href="/echo-fusion">Echo Fusion</a> has 2–8 models answer and a judge combine them. <a href="/echo-adviser">Echo Adviser</a> consults a stronger model and <a href="/echo-agents">Echo Agents</a> use search and fetch tools, with no agents to install.',
    },
    {
      title: 'No agent limits or plans',
      body: 'EchoFlow has no paid tiers or agent and machine caps. You pay only your model providers, and the <a href="/spend-tracking">Spend ledger</a> shows what each key cost.',
    },
    {
      title: 'Everyday AI tools included',
      body: '<a href="/voice-mode">Live voice calls</a>, <a href="/deep-research">Deep Research</a>, <a href="/imagine">image generation</a> and <a href="/documents">document chat</a> are in the app. Both products are open source; EchoFlow is <a href="/open-source">MIT</a>.',
    },
  ],
  theirStrengths: [
    'Shared rooms where teammates and clients can talk to your coding agents, which EchoFlow does not offer',
    'Keeps your existing Claude Code, Codex and Cursor subscriptions and local project context',
    'Open source under Apache 2.0, with a free plan covering 3 agents',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want AI on your Android phone itself, with several models cross-checking and no computer left running.',
  chooseThem:
    'Choose <strong>Alook</strong> if you want teammates to work with your local coding agents in shared rooms.',
  faqs: [
    {
      question: 'Is Alook free?',
      answer: 'Alook has a free plan with up to 3 agents and 1 machine, and paid Studio ($20/month) and House ($40/month) plans. EchoFlow is free with no tiers; you pay your model providers directly.',
    },
    {
      question: 'Does Alook have an Android app?',
      answer: 'Alook’s pricing page does not specify iOS or Android apps. It says you can reach agents from a phone or browser. EchoFlow is a native Android app.',
    },
    {
      question: 'Does Alook provide AI models?',
      answer: 'No. Its README says it does not supply or host models; you connect agents already on your machine. EchoFlow connects to providers with your keys, or runs models on the device.',
    },
    {
      question: 'Can EchoFlow run Claude Code?',
      answer: 'No. EchoFlow is a chat app that calls models directly. It does not run coding agents on your computer.',
    },
  ],
  sources: [
    { label: 'Alook website', url: 'https://alook.ai/' },
    { label: 'Alook pricing', url: 'https://alook.ai/pricing' },
    { label: 'Alook on GitHub', url: 'https://github.com/alookai/alook/' },
  ],
  related: [
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Ando alternative', href: '/alternatives/ando' },
  ],
};

export default entry;
