import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'claude',
  name: 'Claude (Anthropic)',
  maker: 'Anthropic',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Claude Alternative for Android — Use Claude With Your Own Key, No Subscription | EchoFlow',
    description:
      'EchoFlow vs the Claude app on Android: Free, Pro and Max plans compared with a free, open-source app that uses your Anthropic key plus GPT, Gemini and on-device models.',
    primaryKeyword: 'Claude alternative for Android',
    secondaryKeywords: ['Claude vs EchoFlow', 'Claude pricing', 'Claude Pro alternative', 'Claude app alternative Android'],
  },
  heading: 'Claude alternative for Android',
  lead: 'Claude is Anthropic’s assistant. EchoFlow lets you use Claude models with your own Anthropic key, next to GPT, Gemini and on-device models, in one free Android app.',
  overview: [
    '<strong>Claude</strong> is Anthropic’s AI assistant, available on web, desktop and mobile. Its Android app (100M+ downloads on Google Play, about 4.7 stars) supports voice conversations, image and document analysis, web research with citations, connections to tools like Google Drive and Gmail, and recurring tasks. Actions on connected tools need your approval.',
    'A <strong>Claude alternative for Android</strong> helps if you hit usage limits, want to compare Claude with other models, or prefer paying by usage. EchoFlow connects to Anthropic with your own key, plus OpenAI, Google, xAI and more, and can run models on the phone.',
  ],
  pricing:
    'Claude lists Free ($0, limited usage), Pro at $20/month ($17/month billed annually; Claude Code, projects, more models, task scheduling) and Max at $100/month (5× Pro usage, $100 monthly API credits, priority access). Team is $25 per Standard seat or $125 per Premium seat monthly ($20 and $100 billed annually). Prices from claude.com/pricing, excluding tax, December 2026.',
  platforms: 'Web, Windows, macOS, iOS, Android',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, Pro $20/mo, Max $100/mo, Team from $25/seat' },
    { label: 'Models', echoflow: 'Anthropic, OpenAI, Google, xAI, Mistral, OpenRouter and on-device', competitor: 'Claude models only' },
    { label: 'Usage limits', echoflow: 'Set by your provider; no plan cap', competitor: 'Usage limits by plan, reset on a schedule' },
    { label: 'Account', echoflow: 'No account; chats on device', competitor: 'Anthropic account' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Needs internet' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Web search with citations' },
    { label: 'Projects and tasks', echoflow: 'Projects, Artifacts, Scheduled Tasks', competitor: 'Projects and task scheduling on Pro and above' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'Claude without a plan cap',
      body: 'Plans cap how much Claude you can use in a period. With an Anthropic API key in EchoFlow you pay per token at Anthropic’s rates, and the on-device <a href="/spend-tracking">Spend ledger</a> shows what it cost. Limits come from your API account, not a subscription tier. A Claude subscription and an API key are billed separately.',
    },
    {
      title: 'Claude next to every other model',
      body: 'Compare Claude with GPT, Gemini and Grok in one app through <a href="/providers">BYOK providers</a> or <a href="/openrouter">OpenRouter</a>. <a href="/echo-fusion">Echo Fusion</a> asks 2–8 models and has a judge combine the answers, and <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when needed.',
    },
    {
      title: 'Private by design',
      body: 'EchoFlow has no account, backend or telemetry. Chats, settings and keys stay on the phone. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Works offline',
      body: 'Run models on Android with LiteRT-LM, MediaPipe and llama.cpp using <a href="/local-models">local models</a>, so you can chat with no connection.',
    },
    {
      title: 'Android-native extras',
      body: '<a href="/dictation">System-wide dictation</a>, <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/scheduled-tasks">scheduled tasks</a>, <a href="/imagine">image and video generation</a> and <a href="/voice-mode">live voice calls</a> are built in.',
    },
  ],
  theirStrengths: [
    'First-party access to Claude with no API keys to manage',
    'Connectors to Google Drive, Gmail and other tools, plus Claude Code on paid plans',
    'Desktop, web and iOS apps, and Team plans',
    'Synced history across devices',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want Claude and other models in one Android app, billed per use, with chats stored only on your device.',
  chooseThem:
    'Choose <strong>Claude</strong> if you want Anthropic’s own app, connectors and Claude Code under one subscription across devices.',
  faqs: [
    {
      question: 'Is Claude free?',
      answer: 'Yes, Claude has a free plan with limited usage. Pro is $20/month and Max is $100/month. EchoFlow is free, and you pay Anthropic only for the API tokens you use.',
    },
    {
      question: 'Does Claude work on Android?',
      answer: 'Yes, there is an official Claude app on Google Play. EchoFlow is a separate Android app that can use Claude models through your own Anthropic key or OpenRouter.',
    },
    {
      question: 'Can I use my Claude Pro subscription in EchoFlow?',
      answer: 'No. Claude Pro does not include API access. Create an Anthropic API key and add it in EchoFlow; usage is billed per token.',
    },
    {
      question: 'Does EchoFlow have Claude’s connectors?',
      answer: 'No. EchoFlow does not match Claude’s connector library. It offers search, Browser Flow and Data Agent for web tasks instead.',
    },
  ],
  sources: [
    { label: 'Claude pricing', url: 'https://claude.com/pricing' },
    { label: 'Claude on Google Play', url: 'https://play.google.com/store/apps/details?id=com.anthropic.claude' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'ChatGPT alternative', href: '/alternatives/chatgpt' },
    { label: 'Gemini alternative', href: '/alternatives/gemini' },
  ],
};

export default entry;
