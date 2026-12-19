import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'typingmind',
  name: 'TypingMind',
  maker: 'TypingMind',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'TypingMind Alternative for Android — Free, Native, Open-Source BYOK | EchoFlow',
    description:
      'EchoFlow vs TypingMind on Android: one-time licence fees, PWA vs native Android, on-device models, voice and privacy compared. Free, MIT-licensed BYOK chat.',
    primaryKeyword: 'TypingMind alternative',
    secondaryKeywords: [
      'TypingMind alternative Android',
      'TypingMind vs EchoFlow',
      'TypingMind pricing',
      'free BYOK AI app Android',
    ],
  },
  heading: 'TypingMind alternative for Android',
  lead: 'TypingMind is a polished web-based BYOK frontend with one-time licences up to $198. EchoFlow gives Android users a free, native, MIT-licensed app with on-device models and voice built in.',
  overview: [
    '<strong>TypingMind</strong> is a browser-based BYOK chat interface for OpenAI, Anthropic, Google, OpenRouter and 20+ other providers. It runs as a static web app that can be installed as a Progressive Web App (PWA) on desktop, iOS and Android, with optional cloud sync and one-time personal licences.',
    'A <strong>TypingMind alternative</strong> is appealing on Android if you would rather not pay $39–$198 for a closed-source web wrapper and want a real native Android app with offline models, live voice calls, home-screen widgets and zero licence fees.',
  ],
  pricing:
    'TypingMind’s free tier on typingmind.com does not save chat history and shows reminder popups. One-time personal licences (API costs extra) are Standard at $39, Extended at $79 (adds web search, vision, image generation, text-to-speech and document upload) and Premium at $198 list (frequently discounted to $99; adds multi-model parallel chats, projects, Artifacts, Canvas, unlimited plugins/MCPs and free updates). Bulk team licences are $790 one-time for up to 10 users, and TypingMind for Teams starts at $99/month plus $8/seat. Prices from typingmind.com, December 2026.',
  platforms: 'Web (PWA installable on Windows, macOS, Linux, iOS and Android)',
  rows: [
    { label: 'App price', echoflow: 'Free forever; pay only your AI providers', competitor: '$39 Standard, $79 Extended, $198 Premium ($99 on sale) one-time' },
    { label: 'Open source', echoflow: 'Whole app, MIT-licensed on GitHub', competitor: 'Closed source' },
    { label: 'Android experience', echoflow: 'Native Kotlin, Jetpack Compose and Material 3 app', competitor: 'Progressive Web App (PWA) installed from Chrome' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on the phone', competitor: 'Local models only via Ollama or LM Studio on another machine' },
    { label: 'Multi-model & Projects', echoflow: 'Echo Fusion, Echo Adviser, Projects and Artifacts included free', competitor: 'Requires Premium licence ($198 list / $99 sale)' },
    { label: 'Voice', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Voice input and text-to-speech (TTS needs Extended+)' },
    { label: 'Web search & Research', echoflow: 'Free EchoCrawl search plus Deep Research and Exa/Firecrawl', competitor: 'Web search requires Extended or Premium licence' },
    { label: 'Privacy', echoflow: 'No account, backend or telemetry; all local on device', competitor: 'Local in browser by default; optional paid cloud sync' },
  ],
  advantages: [
    {
      title: 'Zero licence fees for every power feature',
      body: 'TypingMind gates web search, document uploads, image generation, Projects, Artifacts and multi-model chats behind $79–$198 licences. In EchoFlow, <a href="/projects">Projects</a>, <a href="/artifacts">Artifacts</a>, <a href="/echo-fusion">Echo Fusion</a>, <a href="/documents">documents</a> and <a href="/imagine">Imagine</a> are all free.',
    },
    {
      title: 'Native Android app instead of a browser PWA',
      body: 'TypingMind has no native Android app—you add typingmind.com to your home screen from Chrome. EchoFlow is built natively for Android with Material 3, <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">system-wide dictation</a> and background <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Offline AI on the phone itself',
      body: 'Download and run GGUF, LiteRT-LM and MediaPipe models directly on Android with <a href="/local-models">on-device models</a> and <a href="/hugging-face-models">Hugging Face search</a>—no internet connection or desktop Ollama server required.',
    },
    {
      title: 'Full voice calls and Deep Research',
      body: 'Have real-time conversations in <a href="/voice-mode">Voice Mode</a> via ElevenLabs Agents, Gemini Live or OpenAI Realtime, and run background <a href="/deep-research">Deep Research</a> reports with free <a href="/free-web-search">EchoCrawl search</a>.',
    },
    {
      title: 'Open source and auditable',
      body: 'EchoFlow’s entire codebase is <a href="/open-source">MIT-licensed on GitHub</a>, with <a href="/privacy">no account, backend or telemetry</a>. You can verify exactly where your API keys and chats go.',
    },
  ],
  theirStrengths: [
    'Works across desktop, iOS and any browser with optional cloud sync between devices',
    'Mature plugin, MCP and Skills ecosystem with self-hosting and team admin options',
    'Side-by-side multi-model comparison on large desktop screens',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a free, native, open-source Android BYOK app with on-device models, live voice calls, Projects and Artifacts without paying for a licence.',
  chooseThem:
    'Choose <strong>TypingMind</strong> if you want one browser-based workspace across desktop and iOS with cloud sync, or need TypingMind for Teams.',
  faqs: [
    {
      question: 'Is TypingMind free to use?',
      answer: 'TypingMind has a limited free tier in the browser, but it does not save chat history and shows periodic reminder popups. Saving history and unlocking features requires a $39–$198 one-time licence. EchoFlow is completely free and MIT-licensed.',
    },
    {
      question: 'Does TypingMind have a native Android app?',
      answer: 'No. TypingMind is a web application that you install on Android as a Progressive Web App (PWA) via Chrome. EchoFlow is a native Android app written in Kotlin and Jetpack Compose.',
    },
    {
      question: 'Can I use the same API keys from TypingMind in EchoFlow?',
      answer: 'Yes. Your OpenAI, Anthropic, Google Gemini, OpenRouter, Groq, Mistral, xAI, Cerebras, Together and Ollama setups work directly in EchoFlow, with on-device spend tracking included.',
    },
    {
      question: 'Does EchoFlow sync chats across devices like TypingMind?',
      answer: 'No. EchoFlow is Android-only and keeps all chats, settings and keys locally on your device with no cloud sync or account.',
    },
  ],
  sources: [
    { label: 'TypingMind pricing', url: 'https://www.typingmind.com/buy' },
    { label: 'TypingMind licence plans docs', url: 'https://docs.typingmind.com/quickstart/typingmind-license-plans' },
    { label: 'TypingMind PWA install guide', url: 'https://docs.typingmind.com/install-typingmind-app' },
    { label: 'TypingMind FAQ', url: 'https://docs.typingmind.com/general-faqs' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Spend tracking', href: '/spend-tracking' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
