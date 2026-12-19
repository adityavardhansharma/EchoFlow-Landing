import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'kagi-assistant',
  name: 'Kagi Assistant',
  maker: 'Kagi',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Kagi Assistant Alternative for Android — Free, Open-Source, Bring Your Own Keys | EchoFlow',
    description:
      'EchoFlow vs Kagi Assistant: pricing, models, web search, privacy and Android support compared. A free Android app that uses your own keys and can run models offline.',
    primaryKeyword: 'Kagi Assistant alternative',
    secondaryKeywords: ['Kagi Assistant alternative Android', 'Kagi Assistant vs EchoFlow', 'Kagi Assistant pricing', 'Kagi Ultimate alternative'],
  },
  heading: 'Kagi Assistant alternative for Android',
  lead: 'Kagi Assistant is a privacy-minded chat tool bundled with Kagi Search. EchoFlow is a free Android app that gives you your own keys, on-device models and cited Deep Research.',
  overview: [
    '<strong>Kagi Assistant</strong> is the chat interface that comes with a Kagi Search membership. It offers models from providers such as Anthropic, OpenAI, Google, Mistral and DeepSeek, optional web access powered by Kagi Search, file uploads, saved threads and custom assistants. Kagi says conversations are not used to train models.',
    'A <strong>Kagi Assistant alternative</strong> is worth a look if you do not want a search subscription just to chat, want to use your own provider keys, or want models that run on your phone.',
  ],
  pricing:
    'Kagi plans, from kagi.com/pricing in December 2026: Trial (free, 100 Assistant interactions), Starter $5/month, Professional $10/month and Ultimate $25/month. Premium models such as Claude Sonnet and Opus and GPT-series models need Ultimate; research mode is listed under Ultimate. Plans are billed monthly plus sales tax.',
  platforms: 'Web; Android app availability not stated on its Assistant docs',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: '$5, $10 or $25/month Kagi plans after a free trial' },
    { label: 'Models', echoflow: 'Any provider you hold a key for, plus OpenRouter', competitor: 'Kagi-curated list; premium models on Ultimate only' },
    { label: 'Your own API keys', echoflow: 'Core feature', competitor: 'Not stated in its Assistant docs' },
    { label: 'Account', echoflow: 'None; data stays on the device', competitor: 'Kagi account required' },
    { label: 'Thread storage', echoflow: 'On your phone until you delete it', competitor: 'Server-side; expires after 24 hours by default' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF, offline', competitor: 'Not offered' },
    { label: 'Research', echoflow: 'Deep Research with cited reports', competitor: 'Web access via Kagi Search, research mode on Ultimate' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Proprietary' },
  ],
  advantages: [
    {
      title: 'No membership just to chat',
      body: 'EchoFlow is free. You pay your chosen providers at their own prices, tracked by the on-device <a href="/spend-tracking">Spend ledger</a>. Kagi Assistant is included with a plan that starts at $5/month, and its strongest models require the $25 Ultimate tier.',
    },
    {
      title: 'Use any model you have a key for',
      body: 'Connect <a href="/providers">OpenAI, Anthropic, Gemini, xAI, Mistral</a> and more, or reach hundreds of models through <a href="/openrouter">OpenRouter</a>. Kagi decides which models appear on which plan.',
    },
    {
      title: 'Models that run on the phone',
      body: 'Download a model and chat offline with <a href="/local-models">on-device inference</a>, or point EchoFlow at your own server through <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Cited research in the background',
      body: '<a href="/deep-research">Deep Research</a> runs multi-step searches and returns a cited report while you do something else. Search is free through <a href="/free-web-search">EchoCrawl</a> or uses your own key.',
    },
    {
      title: 'Native Android and open source',
      body: 'EchoFlow is a native Android app with <a href="/voice-mode">voice calls</a>, <a href="/dictation">dictation</a> and <a href="/home-screen-widgets">widgets</a>. Every line is <a href="/open-source">MIT-licensed on GitHub</a>.',
    },
  ],
  theirStrengths: [
    'Kagi Search is an ad-free search engine with Lenses and personalised ranking that Assistant can use',
    'Assistant, search and other Kagi tools come under a single membership',
    'A stated policy that conversations are not used to train models and account details are not shared with model providers',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a free Android app with your own keys, on-device models and local storage rather than a search subscription.',
  chooseThem:
    'Choose <strong>Kagi Assistant</strong> if you already pay for Kagi Search and want chat tied closely to its ranking, Lenses and web results.',
  faqs: [
    {
      question: 'Is Kagi Assistant free?',
      answer: 'The free trial includes 100 Assistant interactions. After that it needs a paid Kagi plan ($5, $10 or $25 a month in December 2026). EchoFlow is free; you only pay the providers you use.',
    },
    {
      question: 'Does Kagi Assistant work on Android?',
      answer: 'Its Assistant documentation mentions mobile settings but does not describe a dedicated Android app. EchoFlow is a native Android app, Android 7.0 and up.',
    },
    {
      question: 'Can I use my own API key with Kagi Assistant?',
      answer: 'Its docs do not say that bring-your-own-key is supported. In EchoFlow, bringing your own key is the main way to connect models.',
    },
    {
      question: 'Is EchoFlow as private as Kagi?',
      answer: 'EchoFlow has no account, backend or telemetry, and stores chats and keys on your device. Prompts still go to whichever provider you choose, unless you use an on-device model.',
    },
  ],
  sources: [
    { label: 'Kagi pricing', url: 'https://kagi.com/pricing' },
    { label: 'Kagi Assistant docs', url: 'https://help.kagi.com/kagi/ai/assistant.html' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Web search', href: '/web-search' },
  ],
};

export default entry;
