import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'gemini',
  name: 'Gemini (Google)',
  maker: 'Google',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Gemini Alternative App for Android — Use Gemini With Your Own Key, Plus Every Model | EchoFlow',
    description:
      'EchoFlow vs the Gemini app: Google AI Plus, Pro and Ultra pricing compared with a free Android app that uses your Gemini API key plus Claude, GPT and on-device models.',
    primaryKeyword: 'Gemini alternative app',
    secondaryKeywords: ['Gemini vs EchoFlow', 'Gemini pricing', 'Google AI Pro alternative', 'Gemini alternative Android'],
  },
  heading: 'Gemini alternative app for Android',
  lead: 'Gemini is Google’s assistant, bundled with Google AI plans. EchoFlow uses Gemini through your own key and adds Claude, GPT and on-device models in one free app.',
  overview: [
    '<strong>Gemini</strong> is Google’s AI assistant. The free Gemini app includes auto model selection, image generation and editing, Deep Research, Gemini Live and Canvas. Paid Google AI plans add higher limits, Gemini in Gmail, Docs and other Google apps, and bundled cloud storage.',
    'A <strong>Gemini alternative app</strong> is useful if you want Gemini next to other vendors’ models, pay-as-you-go, or keep chats off Google’s account system. EchoFlow connects to Google Gemini with your own API key, including <a href="/voice-mode">Gemini Live</a> for voice calls, and to many other providers.',
  ],
  pricing:
    'Google lists Free ($0), Google AI Plus at $4.99/month (400 GB storage), Google AI Pro at $19.99/month (5 TB storage, Gemini in Docs, Sheets and Drive, YouTube Premium Lite where available) and Google AI Ultra from $99.99/month (5× Pro usage) or $199.99/month (20× Pro usage). Availability and limits vary by country. Prices from gemini.google and one.google.com, December 2026.',
  platforms: 'Web, Android, iOS, Chrome, Google apps',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, AI Plus $4.99, AI Pro $19.99, AI Ultra from $99.99 per month' },
    { label: 'Models', echoflow: 'Gemini, GPT, Claude, Grok, Mistral and on-device', competitor: 'Google’s Gemini models' },
    { label: 'Account', echoflow: 'No account; chats on device', competitor: 'Google Account' },
    { label: 'Voice', echoflow: 'Live calls via Gemini Live, ElevenLabs or OpenAI Realtime; dictation into any app', competitor: 'Gemini Live' },
    { label: 'Research', echoflow: 'Deep Research with your chosen model, free EchoCrawl search', competitor: 'Deep Research, expanded on paid plans' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Needs internet' },
    { label: 'Google app integration', echoflow: 'Not offered', competitor: 'Gemini in Gmail, Docs, Sheets, Drive' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'Gemini plus every other model',
      body: 'Use a Google Gemini API key for Gemini and add OpenAI, Anthropic, xAI, Mistral or <a href="/openrouter">OpenRouter</a>, then <a href="/echo-fusion">combine several models</a> in one answer. The Gemini app only offers Google’s models. See <a href="/providers">providers</a>.',
    },
    {
      title: 'Pay for what you use',
      body: 'Google AI plans start at $4.99 and reach $199.99 a month, bundled with storage you may not need. In EchoFlow you pay Google only for the tokens you use, tracked in the on-device <a href="/spend-tracking">Spend ledger</a>. A Google AI plan and a Gemini API key are separate.',
    },
    {
      title: 'No Google account required',
      body: 'EchoFlow has no account, backend or telemetry; chats, settings and keys stay on the phone. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Models on the phone',
      body: 'Run models offline with LiteRT-LM, MediaPipe and llama.cpp from <a href="/local-models">local models</a> or <a href="/hugging-face-models">Hugging Face</a>.',
    },
    {
      title: 'Deep research on your terms',
      body: '<a href="/deep-research">Deep Research</a> runs in the background with the model and search provider you choose, from free <a href="/free-web-search">EchoCrawl</a> to Exa or Firecrawl, and produces cited reports.',
    },
    {
      title: 'Open source',
      body: 'EchoFlow is MIT-licensed on GitHub, with no paid edition. See <a href="/open-source">open source</a>.',
    },
  ],
  theirStrengths: [
    'Deep integration with Gmail, Docs, Drive and other Google apps',
    'Bundled cloud storage and YouTube Premium Lite with Google AI Pro',
    'Access to Google’s newest models and features first, with no API keys',
    'A free tier with Deep Research and Gemini Live',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want Gemini alongside other models in one Android app, pay per use, and keep chats on your device.',
  chooseThem:
    'Choose <strong>Gemini</strong> if you live in Google Workspace and want Gemini built into Gmail and Docs, with storage in the same plan.',
  faqs: [
    {
      question: 'Is Gemini free?',
      answer: 'Yes, the Gemini app has a free plan. Google AI Plus is $4.99/month, Pro $19.99/month and Ultra from $99.99/month. EchoFlow is free, and you pay Google only for API usage.',
    },
    {
      question: 'Can I use my Gemini API key in EchoFlow?',
      answer: 'Yes. Add a Google Gemini key under providers. It also powers Gemini Live voice calls in EchoFlow.',
    },
    {
      question: 'Does EchoFlow work with Gmail and Google Docs?',
      answer: 'No. EchoFlow does not integrate with Gmail, Docs or Drive. Gemini is the better choice for that.',
    },
    {
      question: 'Does a Google AI Pro subscription work in EchoFlow?',
      answer: 'No. Google AI plans do not include API keys. Create a Gemini API key separately and add it in EchoFlow.',
    },
  ],
  sources: [
    { label: 'Gemini subscriptions', url: 'https://gemini.google/subscriptions/' },
    { label: 'Google AI plans', url: 'https://one.google.com/about/google-ai-plans/' },
    { label: 'About Gemini', url: 'https://gemini.google/about/' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'ChatGPT alternative', href: '/alternatives/chatgpt' },
    { label: 'Claude alternative', href: '/alternatives/claude' },
  ],
};

export default entry;
