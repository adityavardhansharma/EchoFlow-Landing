import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'genspark',
  name: 'Genspark',
  maker: 'Genspark',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Genspark Alternative for Android — Free Agents, Your Own Keys, No Credits | EchoFlow',
    description:
      'EchoFlow vs Genspark: Plus and Pro credit plans compared with a free, open-source Android app with Deep Research, agents and browser automation using your own API keys.',
    primaryKeyword: 'Genspark alternative',
    secondaryKeywords: ['Genspark vs EchoFlow', 'Genspark pricing', 'Genspark alternative Android', 'AI agent app Android'],
  },
  heading: 'Genspark alternative for Android',
  lead: 'Genspark is a credit-based AI workspace built around a Super Agent. EchoFlow brings research, agents and browser automation to Android with your own keys and no credits.',
  overview: [
    '<strong>Genspark</strong> is an AI workspace where a Super Agent plans a task and delivers slides, sheets, documents, code, images and more. Everything draws from one credit balance across Free, Plus, Pro, Team and Enterprise plans. It lists web, iOS and Android apps.',
    'A <strong>Genspark alternative</strong> suits you if you would rather not budget credits, or you want to choose the model yourself. EchoFlow is a free Android app with <a href="/deep-research">Deep Research</a>, <a href="/echo-agents">Echo Agents</a>, <a href="/browser-flow">Browser Flow</a> and <a href="/data-agent">Data Agent</a>, run on your own provider keys.',
  ],
  pricing:
    'Genspark’s Help Center lists Free ($0, 100 credits a day up to a lifetime limit, 1 GB storage), Plus at $24.99/month ($19.99/month billed annually, from 10,000 monthly credits, 50 GB), Pro at $249.99/month ($199.99/month billed annually, from 125,000 credits, 1 TB), Team at $40 per seat/month and custom Enterprise. Flagship models always use credits. Prices from genspark.ai, December 2026.',
  platforms: 'Web, iOS, Android, Chrome extension',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, Plus $24.99/mo, Pro $249.99/mo, Team $40/seat/mo' },
    { label: 'Billing model', echoflow: 'Your provider’s per-token prices, tracked in Spend', competitor: 'One credit balance for all agents and models' },
    { label: 'Account', echoflow: 'No account; data on device', competitor: 'Genspark account and cloud AI Drive' },
    { label: 'Models', echoflow: 'Any provider you connect, or on-device', competitor: 'Genspark picks from a catalogue of models' },
    { label: 'Research', echoflow: 'Deep Research, cited background reports', competitor: 'Super Agent, Deep Research and AI Docs' },
    { label: 'Browser automation', echoflow: 'Browser Flow, approves sensitive steps (beta)', competitor: 'Agent runs a browser in its own sandbox' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Needs internet' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'No credits to run out of',
      body: 'Genspark meters work in credits that reset monthly, and it does not publish a per-task credit price. EchoFlow bills nothing itself: you pay your chosen provider and the <a href="/spend-tracking">Spend ledger</a> shows what each key cost, to the cent.',
    },
    {
      title: 'Agents with models you pick',
      body: '<a href="/echo-agents">Echo Agents</a> pair search and fetch tools with a worker model you choose, <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when needed, and <a href="/echo-fusion">Echo Fusion</a> lets 2–8 models answer for a judge to combine. These need an OpenRouter key.',
    },
    {
      title: 'Private, on-device data',
      body: 'EchoFlow has no account, backend or telemetry. Chats, settings and keys stay on the phone. Genspark stores files in its cloud AI Drive and ties usage to an account. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Offline and local models',
      body: 'Run models on Android with LiteRT-LM, MediaPipe or llama.cpp, from <a href="/local-models">local models</a> or <a href="/hugging-face-models">Hugging Face</a>, without a connection or a bill.',
    },
    {
      title: 'Research, browsing and automation built in',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/browser-flow">Browser Flow</a>, <a href="/data-agent">Data Agent</a> and <a href="/scheduled-tasks">scheduled tasks</a> all work from the same app, and you can generate with <a href="/imagine">Imagine</a> too.',
    },
  ],
  theirStrengths: [
    'A full office suite of agents: slides, sheets, docs and code in one workspace',
    'Hosted cloud sandbox, so tasks keep running with no setup on your side',
    'Team and Enterprise plans with admin and SCIM, which EchoFlow does not offer',
    'iOS and web apps, plus a Chrome extension',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want agents and research on an Android phone, with your own keys, no credits and no account.',
  chooseThem:
    'Choose <strong>Genspark</strong> if you want finished slide decks, sheets and documents from a hosted agent, or a team plan.',
  faqs: [
    {
      question: 'Is Genspark free?',
      answer: 'Genspark has a free plan with 100 credits a day, up to a lifetime limit. Plus starts at $24.99/month and Pro at $249.99/month. EchoFlow is free and you pay only the providers you connect.',
    },
    {
      question: 'Does Genspark work on Android?',
      answer: 'Genspark lists web, iOS and Android access. EchoFlow is a native Android app only.',
    },
    {
      question: 'Can EchoFlow make slides and documents like Genspark?',
      answer: 'EchoFlow creates versioned documents and pages with <a href="/artifacts">Artifacts</a>. It does not have a dedicated slides or sheets agent.',
    },
    {
      question: 'Can I use the same models in EchoFlow?',
      answer: 'Many of the same frontier models are available through OpenRouter or each lab’s own API with your keys. Availability depends on your provider.',
    },
  ],
  sources: [
    { label: 'Genspark membership plans', url: 'https://www.genspark.ai/helpcenter/membership-plans' },
    { label: 'Genspark membership benefits', url: 'https://www.genspark.ai/membership-benefits-lp' },
  ],
  related: [
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Browser Flow', href: '/browser-flow' },
    { label: 'Manus alternative', href: '/alternatives/manus' },
  ],
};

export default entry;
