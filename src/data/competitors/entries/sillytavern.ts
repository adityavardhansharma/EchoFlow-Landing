import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'sillytavern',
  name: 'SillyTavern',
  maker: 'SillyTavern community',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'SillyTavern Alternative for Android — Native App, No Termux Setup | EchoFlow',
    description:
      'EchoFlow vs SillyTavern on Android: SillyTavern runs through Node.js and Termux. Compare setup, BYOK providers, on-device models, voice and research in a native app.',
    primaryKeyword: 'SillyTavern alternative Android',
    secondaryKeywords: ['SillyTavern alternative', 'SillyTavern vs EchoFlow', 'SillyTavern Android', 'SillyTavern pricing'],
  },
  heading: 'SillyTavern alternative for Android',
  lead: 'SillyTavern is built for character roleplay and runs through Termux on Android. EchoFlow is a native app for general chat, research and agents.',
  overview: [
    '<strong>SillyTavern</strong> is an open-source, locally installed interface for text-generation LLMs, image engines and text-to-speech. It focuses on character cards, personas, World Info, group chats between characters, extensions and fine generation controls. You supply a backend such as an OpenAI-compatible API, KoboldAI, Tabby or AI Horde.',
    'Its documentation covers Windows, Linux/macOS, Docker and Android through Termux. A <strong>SillyTavern alternative for Android</strong> suits people who want general-purpose AI, research and tools in a native app, without Node.js and a terminal.',
  ],
  pricing:
    'SillyTavern is free and open source under AGPL-3.0, and its docs say the project does not accept monetary donations. You pay the backend you connect, if it is a paid API. Checked on docs.sillytavern.app, December 2026.',
  platforms: 'Windows, Linux, macOS, Docker and Android (via Termux)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free; backend costs if paid API' },
    { label: 'Install on Android', echoflow: 'Install the app', competitor: 'Node.js 20+ in Termux, opened in a browser' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'AGPL-3.0' },
    { label: 'Focus', echoflow: 'General chat, research, agents and tools', competitor: 'Character roleplay and story chat' },
    { label: 'Backends', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq and more', competitor: 'OpenAI-compatible, KoboldAI, Tabby, AI Horde and others' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF run natively', competitor: 'Needs a separate backend; it is only an interface' },
    { label: 'Voice', echoflow: 'Live calls and system-wide dictation', competitor: 'Text-to-speech through extensions' },
    { label: 'Research', echoflow: 'Deep Research with cited reports', competitor: 'Web search via extensions' },
  ],
  advantages: [
    {
      title: 'A real Android app',
      body: 'EchoFlow is installed like any app, with a native Material 3 interface and <a href="/home-screen-widgets">home-screen widgets</a>. No Termux, Node.js or browser tab required.',
    },
    {
      title: 'Models included, not just an interface',
      body: 'SillyTavern needs a backend. EchoFlow runs <a href="/local-models">models on the phone</a> and connects to <a href="/providers">many providers</a> directly.',
    },
    {
      title: 'Tools for work, not only roleplay',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/documents">document chat</a>, <a href="/projects">projects</a>, <a href="/artifacts">artifacts</a> and <a href="/browser-flow">Browser Flow</a> are built in.',
    },
    {
      title: 'Voice calls and multi-model answers',
      body: '<a href="/voice-mode">Live voice calls</a> and <a href="/echo-fusion">Echo Fusion</a>, where several models answer and a judge combines them, work with your own keys.',
    },
    {
      title: 'Private on the device',
      body: 'No account, backend or telemetry; chats and keys stay on the phone. See <a href="/privacy">privacy</a>.',
    },
  ],
  theirStrengths: [
    'Deep character tooling: character cards, personas, World Info and group chats between characters',
    'Large extension ecosystem and fine control over generation settings',
    'Runs on desktop and servers as well as Android',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a native Android assistant for everyday chat, research and tools.',
  chooseThem:
    'Choose <strong>SillyTavern</strong> if character roleplay and story chat with detailed controls and extensions is the point.',
  faqs: [
    {
      question: 'Is SillyTavern free?',
      answer: 'Yes. It is free and open source under AGPL-3.0. You pay the model API you connect, if any. EchoFlow is free and MIT-licensed.',
    },
    {
      question: 'Does SillyTavern work on Android?',
      answer: 'Its docs include an Android guide using Termux. It is not a native Android app. EchoFlow is a native app that installs normally.',
    },
    {
      question: 'Can EchoFlow do character roleplay?',
      answer: 'You can set system prompts and instructions in <a href="/projects">Projects</a>, but EchoFlow has no character-card system like SillyTavern.',
    },
    {
      question: 'Can I use the same API keys?',
      answer: 'Yes. OpenAI-compatible, OpenRouter, OpenAI, Anthropic, Gemini and other keys work in EchoFlow.',
    },
  ],
  sources: [
    { label: 'SillyTavern documentation', url: 'https://docs.sillytavern.app/' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Projects', href: '/projects' },
  ],
};

export default entry;
