import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'poe',
  name: 'Poe',
  maker: 'Quora, Inc.',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Poe Alternative for Android — Open-Source, BYOK, No Compute Points | EchoFlow',
    description:
      'EchoFlow vs Poe on Android: compute-point subscriptions vs direct BYOK pricing, privacy, on-device models and voice compared. Free, MIT-licensed Android app.',
    primaryKeyword: 'Poe alternative',
    secondaryKeywords: [
      'Poe alternative Android',
      'Poe vs EchoFlow',
      'Poe pricing',
      'multi-model AI app Android',
    ],
  },
  heading: 'Poe alternative for Android',
  lead: 'Poe bundles dozens of AI bots behind a Quora account and compute-point subscriptions. EchoFlow gives Android users the same multi-model freedom with your own API keys, local storage and no monthly fee.',
  overview: [
    '<strong>Poe</strong> (by Quora) is a hosted multi-model chat platform on web, iOS, Android, macOS and Windows. It offers frontier text, image, video and audio models alongside millions of user-created bots, all billed through a shared pool of <em>compute points</em>.',
    'An open-source <strong>Poe alternative</strong> makes sense on Android when you want to pay providers directly at per-token rates instead of buying expiring point bundles, keep your chat history off cloud servers, and run local models offline.',
  ],
  pricing:
    'Poe gives free users a daily point allowance that resets every 24 hours with no rollover. Paid subscriptions start at $4.99/month billed monthly, or with annual billing (17% saving): 10,000 points/day at $49.99/year ($4.17/month), 660,000 points/month at $199.99/year ($16.67/month), 1.65M points/month at $499.99/year ($41.67/month), 3.3M points/month at $999.99/year ($83.33/month) and 8.25M points/month at $2,499.99/year ($208.33/month). Add-on points cost $30 per 1M points. Prices from poe.com and help.poe.com, December 2026.',
  platforms: 'Web, iOS, Android, macOS and Windows',
  rows: [
    { label: 'Billing model', echoflow: 'Pay providers directly per token; tracked on-device in Spend', competitor: 'Compute-point subscriptions ($49.99–$2,499.99/year); unused points expire' },
    { label: 'API keys (BYOK)', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Mistral, Groq and more', competitor: 'No BYOK; all usage goes through Poe points' },
    { label: 'Open source', echoflow: 'Whole app, MIT-licensed on GitHub', competitor: 'Closed source' },
    { label: 'Chat storage & account', echoflow: 'Local on device; no EchoFlow account or backend', competitor: 'Stored in your Poe cloud account' },
    { label: 'On-device models', echoflow: 'Offline chat with LiteRT-LM, MediaPipe and GGUF models', competitor: 'Cloud bots only; requires internet' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Compare multiple bots in one chat thread' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Audio bots available; no system-wide Android dictation' },
    { label: 'Android features', echoflow: 'Native Material 3, home-screen widgets, Intelligent UI and scheduled tasks', competitor: 'Standard cross-platform mobile app' },
  ],
  advantages: [
    {
      title: 'Pay real token rates, never expiring compute points',
      body: 'With Poe, unused daily or monthly points do not roll over, and heavy reasoning models burn through allowances fast. EchoFlow connects straight to <a href="/openrouter">OpenRouter</a> or direct <a href="/providers">provider APIs</a> so you pay only for the tokens you use and monitor costs in <a href="/spend-tracking">Spend tracking</a>.',
    },
    {
      title: 'Private by default with no account required',
      body: 'EchoFlow has no cloud backend, no login and no telemetry. Your conversations, files and keys stay on your Android phone—read more on <a href="/privacy">EchoFlow privacy</a>.',
    },
    {
      title: 'Works offline with on-device models',
      body: 'Poe requires an internet connection for every message. EchoFlow downloads and runs <a href="/local-models">on-device models</a> (GGUF, LiteRT-LM, MediaPipe) right on your phone, or connects to your own Ollama server via <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Automated synthesis, research and browser tools',
      body: 'Instead of manually reading separate bot replies, <a href="/echo-fusion">Echo Fusion</a> lets a judge model synthesise 2 to 8 answers, while <a href="/deep-research">Deep Research</a>, <a href="/browser-flow">Browser Flow</a> and <a href="/scheduled-tasks">Scheduled Tasks</a> automate multi-step work.',
    },
    {
      title: 'Built natively for Android and fully open source',
      body: 'EchoFlow is <a href="/open-source">MIT-licensed</a> and built specifically for Android with <a href="/voice-mode">live voice calls</a>, <a href="/dictation">system-wide dictation</a>, <a href="/intelligent-ui">Intelligent UI</a> and <a href="/home-screen-widgets">home-screen widgets</a>.',
    },
  ],
  theirStrengths: [
    'One simple subscription with no API keys to set up or top up',
    'Cross-platform apps on web, iOS, Android, macOS and Windows with cloud chat sync',
    'Huge marketplace of custom bots plus video and audio generators like Runway, Pika and Luma in one place',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use Android and want multi-model access at direct provider prices, local-only privacy, offline models and an open-source app.',
  chooseThem:
    'Choose <strong>Poe</strong> if you want one hosted subscription across web, desktop and iOS, or rely on Poe’s community bot marketplace and hosted video/audio bots.',
  faqs: [
    {
      question: 'Is Poe free to use?',
      answer: 'Poe offers a free tier with a small daily point allowance, while paid plans start at $4.99/month (or $49.99/year) up to $2,499.99/year for higher point pools. EchoFlow is free to download and use; you only pay the AI providers you connect, or nothing for on-device models.',
    },
    {
      question: 'Can I access the same models as Poe in EchoFlow?',
      answer: 'Yes, for text, vision and many image/video models. Connecting an OpenRouter key (or direct OpenAI, Anthropic, Gemini, xAI and Mistral keys) gives you access to the same frontier models at provider rates.',
    },
    {
      question: 'Does Poe let you bring your own API keys?',
      answer: 'No. Poe operates strictly on its own compute-point system and subscriptions. EchoFlow is BYOK-first and never marks up API pricing.',
    },
    {
      question: 'Is EchoFlow available on iOS or web like Poe?',
      answer: 'No. EchoFlow is a native Android app (Android 7.0+). If you need web, desktop and iOS sync, Poe covers those platforms.',
    },
  ],
  sources: [
    { label: 'Poe subscription plans', url: 'https://poe.com/subscription_plans' },
    { label: 'Poe FAQs', url: 'https://help.poe.com/hc/en-us/articles/19944206309524-Poe-FAQs' },
    { label: 'Poe apps', url: 'https://poe.com/pages/get-poe' },
    { label: 'Poe on Google Play', url: 'https://play.google.com/store/apps/details?hl=en_US&id=com.poe.android' },
  ],
  related: [
    { label: 'OpenRouter on Android', href: '/openrouter' },
    { label: 'Models', href: '/models' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
  ],
};

export default entry;
