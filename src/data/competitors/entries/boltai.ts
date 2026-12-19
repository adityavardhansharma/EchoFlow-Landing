import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'boltai',
  name: 'BoltAI',
  maker: 'BoltAI',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'BoltAI Alternative for Android — Free, Open-Source BYOK Chat | EchoFlow',
    description:
      'EchoFlow vs BoltAI: BoltAI is a paid Mac and iPhone AI workspace. Compare price, BYOK providers, local models, voice and research with a free native Android app.',
    primaryKeyword: 'BoltAI alternative',
    secondaryKeywords: ['BoltAI alternative Android', 'BoltAI vs EchoFlow', 'BoltAI pricing', 'BoltAI for Android'],
  },
  heading: 'BoltAI alternative for Android',
  lead: 'BoltAI is a native Mac and iPhone workspace sold as a one-time licence. EchoFlow is a free, open-source app for Android.',
  overview: [
    '<strong>BoltAI</strong> is a native AI workspace for Mac (and an iPhone/iPad app) that connects to your own accounts and API keys. Its site lists chat with model switching, agents, projects, a prompt library, document and screenshot analysis, a global shortcut, dictation, MCP tools and local models through Ollama and LM Studio. BoltAI does not include AI credits.',
    'It is built around macOS, with mobile as a companion. A <strong>BoltAI alternative for Android</strong> should be free, native and keep your keys on the phone, which is where EchoFlow fits.',
  ],
  pricing:
    'BoltAI is sold as one-time licences with a 14-day free trial: Pro $99 (2 desktop devices and 1 mobile), Pro+ $199 (3 desktop and 2 mobile) and Lifetime $399 (5 desktop and 3 mobile, lifetime updates); help pages also list an Essential licence. Standard licences include one year of updates and sync, then a 40% renewal. Prices from boltai.com/pricing, December 2026, and sale prices may differ. AI usage is billed separately.',
  platforms: 'macOS (13.5+), iPhone and iPad; no Android app listed',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'One-time licence from $99; 14-day trial' },
    { label: 'Android', echoflow: 'Native Android app, Android 7.0+', competitor: 'Not offered as far as its site shows' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
    { label: 'BYOK providers', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Mistral and more', competitor: 'OpenAI, Anthropic, Gemini, Mistral, Azure, Bedrock and more' },
    { label: 'Local models', echoflow: 'Run on the phone; also Ollama and LM Studio endpoints', competitor: 'Ollama and LM Studio on your computer' },
    { label: 'Multi-model', echoflow: 'Echo Fusion, Echo Adviser, Echo Agents', competitor: 'Agents and multi-agent chats' },
    { label: 'Voice', echoflow: 'Live voice calls and system-wide dictation', competitor: 'Dictation on Mac' },
    { label: 'Sync and accounts', echoflow: 'No account, no cloud sync; data on the device', competitor: 'Optional Cloud Sync between your devices' },
  ],
  advantages: [
    {
      title: 'Free, not a $99–$399 licence',
      body: 'EchoFlow has no licence fee, trial or renewal. You pay model providers directly, and the on-device <a href="/spend-tracking">Spend ledger</a> shows what each key cost.',
    },
    {
      title: 'Built for Android',
      body: 'BoltAI targets Mac and iPhone. EchoFlow is a native Material 3 app with <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">dictation into any app</a> and <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Models on the phone',
      body: 'EchoFlow runs LiteRT-LM, MediaPipe and GGUF models on the device, no computer needed. See <a href="/local-models">local models</a>.',
    },
    {
      title: 'Open source you can inspect',
      body: 'The whole app is <a href="/open-source">MIT-licensed on GitHub</a> and keys never leave the device. BoltAI is closed source.',
    },
    {
      title: 'Research and voice tools included',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/voice-mode">live voice calls</a>, <a href="/echo-fusion">Echo Fusion</a> and <a href="/artifacts">Artifacts</a> come with the app at no extra cost.',
    },
  ],
  theirStrengths: [
    'Deep macOS integration: global shortcut, instant chat overlay and inline editing',
    'Optional Cloud Sync across Mac and iPhone',
    'A pay-once licence suits people who dislike subscriptions on a desktop',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a free, open-source AI app on Android with your own keys and on-device models.',
  chooseThem:
    'Choose <strong>BoltAI</strong> if you work mostly on a Mac and want its system-wide shortcuts and sync with an iPhone.',
  faqs: [
    {
      question: 'Is BoltAI free?',
      answer: 'It has a 14-day free trial, then needs a paid one-time licence, listed from $99 on its pricing page. You also pay your AI providers. EchoFlow is free.',
    },
    {
      question: 'Does BoltAI work on Android?',
      answer: 'Its site lists Mac and iPhone/iPad. It does not offer an Android app as far as its site shows. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I use my API keys in EchoFlow?',
      answer: 'Yes. OpenAI, Anthropic, Gemini, OpenRouter, xAI, Groq, Mistral and others work, plus OpenAI-compatible and Ollama endpoints.',
    },
    {
      question: 'Does EchoFlow sync with a Mac?',
      answer: 'No. EchoFlow is Android only and has no cloud sync. BoltAI offers optional sync across Mac and iPhone.',
    },
  ],
  sources: [
    { label: 'BoltAI', url: 'https://boltai.com/' },
    { label: 'BoltAI pricing', url: 'https://boltai.com/pricing' },
    { label: 'BoltAI licence comparison', url: 'https://help.boltai.com/articles/4748528-compare-licenses' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Spend tracking', href: '/spend-tracking' },
  ],
};

export default entry;
