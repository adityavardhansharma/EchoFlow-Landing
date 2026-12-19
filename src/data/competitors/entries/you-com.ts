import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'you-com',
  name: 'You.com',
  maker: 'You.com (SuSea, Inc.)',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'You.com Alternative for Android — Deep Research With Your Own Keys | EchoFlow',
    description:
      'EchoFlow vs You.com: pricing, multi-model chat, Deep Research, privacy and Android support compared. A free, open-source Android app that uses your own API keys.',
    primaryKeyword: 'You.com alternative',
    secondaryKeywords: ['You.com alternative Android', 'You.com vs EchoFlow', 'You.com pricing', 'YouPro alternative'],
  },
  heading: 'You.com alternative for Android',
  lead: 'You.com is a subscription AI workspace with a research agent and many models. EchoFlow gives you multi-model chat and cited Deep Research on Android, free, with your own keys.',
  overview: [
    '<strong>You.com</strong> started as an AI search engine and now sells a multi-model assistant for work. Its listing describes models from OpenAI, Anthropic, Google and DeepSeek, an <em>Auto</em> mode that picks a model, file uploads, and ARI, a deep research agent that produces cited reports. It also runs a web search API for developers.',
    'A <strong>You.com alternative</strong> makes sense if you would rather not pay a monthly subscription, want to choose providers and keys yourself, or want chats and keys to stay on your phone instead of passing through a vendor account.',
  ],
  pricing:
    'You.com’s official pricing page shows developer API rates only: a free Web Search API tier (up to 100 queries a day) and pay-as-you-go from $5 per 1,000 calls. Consumer plans are sold in its apps and on its upgrade flow; the Apple App Store listed YouPro at $19.99/month or $179.99/year in December 2026. Check the in-app paywall for current prices in your region.',
  platforms: 'Web, iOS (Android app availability not confirmed on its official pages)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Paid subscription for chat (about $19.99/month on the App Store)' },
    { label: 'Account', echoflow: 'None; keys and chats stay on the device', competitor: 'You.com account required' },
    { label: 'Models', echoflow: 'Your own keys: OpenRouter, OpenAI, Anthropic, Gemini, xAI, Mistral and more', competitor: 'Curated list of hosted models, Auto mode' },
    { label: 'Deep research', echoflow: 'Background, cited reports with free or BYOK search', competitor: 'ARI research agent, included in plan limits' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF models, offline', competitor: 'Not offered; answers are generated online' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Proprietary' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion: 2–8 models and a judge', competitor: 'Switch models inside a thread' },
    { label: 'Voice', echoflow: 'Live calls and system-wide dictation', competitor: 'Not a core feature' },
  ],
  advantages: [
    {
      title: 'No subscription between you and the model',
      body: 'EchoFlow is free. You pay the provider you choose at its own per-token price, and the on-device <a href="/spend-tracking">Spend ledger</a> shows what each key cost. With You.com, chat sits behind a paid plan.',
    },
    {
      title: 'Cited research with the sources you pick',
      body: '<a href="/deep-research">Deep Research</a> runs in the background on your phone and returns a cited report. Use the free <a href="/free-web-search">EchoCrawl search</a> or bring your own Exa, Parallel or Firecrawl key.',
    },
    {
      title: 'Combine models instead of choosing one',
      body: '<a href="/echo-fusion">Echo Fusion</a> asks two to eight models the same question and has a judge combine the answers. <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when you need it. Both need an OpenRouter key.',
    },
    {
      title: 'Private by design',
      body: 'No EchoFlow account, backend or telemetry. Chats, settings and API keys are stored on your device. See <a href="/privacy">privacy</a>. You.com’s privacy policy says prompts are routed to model providers through its service.',
    },
    {
      title: 'Offline models and a native Android app',
      body: 'Download a model and chat with no connection using <a href="/local-models">on-device models</a>. EchoFlow is native Android with <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/voice-mode">voice calls</a> and <a href="/open-source">open-source code</a> you can read.',
    },
  ],
  theirStrengths: [
    'A managed, ready-to-use research agent with no API keys to set up',
    'Web and iOS apps, plus team and enterprise plans with zero data retention options',
    'A developer search and research API that EchoFlow does not offer',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use Android, want research and multi-model chat without a monthly plan, and prefer your own keys and on-device storage.',
  chooseThem:
    'Choose <strong>You.com</strong> if you want a managed workspace for a team, one bill instead of provider keys, or access from the web and iPhone.',
  faqs: [
    {
      question: 'Is You.com free?',
      answer: 'Its developer Web Search API has a free tier, but chat in the consumer app needs a paid plan, as listed in the App Store in December 2026. EchoFlow is free; you only pay the providers you connect.',
    },
    {
      question: 'Does You.com have an Android app?',
      answer: 'Its official pages we checked mention web and an iOS App Store listing, but we could not confirm an Android app. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I get You.com-style deep research in EchoFlow?',
      answer: 'Yes. Deep Research runs multi-step searches in the background and returns a cited report, using free EchoCrawl or your own search key.',
    },
    {
      question: 'Can I use OpenAI, Anthropic or Google models in EchoFlow?',
      answer: 'Yes. Add your own OpenAI, Anthropic or Gemini key, or use OpenRouter for many models with one key.',
    },
  ],
  sources: [
    { label: 'You.com pricing', url: 'https://you.com/plans' },
    { label: 'You.com on the App Store', url: 'https://apps.apple.com/us/app/you-com-enterprise-grade-ai/id1600782099' },
  ],
  related: [
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
  ],
};

export default entry;
