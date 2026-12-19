import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'big-agi',
  name: 'big-AGI',
  maker: 'Enrico Ros (Token Fabrics LLC)',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'big-AGI Alternative for Android — Native App, Offline Models, Voice | EchoFlow',
    description:
      'EchoFlow vs big-AGI on Android: native Kotlin app vs web PWA, Echo Fusion vs Beam, Pro sync pricing, on-device models and voice calls compared.',
    primaryKeyword: 'big-AGI alternative',
    secondaryKeywords: [
      'big-AGI alternative Android',
      'big-AGI vs EchoFlow',
      'big-AGI pricing',
      'multi-model BYOK Android app',
    ],
  },
  heading: 'big-AGI alternative for Android',
  lead: 'big-AGI is a standout open-source web workspace for comparing and merging models with Beam. EchoFlow brings multi-model synthesis to a native Android app with on-device offline models and live voice calls.',
  overview: [
    '<strong>big-AGI</strong> (built by Enrico Ros / Token Fabrics LLC) is a BYOK web workspace for power users, famous for <em>Beam</em>—sending one prompt to multiple models and merging their answers—alongside deep parameter controls and an MIT-licensed self-hosted core (big-AGI Open). It runs in the browser at app.big-agi.com or on your own server, with no native mobile app.',
    'A <strong>big-AGI alternative</strong> makes sense on Android when you want a native Kotlin and Material 3 experience instead of a browser tab, offline AI running on the phone itself, and Android-first tools like dictation, widgets and scheduled tasks.',
  ],
  pricing:
    'big-AGI has three tiers (model usage is always billed directly by your AI providers): <strong>Open</strong> ($0, MIT-licensed, self-hosted, no account), <strong>Free</strong> ($0 hosted at app.big-agi.com with a free Google or email account, local browser storage) and <strong>Pro</strong> at $10.99/month or $108/year ($9/month billed annually) for 1 GB cloud backup, multi-device sync, 90-day deleted chat recovery and email support. Business plans are arranged by contact. Prices from big-agi.com, December 2026.',
  platforms: 'Web (installable as a browser PWA; self-hostable via Docker/Node; no native mobile app)',
  rows: [
    { label: 'Android experience', echoflow: 'Native Kotlin, Jetpack Compose and Material 3 app', competitor: 'Web app / PWA only; no native mobile app' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Open & hosted Free $0; Pro $10.99/month ($108/year) for sync' },
    { label: 'Open source', echoflow: 'Whole app, MIT-licensed on GitHub', competitor: 'Core (big-AGI Open) is MIT-licensed; hosted Pro adds sync' },
    { label: 'Account required', echoflow: 'None; no EchoFlow account or backend', competitor: 'Free account on app.big-agi.com; no account if self-hosted' },
    { label: 'Multi-model merging', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Beam (2–24 models in parallel + Merge pass)' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on the phone', competitor: 'Local models via Ollama, LM Studio or LocalAI on a computer' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Browser voice features; no system-wide Android dictation' },
    { label: 'Android features', echoflow: 'Home-screen widgets, Intelligent UI, Deep Research and scheduled tasks', competitor: 'Desktop-oriented web UI with AI Inspector and Personas' },
  ],
  advantages: [
    {
      title: 'A real native Android app, not a mobile browser tab',
      body: 'big-AGI’s own docs note there is no native mobile app. EchoFlow is built from the ground up in Kotlin and Material 3 for Android, adding <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">system-wide dictation</a> and background <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Multi-model synthesis built for mobile screens',
      body: 'Like big-AGI’s Beam, <a href="/echo-fusion">Echo Fusion</a> queries 2 to 8 models and uses a judge model to combine their best points—designed to read cleanly on a phone, alongside <a href="/echo-adviser">Echo Adviser</a> for second opinions.',
    },
    {
      title: 'Offline models directly on your phone',
      body: 'big-AGI connects to local runtimes like Ollama or LM Studio on a desktop. EchoFlow supports those via <a href="/custom-endpoints">custom endpoints</a> and also runs <a href="/local-models">on-device models</a> (GGUF, LiteRT-LM, MediaPipe) right on Android with zero internet.',
    },
    {
      title: 'Live voice calls and background Deep Research',
      body: 'Start hands-free calls in <a href="/voice-mode">Voice Mode</a> with ElevenLabs, Gemini Live or OpenAI Realtime, or launch multi-step <a href="/deep-research">Deep Research</a> reports with free <a href="/free-web-search">EchoCrawl web search</a>.',
    },
    {
      title: 'No account and no proxy servers',
      body: 'Hosted big-AGI requires signing in and routes non-CORS providers through its edge servers. EchoFlow has <a href="/privacy">no account or backend</a>—your Android phone talks straight to your chosen providers and tracks costs locally in <a href="/spend-tracking">Spend tracking</a>.',
    },
  ],
  theirStrengths: [
    'Beam supports up to 24 models side by side on wide desktop monitors with granular merge controls',
    'Deep expert tuning: AI Inspector, 40+ per-model parameters, thinking budgets and Personas',
    'Works in any desktop or iOS browser with optional $10.99/month Pro cloud backup and sync',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a native, account-free, MIT-licensed Android app with multi-model Echo Fusion, offline on-device models, voice calls and Android widgets.',
  chooseThem:
    'Choose <strong>big-AGI</strong> if you work primarily in a desktop browser, want 24-model side-by-side Beam comparisons with deep parameter inspection, or need cross-device Pro cloud sync.',
  faqs: [
    {
      question: 'Does big-AGI have an Android app?',
      answer: 'No. big-AGI is a web application that can be added to your Android home screen as a browser shortcut/PWA, but there is no native Android app. EchoFlow is a native Kotlin Android app.',
    },
    {
      question: 'Is big-AGI free?',
      answer: 'Yes—both self-hosted big-AGI Open (MIT) and hosted big-AGI Free are $0 with your own API keys. Cloud backup and multi-device sync cost $10.99/month ($108/year) on Pro. EchoFlow is completely free and MIT-licensed.',
    },
    {
      question: 'Does EchoFlow have a feature like big-AGI Beam?',
      answer: 'Yes. Echo Fusion sends your prompt to 2–8 models via OpenRouter and uses a judge model to combine their responses into one stronger answer.',
    },
    {
      question: 'Can I use the same API keys from big-AGI in EchoFlow?',
      answer: 'Yes. OpenRouter, OpenAI, Anthropic, Google Gemini, xAI, Groq, Mistral, Cerebras, Together and local Ollama or LM Studio endpoints all work in EchoFlow.',
    },
  ],
  sources: [
    { label: 'big-AGI official site', url: 'https://big-agi.com/' },
    { label: 'big-AGI Open, Free and Pro docs', url: 'https://big-agi.com/docs/choose-version' },
    { label: 'big-AGI Start Here docs', url: 'https://big-agi.com/docs/start-here' },
    { label: 'big-AGI on GitHub', url: 'https://github.com/enricoros/big-AGI' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
  ],
};

export default entry;
