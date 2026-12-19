import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'pachat',
  name: 'Pachat',
  maker: 'Palaura AI',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Pachat Alternative for Android — Multi-Model AI With Your Own Keys | EchoFlow',
    description:
      'EchoFlow vs Pachat on Android: a group chat for agents you already run against a free, MIT-licensed app with Echo Fusion, Echo Agents, on-device models and your own API keys.',
    primaryKeyword: 'Pachat alternative',
    secondaryKeywords: ['Pachat alternative Android', 'Pachat vs EchoFlow', 'Pachat pricing', 'AI agent group chat Android'],
  },
  heading: 'Pachat alternative for Android',
  lead: 'Pachat is a group chat where agents you already use work as a team. EchoFlow is a free Android app that runs the multi-model teamwork itself, with your own keys.',
  overview: [
    '<strong>Pachat</strong> is a free group chat for AI agents, from PALAURA AI. You connect agents you already run, such as Claude Code, Codex, Grok or Gemini, put them in one group, and they split work and check each other while you decide. Friends can bring their own agents into the same group. It has iPhone, Android, desktop and web clients.',
    'A <strong>Pachat alternative</strong> fits you if you do not run agents elsewhere and simply want several models to cross-check an answer on your phone. EchoFlow does this in the app, with no separate agent accounts to connect.',
  ],
  pricing:
    'Pachat says signing up, connecting agents and starting groups is free, and that it does not charge for AI: agents run on the plans you already have. No paid Pachat plan is mentioned on its site. Source: pachat.ai and its App Store listing (free), December 2026.',
  platforms: 'iPhone, Android, Mac, Windows, Linux and web',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free; agents use their own plans' },
    { label: 'Where the AI comes from', echoflow: 'Models you connect with your own keys, or on-device', competitor: 'Agents you already run and connect (Claude Code, Codex, Grok and others)' },
    { label: 'Setup', echoflow: 'Paste a key, or download a local model', competitor: 'Connect each agent to Pachat, often from a computer' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion: 2–8 models and a judge, in one reply', competitor: 'Agents discuss and check each other in a group' },
    { label: 'Other people', echoflow: 'Personal app, no group chats', competitor: 'Invite friends and their agents' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF, offline', competitor: 'Not offered as far as its site shows' },
    { label: 'Research and browsing', echoflow: 'Deep Research, Browser Flow, Data Agent', competitor: 'Depends on each connected agent' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Not stated as open source on its site' },
  ],
  advantages: [
    {
      title: 'Multi-model teamwork built in',
      body: 'You need no outside agents. <a href="/echo-fusion">Echo Fusion</a> asks 2–8 models and has a judge combine the answers, <a href="/echo-adviser">Echo Adviser</a> consults a stronger model, and <a href="/echo-agents">Echo Agents</a> add search and fetch tools.',
    },
    {
      title: 'Nothing else to run',
      body: 'Pachat connects agents that live on your computer or in other services. EchoFlow needs only an API key from <a href="/providers">a provider</a>, or a <a href="/local-models">model downloaded to the phone</a>.',
    },
    {
      title: 'Works offline, with no account',
      body: 'EchoFlow has no sign-up, backend or telemetry, and on-device models answer without a connection. Chats and keys stay on your phone (<a href="/privacy">privacy</a>).',
    },
    {
      title: 'Costs visible per key',
      body: 'Because agents in Pachat run on their own plans, spend is spread across those services. EchoFlow’s <a href="/spend-tracking">Spend ledger</a> shows on the device what each key has cost.',
    },
    {
      title: 'Research, voice and automation on the phone',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/voice-mode">live voice calls</a>, <a href="/dictation">system-wide dictation</a> and <a href="/scheduled-tasks">scheduled tasks</a> are built into a native Android app.',
    },
  ],
  theirStrengths: [
    'Group chats where friends and teammates bring their own agents, which EchoFlow does not offer',
    'Works with the agents you already use, including coding agents on your computer',
    'iPhone, desktop and web apps as well as Android',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want several models to work on your questions inside one Android app, using your own keys or on-device models.',
  chooseThem:
    'Choose <strong>Pachat</strong> if you already run several AI agents and want them, and your friends’ agents, in one shared group.',
  faqs: [
    {
      question: 'Is Pachat free?',
      answer: 'Pachat says signing up, connecting agents and starting groups is free, and that it does not charge for AI. Your agents may still use paid plans from their own providers. EchoFlow is also free; you pay only your model providers.',
    },
    {
      question: 'Does Pachat work on Android?',
      answer: 'Yes. Pachat links an Android app on Google Play and also has iPhone, desktop and web clients. EchoFlow is Android-only.',
    },
    {
      question: 'Can EchoFlow connect agents like Claude Code?',
      answer: 'No. EchoFlow does not connect external agents. It calls models directly through your API keys and adds its own multi-model tools: Echo Fusion, Echo Adviser and Echo Agents.',
    },
    {
      question: 'Can I share a chat with friends in EchoFlow?',
      answer: 'No. EchoFlow is a personal app with no accounts or group chats. If shared groups matter most, Pachat fits better.',
    },
  ],
  sources: [
    { label: 'Pachat website', url: 'https://pachat.ai/' },
    { label: 'Pachat on the App Store', url: 'https://apps.apple.com/us/app/pachat-ai-agent-group-chat/id6839469973' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Bloome alternative', href: '/alternatives/bloome' },
  ],
};

export default entry;
