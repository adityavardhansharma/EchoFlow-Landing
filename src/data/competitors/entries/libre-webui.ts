import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'libre-webui',
  name: 'Libre WebUI',
  maker: 'Libre WebUI project',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Libre WebUI Alternative for Android — Native, No Server to Run | EchoFlow',
    description:
      'EchoFlow vs Libre WebUI: Libre WebUI is a self-hosted AI workspace. See how a native Android app compares on setup, privacy, BYOK providers, on-device models and research.',
    primaryKeyword: 'Libre WebUI alternative',
    secondaryKeywords: ['Libre WebUI alternative Android', 'Libre WebUI vs EchoFlow', 'Libre WebUI pricing', 'self-hosted AI chat Android'],
  },
  heading: 'Libre WebUI alternative for Android',
  lead: 'Libre WebUI is a self-hosted workspace you run on a machine or server. EchoFlow is an Android app that works the moment you install it.',
  overview: [
    '<strong>Libre WebUI</strong> is an Apache 2.0 licensed, self-hosted AI workspace. Its GitHub README lists chat and model comparison, local inference, document search with cited sources, web search, artifacts, team channels, notes and automations. It works with Ollama, OpenAI, Anthropic, Gemini, Groq, Mistral, OpenRouter and other providers, and installs through npm, Docker Compose or Kubernetes.',
    'That setup suits people who want to host their own workspace. A <strong>Libre WebUI alternative</strong> makes sense if you want a phone-first app with no server to run, keep updated or secure.',
  ],
  pricing:
    'Libre WebUI’s README lists no pricing or hosted plan. The core is Apache 2.0, and the project mentions optional commercial services such as deployment and support. You pay your AI providers directly. Checked on github.com/libre-webui, December 2026.',
  platforms: 'Self-hosted (npm, Docker, Kubernetes) with a desktop client; mobile support is not described in its README',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, open source; no hosted plan listed' },
    { label: 'Setup', echoflow: 'Install the app and add a key', competitor: 'Run npm, Docker or Kubernetes on a machine or server' },
    { label: 'Built for', echoflow: 'Android, native Kotlin and Jetpack Compose', competitor: 'Browser workspace on a server, plus a desktop client' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Apache 2.0' },
    { label: 'On-device models', echoflow: 'Runs on the phone: LiteRT-LM, MediaPipe, GGUF', competitor: 'Local inference on the host via Ollama, llama.cpp and MLX' },
    { label: 'Voice', echoflow: 'Live voice calls and system-wide dictation', competitor: 'Voice and media generation listed' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl', competitor: 'Web search and document search with cited sources' },
    { label: 'Teams', echoflow: 'Single-user, on-device', competitor: 'Accounts, sharing and team channels' },
  ],
  advantages: [
    {
      title: 'No server to run',
      body: 'EchoFlow is installed like any app. There is no Docker, port forwarding or reverse proxy to keep running, and nothing to expose to the internet.',
    },
    {
      title: 'Models on the phone',
      body: 'EchoFlow runs <a href="/local-models">on-device models</a> directly on Android, so you can chat offline. It also connects to Ollama and other servers through <a href="/custom-endpoints">custom endpoints</a> if you do host one.',
    },
    {
      title: 'Android-native tools',
      body: '<a href="/home-screen-widgets">Home-screen widgets</a>, <a href="/dictation">dictation into any app</a> and <a href="/scheduled-tasks">scheduled tasks</a> with notifications are part of the app, not a web page in a browser tab.',
    },
    {
      title: 'Private by design',
      body: 'No EchoFlow account, backend or telemetry. Chats, settings and API keys are stored on the device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Multi-model results out of the box',
      body: '<a href="/echo-fusion">Echo Fusion</a>, <a href="/echo-adviser">Echo Adviser</a> and <a href="/deep-research">Deep Research</a> are built in and work with your own keys, with <a href="/spend-tracking">spend tracking</a>.',
    },
  ],
  theirStrengths: [
    'Team features: accounts, sharing and channels',
    'Runs on your own hardware, including GPUs and clusters, so large local models are possible',
    'Broad provider list and a public API for integrations',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want an Android app that works immediately, with on-device models and your own keys.',
  chooseThem:
    'Choose <strong>Libre WebUI</strong> if you want to host a shared workspace on your own server for yourself or a team.',
  faqs: [
    {
      question: 'Is Libre WebUI free?',
      answer: 'Its README lists no pricing and describes the core as Apache 2.0 open source. Running it needs your own hardware or server. EchoFlow is free and MIT-licensed.',
    },
    {
      question: 'Does Libre WebUI work on Android?',
      answer: 'Its README does not describe an Android app. You would reach a hosted instance through a browser. EchoFlow is a native Android app.',
    },
    {
      question: 'Can EchoFlow connect to my self-hosted server?',
      answer: 'EchoFlow can use Ollama and any OpenAI-compatible endpoint on your network, such as LM Studio or vLLM. It does not connect to Libre WebUI’s workspace features.',
    },
    {
      question: 'Does EchoFlow need a server?',
      answer: 'No. It has no backend. Your phone talks directly to the model providers you choose, or runs models on the device.',
    },
  ],
  sources: [
    { label: 'Libre WebUI on GitHub', url: 'https://github.com/libre-webui/libre-webui' },
  ],
  related: [
    { label: 'Custom endpoints', href: '/custom-endpoints' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
