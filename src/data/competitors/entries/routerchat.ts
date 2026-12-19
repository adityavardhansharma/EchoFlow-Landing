import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'routerchat',
  name: 'RouterChat',
  maker: 'Aleksei Kolchanov',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'RouterChat Alternative for Android — OpenRouter Client and More | EchoFlow',
    description:
      'RouterChat is an OpenRouter client for iPhone, iPad and Mac. See how EchoFlow compares as a free Android app with OpenRouter, other providers, on-device models and voice.',
    primaryKeyword: 'RouterChat alternative Android',
    secondaryKeywords: ['RouterChat for OpenRouter alternative', 'RouterChat vs EchoFlow', 'RouterChat pricing', 'OpenRouter client Android'],
  },
  heading: 'RouterChat alternative for Android',
  lead: 'RouterChat is a polished OpenRouter client, but only for Apple devices. EchoFlow brings OpenRouter and many other providers to Android.',
  overview: [
    '<strong>RouterChat for OpenRouter</strong> is a native, unofficial OpenRouter client for iPhone, iPad, Mac, Apple Watch and CarPlay. You sign in with OpenRouter or use an API key, then chat, compare responses with Fusion, generate images and video, and use voice. Chats can sync through iCloud.',
    'Because it targets Apple platforms, it does not help on an Android phone. A <strong>RouterChat alternative for Android</strong> should be a native app with OpenRouter at its centre, and EchoFlow adds other providers and on-device models.',
  ],
  pricing:
    'RouterChat is a free download with core chat, Fusion, image and video included. An optional one-time RouterChat.Pro upgrade adds hands-free and CarPlay conversations, regional endpoints, system-message editing and per-model parameters; its site shows the local price in the App Store, and third-party trackers list $12.99 in the US. OpenRouter usage is billed separately. Checked on router-chat.com, December 2026.',
  platforms: 'iPhone, iPad, Mac, Apple Watch and CarPlay (no Android app)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free app; optional one-time Pro' },
    { label: 'Android', echoflow: 'Native Android app, Android 7.0+', competitor: 'Apple platforms only' },
    { label: 'Providers', echoflow: 'OpenRouter plus OpenAI, Anthropic, Gemini, xAI, Groq and more', competitor: 'OpenRouter only' },
    { label: 'Multi-model', echoflow: 'Echo Fusion with a judge, Echo Adviser, Echo Agents', competitor: 'Fusion presets for comparing responses' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF on the phone', competitor: 'Not offered; cloud via OpenRouter' },
    { label: 'Image and video', echoflow: 'Imagine: image and video via OpenRouter', competitor: 'Image and video via compatible OpenRouter models' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime), dictation', competitor: 'Speech input and playback; hands-free and CarPlay in Pro' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed-source App Store app' },
  ],
  advantages: [
    {
      title: 'It runs on Android',
      body: 'RouterChat is built for Apple devices. EchoFlow is a native Android app with <a href="/openrouter">full OpenRouter support</a>, so you can use the same OpenRouter key and models on your phone.',
    },
    {
      title: 'OpenRouter and everyone else',
      body: 'Add OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and more with their own keys, or any OpenAI-compatible endpoint. See <a href="/providers">providers and BYOK</a>.',
    },
    {
      title: 'Models that run on the phone',
      body: 'EchoFlow runs on-device models offline with LiteRT-LM, MediaPipe and GGUF. See <a href="/local-models">local models</a>.',
    },
    {
      title: 'Agents and research built in',
      body: '<a href="/echo-agents">Echo Agents</a>, <a href="/echo-fusion">Echo Fusion</a> and background <a href="/deep-research">Deep Research</a> go beyond chat and comparison, with <a href="/spend-tracking">spend tracking</a> per key.',
    },
    {
      title: 'Free and open, with no Pro tier',
      body: 'All EchoFlow features are free and <a href="/open-source">MIT-licensed</a>. There is no upgrade to unlock voice or settings.',
    },
  ],
  theirStrengths: [
    'Native iPhone, iPad, Mac, Apple Watch and CarPlay support',
    'Optional iCloud sync across Apple devices',
    'A focused OpenRouter-only design with PDF review and Obsidian-friendly exports',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use Android and want OpenRouter plus other providers and on-device models in a free app.',
  chooseThem:
    'Choose <strong>RouterChat</strong> if you live in the Apple ecosystem and want an OpenRouter client on iPhone, Mac and Apple Watch.',
  faqs: [
    {
      question: 'Is RouterChat free?',
      answer: 'The app is free to download, with an optional one-time RouterChat.Pro purchase. OpenRouter usage is billed separately. EchoFlow is free with no paid tier.',
    },
    {
      question: 'Does RouterChat work on Android?',
      answer: 'Its site lists iPhone, iPad, Mac, Apple Watch and CarPlay. It does not offer an Android app as far as its site shows. EchoFlow is built for Android.',
    },
    {
      question: 'Can I use my OpenRouter key in EchoFlow?',
      answer: 'Yes. EchoFlow supports OpenRouter, including its search and the Echo Fusion, Echo Adviser and Echo Agents tools that need an OpenRouter key.',
    },
    {
      question: 'Does EchoFlow sync chats between devices?',
      answer: 'No. EchoFlow keeps chats on the device and has no cloud sync. RouterChat offers optional iCloud sync across Apple devices.',
    },
  ],
  sources: [
    { label: 'RouterChat', url: 'https://router-chat.com/' },
    { label: 'RouterChat.Pro', url: 'https://router-chat.com/pro/' },
    { label: 'RouterChat on the App Store', url: 'https://apps.apple.com/us/app/routerchat-for-openrouter/id6776368852' },
  ],
  related: [
    { label: 'OpenRouter on Android', href: '/openrouter' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Best OpenRouter clients', href: '/alternatives/openrouter-clients' },
  ],
};

export default entry;
