import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'chatbox',
  name: 'Chatbox AI',
  maker: 'Chatbox AI',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Chatbox AI Alternative for Android — Native, Open-Source, No Subscription | EchoFlow',
    description:
      'EchoFlow vs Chatbox AI on Android: pricing, BYOK, on-device models, voice, Deep Research and privacy compared. Why Android users pick a native, MIT-licensed app with no compute-point plans.',
    primaryKeyword: 'Chatbox AI alternative',
    secondaryKeywords: ['Chatbox alternative Android', 'Chatbox vs EchoFlow', 'Chatbox AI pricing', 'BYOK AI app Android'],
  },
  heading: 'Chatbox AI alternative for Android',
  lead: 'Chatbox is a capable cross-platform AI client. EchoFlow is built only for Android and does more on the phone itself, with no plans or compute points.',
  overview: [
    '<strong>Chatbox AI</strong> is a popular AI client for desktop, web, iOS and Android. You can bring your own keys for OpenAI, Claude, Gemini and Ollama, or buy a Chatbox plan that bills in <em>compute points</em>. The open-source Community Edition on GitHub is GPLv3.',
    'If you mainly chat on an Android phone, a <strong>Chatbox AI alternative</strong> makes sense when you want an app designed around Android, models that run on the phone itself, and tools such as voice calls, Deep Research and system-wide dictation, without a subscription layer.',
  ],
  pricing:
    'Chatbox has a free tier (10,000 compute points a day) and paid plans: Lite at $3.99/month, Pro at $19.99/month and Pro+ at $39.99/month, cheaper when billed yearly. Advanced models need Pro or above. You can also use your own API keys. Prices from chatboxai.app, December 2026.',
  platforms: 'Windows, macOS, Linux, web, iOS and Android',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free tier, or $3.99–$39.99/month plans; BYOK also possible' },
    { label: 'Billing model', echoflow: 'Your provider’s per-token prices, tracked on-device in Spend', competitor: 'Compute points and image quotas per plan' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Community Edition, GPLv3' },
    { label: 'Built for', echoflow: 'Android only, native Kotlin and Jetpack Compose', competitor: 'Cross-platform, desktop first' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on the phone', competitor: 'Local models via Ollama on another machine' },
    { label: 'Voice', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Not a core feature' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Web search counted against compute points' },
    { label: 'Interactive answers', echoflow: 'Intelligent UI widgets, pinnable to the home screen', competitor: 'Markdown, code and charts' },
  ],
  advantages: [
    {
      title: 'No plans, no compute points',
      body: 'EchoFlow never sits between you and the model provider. You pay OpenRouter, OpenAI, Anthropic or whoever you choose at their own prices, and the on-device <a href="/spend-tracking">Spend ledger</a> shows what each key has cost. There is nothing to upgrade to.',
    },
    {
      title: 'AI that runs on the phone',
      body: 'EchoFlow downloads and runs models directly on Android with LiteRT-LM, MediaPipe and llama.cpp, so you can chat offline on a plane. Chatbox’s local option relies on an Ollama server on another computer. EchoFlow supports that too, through <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Made for Android, not ported to it',
      body: 'EchoFlow is a native Material 3 app with Android features a cross-platform client doesn’t have: <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">dictation into any app</a> and <a href="/scheduled-tasks">scheduled tasks</a> that notify you.',
    },
    {
      title: 'More tools in one app',
      body: '<a href="/voice-mode">Voice calls</a>, <a href="/deep-research">Deep Research</a>, <a href="/intelligent-ui">Intelligent UI</a>, <a href="/echo-fusion">Echo Fusion</a> and <a href="/video-generation">video generation</a> are all built in and work with your own keys.',
    },
    {
      title: 'Fully open source',
      body: 'All of EchoFlow is MIT-licensed on GitHub, with no separate paid edition. You can read, build and change exactly what runs on your phone.',
    },
  ],
  theirStrengths: [
    'Desktop and web apps, so the same client works on your laptop',
    'A hosted plan if you would rather not manage API keys at all',
    'An iOS app, which EchoFlow does not have',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if your AI happens on an Android phone and you want on-device models, voice, research and automation with your own keys, at provider prices.',
  chooseThem:
    'Choose <strong>Chatbox</strong> if you need one client across desktop, web and iPhone, or prefer a managed plan to API keys.',
  faqs: [
    {
      question: 'Is EchoFlow free like Chatbox Community Edition?',
      answer: 'Yes. EchoFlow is free and MIT-licensed, with no paid edition. You only pay the AI providers you connect, or nothing if you use on-device models.',
    },
    {
      question: 'Can I use the same API keys I use in Chatbox?',
      answer: 'Yes. OpenAI, Anthropic, Gemini and OpenRouter keys work in EchoFlow, along with xAI, Groq, Mistral, Cerebras, Together and others, plus Ollama on your network.',
    },
    {
      question: 'Does EchoFlow work offline?',
      answer: 'Yes, with on-device models. After downloading a supported model, EchoFlow can chat with no internet connection or API key.',
    },
    {
      question: 'Is there an EchoFlow desktop app?',
      answer: 'No. EchoFlow is Android-only. If you need desktop and iOS too, Chatbox covers more platforms.',
    },
  ],
  sources: [
    { label: 'Chatbox pricing', url: 'https://chatboxai.app/en/pricing' },
    { label: 'Chatbox on GitHub', url: 'https://github.com/chatboxai/chatbox' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Best OpenRouter clients', href: '/alternatives/openrouter-clients' },
  ],
};

export default entry;
