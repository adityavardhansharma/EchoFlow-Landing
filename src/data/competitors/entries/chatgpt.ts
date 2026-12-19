import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'chatgpt',
  name: 'ChatGPT (OpenAI)',
  maker: 'OpenAI',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'ChatGPT Alternative for Android — Free, Open-Source, Use OpenAI Models Your Way | EchoFlow',
    description:
      'EchoFlow vs ChatGPT on Android: Free, Go, Plus and Pro plans compared with a free app that uses your own OpenAI key plus Claude, Gemini, on-device models and Deep Research.',
    primaryKeyword: 'ChatGPT alternative for Android',
    secondaryKeywords: ['ChatGPT vs EchoFlow', 'ChatGPT pricing', 'ChatGPT Plus alternative', 'ChatGPT app alternative Android'],
  },
  heading: 'ChatGPT alternative for Android',
  lead: 'ChatGPT is the best-known AI assistant. EchoFlow lets you use OpenAI’s models with your own key, alongside Claude, Gemini and on-device models, in one free Android app.',
  overview: [
    '<strong>ChatGPT</strong> is OpenAI’s assistant. Its Android app (1B+ downloads on Google Play, rated 4.8) offers chat, image generation and editing, Advanced Voice Mode and photo uploads, and syncs history across devices. Plans run from a free tier through Go and Plus to Pro.',
    'A <strong>ChatGPT alternative for Android</strong> is worth it if you want more than one vendor’s models in one app, pay-as-you-go instead of a subscription, or keep chats on your own device. EchoFlow does that: you can use OpenAI models with your own API key, plus Anthropic, Google, xAI, Mistral and local models.',
  ],
  pricing:
    'ChatGPT lists Free ($0), Go at $8/month (more usage, may include ads), Plus at $20/month (advanced reasoning, deep research, projects, scheduled tasks, Codex access, voice with live video) and Pro from $100/month (three usage tiers, more usage, a Pro model, API credits). Business and Enterprise are per user, with Enterprise through sales. Prices from chatgpt.com/pricing, December 2026.',
  platforms: 'Web, Windows, macOS, iOS, Android',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, Go $8, Plus $20, Pro from $100 per month' },
    { label: 'Models', echoflow: 'OpenAI, Anthropic, Google, xAI, Mistral, OpenRouter and on-device', competitor: 'OpenAI models only' },
    { label: 'Account', echoflow: 'No account; chats stay on device', competitor: 'OpenAI account; history syncs across devices' },
    { label: 'Offline', echoflow: 'On-device models, no connection needed', competitor: 'Needs internet' },
    { label: 'Voice', echoflow: 'Live calls via ElevenLabs, Gemini Live or OpenAI Realtime; dictation into any app', competitor: 'Advanced Voice Mode in the app' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Deep research, limited on Free and Go' },
    { label: 'Projects and tasks', echoflow: 'Projects, Artifacts, Scheduled Tasks, Memory (beta)', competitor: 'Projects and scheduled tasks on Plus and above' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'Pay per use, not per month',
      body: 'ChatGPT’s paid tiers start at $8 and reach $100 or more. In EchoFlow you add an OpenAI key and pay only for the tokens you use. The on-device <a href="/spend-tracking">Spend ledger</a> shows what each key cost. A ChatGPT subscription and an OpenAI API key are billed separately.',
    },
    {
      title: 'Every major model in one app',
      body: 'Switch between GPT, Claude, Gemini, Grok, Mistral and more from one chat list with <a href="/providers">BYOK providers</a> or <a href="/openrouter">OpenRouter</a>. Ask several at once with <a href="/echo-fusion">Echo Fusion</a> and let a judge combine them.',
    },
    {
      title: 'Your chats stay on your phone',
      body: 'EchoFlow has no account, backend or telemetry. Chats, settings and keys are stored on the device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Offline AI',
      body: 'Download models and chat with no connection using <a href="/local-models">on-device models</a>, or connect a model on your own server through <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Android-native tools',
      body: '<a href="/dictation">Dictate into any app</a>, pin <a href="/home-screen-widgets">home-screen widgets</a>, schedule <a href="/scheduled-tasks">recurring prompts</a> and get <a href="/intelligent-ui">interactive widgets</a> in answers. Voice calls use <a href="/voice-mode">OpenAI Realtime</a> with your own key if you like.',
    },
    {
      title: 'Fully open source',
      body: 'Every line of EchoFlow is MIT-licensed on GitHub, with no paid edition. See <a href="/open-source">open source</a>.',
    },
  ],
  theirStrengths: [
    'Polished app with synced history across phone, web and desktop',
    'Built-in image generation, Advanced Voice Mode and Codex on paid plans, with no keys to manage',
    'A free tier that needs no setup',
    'Business and Enterprise plans, which EchoFlow does not offer',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want OpenAI, Claude and Gemini in one Android app, pay-per-use pricing and chats that stay on your device.',
  chooseThem:
    'Choose <strong>ChatGPT</strong> if you want an all-in-one OpenAI subscription synced across phone, web and desktop.',
  faqs: [
    {
      question: 'Is ChatGPT free?',
      answer: 'Yes, ChatGPT has a free tier with limited usage. Go costs $8/month, Plus $20/month and Pro starts at $100/month. EchoFlow is free; you only pay the AI providers you connect.',
    },
    {
      question: 'Does ChatGPT work on Android?',
      answer: 'Yes, there is an official ChatGPT app on Google Play. EchoFlow is a different, native Android app that can use OpenAI models with your own key.',
    },
    {
      question: 'Can I use my ChatGPT Plus subscription in EchoFlow?',
      answer: 'No. A ChatGPT subscription does not include API access. In EchoFlow you use an OpenAI API key, billed per token on your OpenAI account.',
    },
    {
      question: 'Is EchoFlow cheaper than ChatGPT Plus?',
      answer: 'It depends on how much you chat. Light users often spend less at API prices, while heavy users may prefer a flat monthly plan. The Spend ledger shows your actual cost.',
    },
  ],
  sources: [
    { label: 'ChatGPT pricing', url: 'https://chatgpt.com/pricing' },
    { label: 'ChatGPT on Google Play', url: 'https://play.google.com/store/apps/details?id=com.openai.chatgpt' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Claude alternative', href: '/alternatives/claude' },
    { label: 'Gemini alternative', href: '/alternatives/gemini' },
  ],
};

export default entry;
