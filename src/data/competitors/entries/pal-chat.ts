import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'pal-chat',
  name: 'Pal Chat',
  maker: 'Pulkit Agarwal',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Pal Chat Alternative for Android — Free BYOK AI Chat, Open Source | EchoFlow',
    description:
      'Pal Chat is an iPhone and iPad BYOK chat app. Compare it with EchoFlow, a free native Android app with OpenRouter, on-device models, voice, Deep Research and no subscription.',
    primaryKeyword: 'Pal Chat alternative Android',
    secondaryKeywords: ['Pal Chat Android', 'Pal Chat vs EchoFlow', 'Pal Chat pricing', 'Pal Chat AI alternative'],
  },
  heading: 'Pal Chat alternative for Android',
  lead: 'Pal Chat is a well-liked BYOK client for iPhone. EchoFlow offers the same bring-your-own-key approach on Android, free and open source.',
  overview: [
    '<strong>Pal Chat</strong> is an AI chat client for iPhone and iPad. Its App Store page says it supports models from OpenAI, Anthropic, Google, xAI, Groq, Perplexity, OpenRouter, DeepSeek, Mistral and others, plus custom endpoints and offline local models. It stores history on the device, shows token length and cost, and supports Siri Shortcuts and image generation.',
    'It does not appear on Android. A <strong>Pal Chat alternative for Android</strong> needs a native app with the same bring-your-own-key idea, which is what EchoFlow does.',
  ],
  pricing:
    'Pal Chat is free to download with in-app purchases. App Store listings show Pal Chat Pro at $6.99/month or $68.99/year (7-day trial) and a $99.99 lifetime option in the US; confirm in the App Store. You pay AI providers separately. Checked December 2026.',
  platforms: 'iPhone and iPad (no Android app listed)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free download; Pro $6.99/month, $68.99/year or $99.99 lifetime' },
    { label: 'Android', echoflow: 'Native Android app, Android 7.0+', competitor: 'iPhone and iPad only' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
    { label: 'BYOK providers', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and more', competitor: 'OpenAI, Anthropic, Gemini, xAI, Groq, OpenRouter and more' },
    { label: 'Offline models', echoflow: 'LiteRT-LM, MediaPipe and GGUF on the phone', competitor: 'Offline local models listed' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime) and dictation', competitor: 'Advanced Voice Mode listed' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Not described in its App Store listing' },
    { label: 'Cost visibility', echoflow: 'On-device spend ledger per key', competitor: 'Token length and cost of the conversation' },
  ],
  advantages: [
    {
      title: 'It is on Android',
      body: 'Pal Chat is for Apple devices. EchoFlow is a native Android app, so your keys and chats live on the phone you have.',
    },
    {
      title: 'Free, without a Pro subscription',
      body: 'EchoFlow has no Pro tier, trial or lifetime fee. You pay providers at their prices and follow the totals in <a href="/spend-tracking">Spend tracking</a>.',
    },
    {
      title: 'Open source you can check',
      body: 'EchoFlow is <a href="/open-source">MIT-licensed on GitHub</a>. Pal Chat is closed source, so storage of keys cannot be audited by users.',
    },
    {
      title: 'Research, agents and tools',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/echo-fusion">Echo Fusion</a>, <a href="/echo-agents">Echo Agents</a>, <a href="/projects">Projects</a> and <a href="/artifacts">Artifacts</a> are included.',
    },
    {
      title: 'Android features',
      body: '<a href="/home-screen-widgets">Home-screen widgets</a>, <a href="/dictation">dictation into any app</a> and <a href="/scheduled-tasks">scheduled tasks</a> with notifications.',
    },
  ],
  theirStrengths: [
    'Siri Shortcuts and tight iPhone integration',
    'Established app with a long update history on the App Store',
    'Simple, lightweight interface',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use Android and want a free, open-source BYOK app with on-device models and research tools.',
  chooseThem:
    'Choose <strong>Pal Chat</strong> if you use an iPhone or iPad and want a lightweight BYOK client with Siri Shortcuts.',
  faqs: [
    {
      question: 'Is Pal Chat free?',
      answer: 'It is free to download, with a Pro subscription or lifetime purchase on top, per its App Store listings. EchoFlow is free with no paid tier.',
    },
    {
      question: 'Does Pal Chat work on Android?',
      answer: 'Its App Store page lists iPhone and iPad, and no Android app is offered as far as we could find. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I use my OpenAI or Anthropic key in EchoFlow?',
      answer: 'Yes. OpenAI, Anthropic, Gemini, OpenRouter, xAI, Groq, Mistral and others work, plus custom OpenAI-compatible endpoints.',
    },
    {
      question: 'Does EchoFlow work offline?',
      answer: 'Yes, with a downloaded on-device model. See the <a href="/local-models">local models</a> page.',
    },
  ],
  sources: [
    { label: 'Pal Chat on the App Store', url: 'https://apps.apple.com/us/app/pal-chat-ai-chat-client/id6447545085' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Spend tracking', href: '/spend-tracking' },
  ],
};

export default entry;
