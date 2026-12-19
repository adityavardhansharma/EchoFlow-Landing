import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'jan',
  name: 'Jan',
  maker: 'Jan (open-source project)',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Jan Alternative for Android — Native Local and Cloud AI Chat | EchoFlow',
    description:
      'EchoFlow vs Jan: Jan is a desktop app for running models on your computer. See how a native Android app compares on pricing, offline models, BYOK, voice and research.',
    primaryKeyword: 'Jan alternative Android',
    secondaryKeywords: ['Jan AI alternative', 'Jan vs EchoFlow', 'Jan AI pricing', 'Jan AI Android app'],
  },
  heading: 'Jan alternative for Android',
  lead: 'Jan runs open models on your computer. EchoFlow runs them on your phone, and can also use Jan as a server from your phone.',
  overview: [
    '<strong>Jan</strong> is a free, open-source desktop app for macOS, Windows and Linux. It downloads open models from Hugging Face, runs them with llama.cpp, connects to cloud providers such as OpenAI and Anthropic, supports MCP, and offers an OpenAI-compatible local API server (default port 1337). Its documentation describes it as Apache 2.0 licensed.',
    'Jan’s docs list desktop and web apps, and its site and docs do not describe an Android app. A <strong>Jan alternative for Android</strong> makes sense if you want local and cloud AI directly on your phone. The two also work together: EchoFlow can chat with models served by Jan over your network.',
  ],
  pricing:
    'Jan is described on its site as free and open source, and no paid plans are listed. You pay cloud providers directly if you connect your own keys. Checked on jan.ai and docs.jan.ai, December 2026.',
  platforms: 'macOS, Windows, Linux and web (no Android app listed on its site)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free and open source' },
    { label: 'Built for', echoflow: 'Android phones, native Kotlin and Jetpack Compose', competitor: 'Desktop (macOS, Windows, Linux) and web' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF models run on the phone', competitor: 'llama.cpp (and MLX on Apple Silicon) on your computer' },
    { label: 'Cloud providers', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and more', competitor: 'OpenAI, Anthropic, Mistral, Groq and others' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Not a core feature as far as its docs show' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Agent and MCP tools; Cowork is in preview' },
    { label: 'Multi-model', echoflow: 'Echo Fusion and Echo Adviser combine several models', competitor: 'Switch between models' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Apache 2.0 per its docs' },
  ],
  advantages: [
    {
      title: 'It is on your phone',
      body: 'Jan needs a computer to run. EchoFlow is a native Android app, so you can chat, search and generate from the device you actually carry, with <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/scheduled-tasks">scheduled tasks</a> that notify you.',
    },
    {
      title: 'Offline models on the phone itself',
      body: 'EchoFlow downloads and runs LiteRT-LM, MediaPipe and GGUF models on Android, with <a href="/hugging-face-models">Hugging Face search</a>, so you can chat offline without a laptop. See <a href="/local-models">local models</a>.',
    },
    {
      title: 'Use Jan too',
      body: 'If you already run Jan, point EchoFlow at its local server as a <a href="/providers/jan">custom endpoint</a> and use your desktop’s models from your phone. You do not have to choose.',
    },
    {
      title: 'Voice, research and multi-model tools',
      body: '<a href="/voice-mode">Voice calls</a>, <a href="/deep-research">Deep Research</a>, <a href="/echo-fusion">Echo Fusion</a> and <a href="/intelligent-ui">Intelligent UI</a> work with your own keys, with <a href="/spend-tracking">spend tracking</a> for each key.',
    },
    {
      title: 'No account, nothing leaves the device by default',
      body: 'EchoFlow has no backend, account or telemetry. Chats, settings and API keys stay on the device. See <a href="/privacy">privacy</a>.',
    },
  ],
  theirStrengths: [
    'Runs larger models on a desktop GPU or Apple Silicon Mac than a phone can handle',
    'Built-in local API server and MCP integrations for developers',
    'Desktop and web apps; EchoFlow is Android only',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want AI on an Android phone, with on-device models, voice, research and your own keys.',
  chooseThem:
    'Choose <strong>Jan</strong> if you mainly work at a computer and want to run bigger open models there, or want a local API server for other tools.',
  faqs: [
    {
      question: 'Is Jan free?',
      answer: 'Jan’s site describes it as free and open source. If you connect cloud providers, you pay them for usage. EchoFlow is also free and MIT-licensed.',
    },
    {
      question: 'Does Jan have an Android app?',
      answer: 'Jan’s website and docs list desktop and web apps and do not describe an Android app. EchoFlow is a native Android app, and can also connect to Jan’s server from your phone.',
    },
    {
      question: 'Can I use Jan’s models in EchoFlow?',
      answer: 'Yes. Start Jan’s local API server, make it reachable on your network, and add it in EchoFlow as an OpenAI-compatible endpoint. See the <a href="/providers/jan">Jan setup guide</a>.',
    },
    {
      question: 'Can EchoFlow run models without a computer?',
      answer: 'Yes. EchoFlow runs supported on-device models directly on Android, with no internet needed once a model is downloaded.',
    },
  ],
  sources: [
    { label: 'Jan', url: 'https://www.jan.ai/' },
    { label: 'Jan documentation', url: 'https://docs.jan.ai/desktop' },
    { label: 'Jan on GitHub', url: 'https://github.com/janhq/jan' },
  ],
  related: [
    { label: 'Jan setup in EchoFlow', href: '/providers/jan' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Custom endpoints', href: '/custom-endpoints' },
  ],
};

export default entry;
