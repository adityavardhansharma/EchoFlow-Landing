import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'open-webui',
  name: 'Open WebUI',
  maker: 'Open WebUI',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Open WebUI Alternative for Android — No Server Needed, Native App | EchoFlow',
    description:
      'EchoFlow vs Open WebUI on Android: standalone native app vs self-hosted Docker server + PWA, on-device models, voice, licensing and privacy compared.',
    primaryKeyword: 'Open WebUI alternative',
    secondaryKeywords: [
      'Open WebUI alternative Android',
      'Open WebUI vs EchoFlow',
      'Open WebUI pricing',
      'Android Ollama client',
    ],
  },
  heading: 'Open WebUI alternative for Android',
  lead: 'Open WebUI is the leading self-hosted AI web platform for Docker and homelabs. EchoFlow gives Android users a standalone native app that needs no server, runs models on the phone itself, and still connects to Ollama.',
  overview: [
    '<strong>Open WebUI</strong> is a self-hosted AI platform deployed via Docker, Python or Kubernetes, designed to run Ollama and OpenAI-compatible models on your own server or computer. On Android, you access your instance in Chrome or Firefox as a Progressive Web App (PWA) rather than a standalone native app.',
    'An <strong>Open WebUI alternative</strong> is ideal on Android when you do not want to maintain a server, expose a homelab over VPN, or settle for a mobile web wrapper—and instead want a native Material 3 app that runs offline models directly on your phone.',
  ],
  pricing:
    'Open WebUI is free to self-host with no user cap as long as you keep the original Open WebUI branding intact. Under the Open WebUI License (v0.6.6+, April 2025), rebranding or white-labelling a deployment with more than 50 users in any 30-day period—or using enterprise-exclusive features like Terminals and Tether—requires a paid Enterprise License (custom pricing via sales). Details from docs.openwebui.com, December 2026.',
  platforms: 'Self-hosted web/PWA (Docker, Python, Kubernetes) and desktop app; mobile via browser PWA',
  rows: [
    { label: 'Server required', echoflow: 'None; install on Android and start chatting', competitor: 'Requires a self-hosted Docker, Python or Kubernetes server' },
    { label: 'Android app', echoflow: 'Native Kotlin, Jetpack Compose and Material 3 app', competitor: 'Browser Progressive Web App (PWA) connecting to your server' },
    { label: 'On-device offline models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on the phone', competitor: 'Models run on your server (Ollama/vLLM), not on Android' },
    { label: 'Ollama & custom endpoints', echoflow: 'Connects directly to Ollama, LM Studio, vLLM and more', competitor: 'Native Ollama and OpenAI-compatible server integration' },
    { label: 'Licence', echoflow: 'Standard MIT licence', competitor: 'Open WebUI License (permissive + branding clause >50 users)' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Web voice/TTS; no system-wide Android dictation' },
    { label: 'Android notifications & widgets', echoflow: 'Home-screen widgets and native scheduled-task notifications', competitor: 'Docs note Chrome on Android blocks its browser notifications' },
    { label: 'Multi-model & research', echoflow: 'Echo Fusion (2–8 models + judge), Deep Research, free EchoCrawl', competitor: 'Web search plugins, RAG and Python pipelines' },
  ],
  advantages: [
    {
      title: 'Zero server or Docker setup required',
      body: 'Open WebUI needs a machine running Docker, Python or Kubernetes—plus Tailscale or a reverse proxy to reach it away from home. EchoFlow installs directly on Android and works immediately with <a href="/providers">BYOK cloud keys</a> or <a href="/local-models">on-device models</a>.',
    },
    {
      title: 'Still talks to your Ollama server when you want it',
      body: 'Already running Ollama, LM Studio, vLLM or LocalAI on your home network? EchoFlow connects straight to it via <a href="/custom-endpoints">custom endpoints</a>, while falling back to on-device GGUF or LiteRT-LM models when you leave home.',
    },
    {
      title: 'Native Android UX instead of a mobile PWA',
      body: 'Open WebUI’s docs note that Chrome on Android does not even support its browser notifications. EchoFlow is native Kotlin and Material 3 with <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">system-wide dictation</a> and reliable <a href="/scheduled-tasks">scheduled task notifications</a>.',
    },
    {
      title: 'Live voice calls, Intelligent UI and Deep Research',
      body: 'Hold real-time voice conversations in <a href="/voice-mode">Voice Mode</a>, interact with rich <a href="/intelligent-ui">Intelligent UI</a> widgets, and run background <a href="/deep-research">Deep Research</a> with free <a href="/free-web-search">EchoCrawl search</a>.',
    },
    {
      title: 'Pure MIT open-source licence',
      body: 'EchoFlow is <a href="/open-source">MIT-licensed</a> with no branding clauses or enterprise paywalls, and stores all data locally with <a href="/privacy">no backend or telemetry</a>.',
    },
  ],
  theirStrengths: [
    'Best-in-class self-hosted multi-user platform with SSO, RBAC, audit logs and air-gapped enterprise deployment',
    'Deep extensibility through Python Functions, Pipelines, Tools, RAG and community plugins',
    'Works from any desktop or iOS browser once hosted on a server',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a personal, native Android AI app with zero server upkeep, offline on-device models, live voice calls and direct Ollama or BYOK support.',
  chooseThem:
    'Choose <strong>Open WebUI</strong> if you are running a multi-user homelab or enterprise AI server with SSO, Python pipelines and browser access across desktop and iOS.',
  faqs: [
    {
      question: 'Does Open WebUI have an official Android app?',
      answer: 'Open WebUI is accessed on Android by installing your self-hosted web instance as a Progressive Web App (PWA) from Chrome or Firefox. EchoFlow is a standalone native Android app that needs no server.',
    },
    {
      question: 'Is Open WebUI free?',
      answer: 'Yes, Open WebUI is free to self-host with its original branding intact, with a paid Enterprise License required to white-label deployments above 50 users or use enterprise add-ons. EchoFlow is free and MIT-licensed.',
    },
    {
      question: 'Can EchoFlow connect to my Ollama server like Open WebUI?',
      answer: 'Yes. Add your Ollama or OpenAI-compatible server URL under Custom Endpoints in EchoFlow to chat with your desktop or homelab models from your phone.',
    },
    {
      question: 'Can EchoFlow run models offline without a server?',
      answer: 'Yes. EchoFlow runs LiteRT-LM, MediaPipe GenAI and llama.cpp (GGUF) models directly on your Android device with no server or internet connection.',
    },
  ],
  sources: [
    { label: 'Open WebUI official site', url: 'https://openwebui.com/' },
    { label: 'Open WebUI as a PWA docs', url: 'https://docs.openwebui.com/getting-started/open-webui-as-app/' },
    { label: 'Open WebUI licence docs', url: 'https://docs.openwebui.com/license/' },
    { label: 'Open WebUI on GitHub', url: 'https://github.com/open-webui/open-webui' },
  ],
  related: [
    { label: 'Custom endpoints & Ollama', href: '/custom-endpoints' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Open source', href: '/open-source' },
  ],
};

export default entry;
