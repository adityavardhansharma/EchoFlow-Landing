import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'bloome',
  name: 'Bloome',
  maker: 'Bloome AI',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Bloome Alternative for Android — Multi-Model Chat, Free & Open-Source | EchoFlow',
    description:
      'EchoFlow vs Bloome on Android: group-chat AI agents against a free, MIT-licensed app with Echo Fusion, Echo Agents, on-device models and your own keys. Pricing and features compared.',
    primaryKeyword: 'Bloome alternative',
    secondaryKeywords: ['Bloome alternative Android', 'Bloome vs EchoFlow', 'Bloome pricing', 'multi-agent AI chat Android'],
  },
  heading: 'Bloome alternative for Android',
  lead: 'Bloome puts people and AI agents in shared group chats, billed in credits. EchoFlow is a free Android app where several models work together on your own keys.',
  overview: [
    '<strong>Bloome</strong> is an agent-first messaging platform. People and AI agents share group chats, threads and @mentions, and you can connect coding agents such as Claude Code or Codex, clone agents from a marketplace, or run cloud agents (beta). It has apps for macOS, Windows, iOS and Android, plus a web client.',
    'A <strong>Bloome alternative</strong> makes sense if you are one person on an Android phone and want several models to collaborate on an answer without a team workspace, a credit balance or an account. EchoFlow does that with Echo Fusion, Echo Adviser and Echo Agents.',
  ],
  pricing:
    'Bloome is free to download and start. Bloome-hosted models and cloud agents are billed in prepaid credits, where one credit is one dollar; new accounts start at a $0 balance and need a top-up before using hosted models or cloud agents. Per-token rates are listed in the app under Settings, Pricing. Source: bloome.im docs, December 2026.',
  platforms: 'macOS, Windows, iOS, Android and web',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free to start; prepaid credits for hosted models and cloud agents' },
    { label: 'Account', echoflow: 'None; chats and keys stay on the device', competitor: 'Sign-in with one account synced across devices' },
    { label: 'Main idea', echoflow: 'One person, several models working on one answer', competitor: 'People and agents together in group chats' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion: 2–8 models answer, a judge combines (OpenRouter key)', competitor: 'Compare Claude, ChatGPT and DeepSeek side by side in a thread' },
    { label: 'Your own keys', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Mistral and more', competitor: 'Hosted models on credits; coding agents can use your own CLI subscription' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF models, offline', competitor: 'Not offered as far as its site shows' },
    { label: 'Group chat with other people', echoflow: 'No', competitor: 'Yes, humans and agents share chats' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Not stated as open source on its site' },
  ],
  advantages: [
    {
      title: 'No credits, no balance',
      body: 'EchoFlow never bills you. You pay OpenRouter, OpenAI, Anthropic or another provider at their own prices, and the <a href="/spend-tracking">on-device Spend ledger</a> shows what each key cost. There is no top-up step before you can chat.',
    },
    {
      title: 'Models collaborate without a team workspace',
      body: '<a href="/echo-fusion">Echo Fusion</a> sends one question to 2–8 models and has a judge combine them. <a href="/echo-adviser">Echo Adviser</a> consults a stronger model, and <a href="/echo-agents">Echo Agents</a> add search and fetch tools. It is the cross-checking idea, built for one person.',
    },
    {
      title: 'Works with no account and offline',
      body: 'EchoFlow has no sign-up, backend or telemetry; chats and keys stay on the phone (<a href="/privacy">privacy</a>). It can also run models on the device with <a href="/local-models">local models</a>, so it still answers with no connection.',
    },
    {
      title: 'Native Android tools',
      body: 'Built in Kotlin and Jetpack Compose, EchoFlow adds <a href="/dictation">system-wide dictation</a>, <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/scheduled-tasks">scheduled tasks</a> and <a href="/voice-mode">live voice calls</a> that a cross-platform chat client does not target.',
    },
    {
      title: 'Research and browsing on your keys',
      body: '<a href="/deep-research">Deep Research</a> runs in the background and returns cited reports, with free <a href="/free-web-search">EchoCrawl search</a>. <a href="/browser-flow">Browser Flow</a> drives a live remote browser with your Firecrawl key and asks before sensitive steps.',
    },
    {
      title: 'Whole app is open source',
      body: 'EchoFlow is MIT-licensed on GitHub, so you can <a href="/open-source">read and build</a> exactly what runs on your phone.',
    },
  ],
  theirStrengths: [
    'Real group chats where teammates and agents work in the same thread, which EchoFlow does not offer',
    'Connects coding agents like Claude Code and Codex, and has an agent marketplace',
    'One account across desktop, web, iOS and Android, with cloud agents (beta) that keep running',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you work alone on an Android phone and want several models to cross-check each other, with your own keys, on-device options and no credits.',
  chooseThem:
    'Choose <strong>Bloome</strong> if you want teammates and AI agents in one shared chat, or need coding agents and cloud agents across desktop, web and iPhone.',
  faqs: [
    {
      question: 'Is Bloome free?',
      answer: 'Bloome is free to download and sign up, but hosted models and cloud agents use prepaid credits (one credit is one dollar), starting from a $0 balance. EchoFlow is free with no credits; you pay only the providers you connect.',
    },
    {
      question: 'Does Bloome work on Android?',
      answer: 'Yes. Bloome lists a native Android app on Google Play, along with macOS, Windows, iOS and web. EchoFlow is Android-only.',
    },
    {
      question: 'Can EchoFlow do group chats with other people?',
      answer: 'No. EchoFlow is a personal app. Its multi-model features, Echo Fusion, Echo Adviser and Echo Agents, let several models work on your question, but only you are in the chat.',
    },
    {
      question: 'Can I use my own API keys in EchoFlow?',
      answer: 'Yes. OpenRouter, OpenAI, Anthropic, Gemini, xAI, Mistral, Groq and others work with your own keys, stored on the device. Echo Fusion, Adviser and Agents need an OpenRouter key.',
    },
  ],
  sources: [
    { label: 'Bloome introduction', url: 'https://bloome.im/bloome-introduction' },
    { label: 'Bloome credits and billing', url: 'https://bloome.im/docs/en/credits' },
    { label: 'Bloome downloads', url: 'https://bloome.im/download' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Pachat alternative', href: '/alternatives/pachat' },
  ],
};

export default entry;
