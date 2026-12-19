import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'cherry-studio',
  name: 'Cherry Studio',
  maker: 'Cherry Studio Team',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Cherry Studio Alternative for Android — Native, MIT-Licensed, Offline AI | EchoFlow',
    description:
      'EchoFlow vs Cherry Studio on Android: pricing, BYOK, on-device models, voice calls and licensing compared. Why Android users pick a native MIT-licensed app.',
    primaryKeyword: 'Cherry Studio alternative',
    secondaryKeywords: [
      'Cherry Studio alternative Android',
      'Cherry Studio vs EchoFlow',
      'Cherry Studio pricing',
      'BYOK AI app Android',
    ],
  },
  heading: 'Cherry Studio alternative for Android',
  lead: 'Cherry Studio is a feature-rich desktop AI workspace with a companion mobile app. EchoFlow is built solely for Android, runs models on the phone itself, and stays completely free under the MIT licence.',
  overview: [
    '<strong>Cherry Studio</strong> is a multi-provider AI workspace for Windows, macOS and Linux, paired with <strong>Cherry Studio Mobile</strong> on Android and iOS. It connects to hundreds of cloud models via your own API keys, links to local models through Ollama on desktop, and offers MCP tools, knowledge bases and a paid Cherry Flash plan.',
    'If your daily AI use happens on Android, a <strong>Cherry Studio alternative</strong> makes sense when you want a native Kotlin and Material 3 app that runs offline models directly on the handset, includes live voice calls and system-wide dictation, and avoids dual-licensing restrictions.',
  ],
  pricing:
    'Cherry Studio has a Free tier ($0/month with your own API keys, a light free allowance and self-hosted remote control), <strong>Cherry Flash</strong> at $8/month promotional ($10/month standard) with a shared allowance across three Flash models and Cherry Remote Control, and custom Enterprise plans. Prices from cherryai.com, December 2026.',
  platforms: 'Windows, macOS, Linux, Android and iOS',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free BYOK tier; Cherry Flash $8–$10/month; Enterprise custom' },
    { label: 'Licence', echoflow: 'MIT (whole app, no commercial threshold)', competitor: 'Dual-licensed: AGPLv3 (≤10 users) or Commercial Licence' },
    { label: 'Built for', echoflow: 'Android only, native Kotlin and Jetpack Compose', competitor: 'Desktop-first workspace with mobile companion app' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models directly on Android', competitor: 'Local models via Ollama on desktop; remote desktop/SSH on mobile' },
    { label: 'Voice', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Voice and audio transcription; live voice calls not a core feature' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Model switching and conversation branching' },
    { label: 'Android integration', echoflow: 'Home-screen widgets, system-wide dictation and scheduled task alerts', competitor: 'Standard mobile app with plugins and file tools' },
    { label: 'Account & telemetry', echoflow: 'None; chats and keys stay on device', competitor: 'Optional account for Cherry Flash and organisation spaces' },
  ],
  advantages: [
    {
      title: 'Models that run directly on your Android phone',
      body: 'EchoFlow downloads and runs <a href="/local-models">on-device models</a> via LiteRT-LM, MediaPipe GenAI and llama.cpp (GGUF), so you can chat completely offline. Cherry Studio’s local inference relies on Ollama running on a desktop machine, which EchoFlow also supports over your network via <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Live voice calls and system-wide dictation',
      body: 'Talk to AI hands-free in <a href="/voice-mode">Voice Mode</a> using ElevenLabs Agents, Gemini Live or OpenAI Realtime with your own key, or use <a href="/dictation">system-wide dictation</a> to speak into any Android app.',
    },
    {
      title: 'Native Android features throughout',
      body: 'Built exclusively in Kotlin and Jetpack Compose with Material 3, EchoFlow offers <a href="/home-screen-widgets">pinnable home-screen widgets</a>, <a href="/intelligent-ui">Intelligent UI</a> interactive cards and on-device <a href="/spend-tracking">spend tracking</a> for every API key.',
    },
    {
      title: 'Multi-model synthesis and Deep Research',
      body: 'Combine answers from 2 to 8 models with a judge in <a href="/echo-fusion">Echo Fusion</a>, or run multi-step <a href="/deep-research">Deep Research</a> reports in the background with free <a href="/free-web-search">EchoCrawl web search</a>.',
    },
    {
      title: 'Simple MIT open-source licence',
      body: 'The entire EchoFlow app is <a href="/open-source">open source under MIT</a> with no user-count cap, no commercial licence tier and no hosted subscription upsell.',
    },
  ],
  theirStrengths: [
    'Full desktop apps for Windows, macOS and Linux alongside an iOS app',
    'Built-in MCP server integrations, SSH connections and desktop remote control',
    'Optional Cherry Flash subscription if you want bundled model credits without setting up provider keys',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if Android is your primary device and you want offline on-device models, live voice calls, native Material 3 widgets and a pure MIT-licensed BYOK client.',
  chooseThem:
    'Choose <strong>Cherry Studio</strong> if you work mainly on desktop, need MCP and SSH integrations, or want one workspace across macOS, Windows, Linux and iOS.',
  faqs: [
    {
      question: 'Is Cherry Studio free?',
      answer: 'Cherry Studio’s desktop and mobile apps have a free tier for personal use with your own API keys, plus a paid Cherry Flash plan ($8–$10/month) and a commercial licence requirement for organisations with more than 10 users. EchoFlow is completely free and MIT-licensed with no paid tiers.',
    },
    {
      question: 'Does Cherry Studio work on Android?',
      answer: 'Yes. Cherry Studio Mobile is available on Google Play and as a GitHub APK, though it is designed as a companion to the desktop workspace and does not run local GGUF or LiteRT models on the phone itself.',
    },
    {
      question: 'Can I use my OpenRouter, OpenAI or DeepSeek keys in EchoFlow?',
      answer: 'Yes. EchoFlow supports OpenRouter (including DeepSeek), OpenAI, Anthropic, Google Gemini, xAI, Groq, Mistral, Cerebras, Together and custom OpenAI-compatible endpoints, plus Ollama.',
    },
    {
      question: 'How does EchoFlow’s licence differ from Cherry Studio’s?',
      answer: 'EchoFlow is released entirely under the permissive MIT licence. Cherry Studio uses a dual-licensing model: AGPLv3 for individuals and organisations of up to 10 people, and a paid commercial licence above that.',
    },
  ],
  sources: [
    { label: 'Cherry Studio official site', url: 'https://cherryai.com/' },
    { label: 'Cherry Studio pricing', url: 'https://cherryai.com/subscription' },
    { label: 'Cherry Studio Mobile docs', url: 'https://cherryai.com/docs/en/mobile/' },
    { label: 'Cherry Studio licence on GitHub', url: 'https://github.com/CherryHQ/cherry-studio/blob/main/resources/cherry-studio/license.html' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Open source', href: '/open-source' },
  ],
};

export default entry;
