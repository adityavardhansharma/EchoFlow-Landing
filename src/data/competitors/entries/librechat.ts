import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'librechat',
  name: 'LibreChat',
  maker: 'LibreChat community',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'LibreChat Alternative for Android — No Server, Native, Offline AI | EchoFlow',
    description:
      'EchoFlow vs LibreChat on Android: standalone native app vs self-hosted Docker stack, on-device models, live voice calls, Deep Research and privacy compared.',
    primaryKeyword: 'LibreChat alternative',
    secondaryKeywords: [
      'LibreChat alternative Android',
      'LibreChat vs EchoFlow',
      'LibreChat pricing',
      'MIT open-source AI app Android',
    ],
  },
  heading: 'LibreChat alternative for Android',
  lead: 'LibreChat is a powerful MIT-licensed self-hosted web platform that runs on Docker, MongoDB and MeiliSearch. EchoFlow is also free and MIT-licensed, but installs directly on Android with no server to host.',
  overview: [
    '<strong>LibreChat</strong> is a free, MIT-licensed, self-hosted AI web application built for individuals and organisations who want to run their own multi-provider chat stack via Docker Compose, Node.js or Kubernetes. It supports dozens of providers, Agents, MCP, Artifacts, Projects, Code Interpreter and enterprise SSO, but has no official desktop or mobile app.',
    'A <strong>LibreChat alternative</strong> makes sense on Android when you want the same open-source freedom and BYOK control without spinning up Docker containers, MongoDB and reverse proxies—plus offline on-device models and native Android features.',
  ],
  pricing:
    'LibreChat is free and open source under the MIT licence—there are no subscriptions or paid tiers from LibreChat itself. You pay for your own server hosting (if not running on a home machine) and your AI provider API usage directly. Verified from librechat.ai and GitHub, December 2026.',
  platforms: 'Self-hosted web app (Docker, Node.js, Kubernetes/Helm); no official desktop or mobile app',
  rows: [
    { label: 'Setup', echoflow: 'Install Android app; no server or database needed', competitor: 'Self-host via Docker Compose (MongoDB, MeiliSearch, RAG API) or Helm' },
    { label: 'Price & licence', echoflow: 'Free, MIT-licensed; pay only providers', competitor: 'Free, MIT-licensed; pay hosting + providers' },
    { label: 'Android app', echoflow: 'Official native Kotlin, Jetpack Compose and Material 3 app', competitor: 'Web browser (or third-party clients that still need your server)' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on Android', competitor: 'Connects to server-side Ollama/vLLM; no on-device phone inference' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Web voice / Read Aloud; no system-wide Android dictation' },
    { label: 'Multi-model synthesis', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Switch providers/models per chat and delegate to subagents' },
    { label: 'Research & widgets', echoflow: 'Deep Research, free EchoCrawl search, Intelligent UI and home-screen widgets', competitor: 'Web search, Artifacts, Code Interpreter and Projects in browser' },
    { label: 'Data storage', echoflow: 'Local on your Android device; no account', competitor: 'Stored in your self-hosted MongoDB instance with user accounts' },
  ],
  advantages: [
    {
      title: 'Zero infrastructure—install and chat in a minute',
      body: 'LibreChat’s own docs emphasise it is a self-hosted web stack requiring Docker, MongoDB and MeiliSearch. EchoFlow gives you the same <a href="/open-source">MIT-licensed</a> BYOK freedom straight on Android with <a href="/privacy">no server or account</a>.',
    },
    {
      title: 'Offline AI directly on your Android phone',
      body: 'Run GGUF, LiteRT-LM and MediaPipe models on your handset with <a href="/local-models">on-device models</a> and <a href="/hugging-face-models">Hugging Face search</a>—or connect to your home Ollama and vLLM endpoints via <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Official native Android experience',
      body: 'Built natively in Kotlin and Jetpack Compose with Material 3, EchoFlow includes <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/intelligent-ui">Intelligent UI</a>, <a href="/dictation">system-wide dictation</a> and <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Live voice calls, Deep Research and Echo Fusion',
      body: 'Have real-time voice conversations in <a href="/voice-mode">Voice Mode</a>, synthesise answers from 2–8 models in <a href="/echo-fusion">Echo Fusion</a>, and run background <a href="/deep-research">Deep Research</a> reports with free <a href="/free-web-search">EchoCrawl search</a>.',
    },
    {
      title: 'Projects, Artifacts and Spend tracking on device',
      body: 'Organise files and instructions in <a href="/projects">Projects</a>, create versioned <a href="/artifacts">Artifacts</a>, and monitor exactly what each API key spends in <a href="/spend-tracking">Spend tracking</a>.',
    },
  ],
  theirStrengths: [
    'Enterprise-ready multi-user deployment with SSO (OAuth, SAML, LDAP), passkeys, rate limiting and moderation',
    'Built-in Code Interpreter, MCP Apps, Subagents and Slack Agent Channels',
    'Accessible from any desktop or iOS browser once self-hosted',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a free, MIT-licensed, personal Android app with BYOK, offline on-device models and voice—without hosting Docker or MongoDB.',
  chooseThem:
    'Choose <strong>LibreChat</strong> if you want a self-hosted multi-user web platform for a team or organisation with SSO, Code Interpreter and browser access across every OS.',
  faqs: [
    {
      question: 'Does LibreChat have an official Android app?',
      answer: 'No. LibreChat is a self-hosted web application accessed through a browser (there are community-built third-party mobile clients, which still require running your own LibreChat server). EchoFlow is a standalone native Android app.',
    },
    {
      question: 'Is LibreChat free?',
      answer: 'Yes. Both LibreChat and EchoFlow are free and MIT-licensed. With LibreChat you pay for any server hosting plus your AI API keys; with EchoFlow there is no server to host—you only pay your AI providers, or nothing for on-device models.',
    },
    {
      question: 'Can I use the same API keys from LibreChat in EchoFlow?',
      answer: 'Yes. OpenAI, Anthropic, Google Gemini, xAI, OpenRouter, Groq, Mistral, Together, Cerebras, Ollama and OpenAI-compatible endpoints all work directly in EchoFlow.',
    },
    {
      question: 'Does EchoFlow support Projects and Artifacts like LibreChat?',
      answer: 'Yes. EchoFlow includes Projects (chats, files and custom instructions) and versioned Artifacts locally on Android, with no database server required.',
    },
  ],
  sources: [
    { label: 'LibreChat official site', url: 'https://www.librechat.ai/' },
    { label: 'LibreChat local installation docs', url: 'https://www.librechat.ai/docs/local' },
    { label: 'LibreChat on GitHub', url: 'https://github.com/LibreChat-AI/LibreChat' },
  ],
  related: [
    { label: 'Open source', href: '/open-source' },
    { label: 'Projects', href: '/projects' },
    { label: 'Custom endpoints', href: '/custom-endpoints' },
  ],
};

export default entry;
