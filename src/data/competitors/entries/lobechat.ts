import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'lobechat',
  name: 'LobeChat (LobeHub)',
  maker: 'LobeHub, LLC',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'LobeChat (LobeHub) Alternative for Android — Local, MIT-Licensed | EchoFlow',
    description:
      'EchoFlow vs LobeChat (LobeHub) on Android: cloud plans, self-hosting, BYOK, on-device models and licensing compared. Free, MIT-licensed Android AI client.',
    primaryKeyword: 'LobeChat alternative',
    secondaryKeywords: [
      'LobeHub alternative Android',
      'LobeChat vs EchoFlow',
      'LobeChat pricing',
      'open-source AI app Android',
    ],
  },
  heading: 'LobeChat (LobeHub) alternative for Android',
  lead: 'LobeChat—now branded LobeHub—is a cloud and self-hosted workspace for collaborative AI agents. EchoFlow gives Android users a simpler, local-first MIT app with no server to run and no cloud tiers.',
  overview: [
    '<strong>LobeChat</strong> (rebranded as <strong>LobeHub</strong>) started as an open-source multi-provider chat interface and has evolved into a full agent platform across web, desktop (macOS, Windows, Linux) and mobile (iOS, Android). You can self-host it with Docker or pay for LobeHub’s hosted cloud plans with cloud machines, sync and agent run fees.',
    'A <strong>LobeChat alternative</strong> is a better fit on Android if you want an app that works out of the box without Docker or a LobeHub account, runs local models directly on your phone, and stays under a pure MIT licence.',
  ],
  pricing:
    'LobeHub Cloud offers Free ($0/month with one-time trial credits for ~50 agent tasks, 15 MB storage and a $0.01 agent run fee per task), Plus at $20/month ($216/year), Pro at $100/month ($1,080/year) and Max at $200/month ($2,160/year), plus Enterprise Edition (custom) and LobeBase pay-as-you-go API. BYOK is supported; self-hosting the Community edition is free. Prices from lobehub.com, December 2026.',
  platforms: 'Web, macOS, Windows, Linux, iOS and Android (plus Docker self-hosting)',
  rows: [
    { label: 'Setup on Android', echoflow: 'Install APK/app, add an API key or download a local model', competitor: 'Requires a LobeHub account or your own self-hosted server' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free self-hosted or Cloud Free; Cloud Plus–Max $20–$200/month' },
    { label: 'Licence', echoflow: 'MIT (permissive, no commercial carve-out)', competitor: 'LobeHub Community License (Apache 2.0 + commercial restrictions)' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on the phone', competitor: 'Cloud models or connected desktop/server runtimes' },
    { label: 'Storage & privacy', echoflow: 'All chats and keys stored locally on Android; no account', competitor: 'Cloud account sync by default, or self-hosted database' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Mobile voice features; no system-wide Android dictation' },
    { label: 'Android integration', echoflow: 'Native Kotlin/Material 3, home-screen widgets and scheduled tasks', competitor: 'Cross-platform mobile app tied to LobeHub account' },
    { label: 'Research & synthesis', echoflow: 'Deep Research, Echo Fusion (2–8 models + judge), free EchoCrawl', competitor: 'Agent tasks, web search and Artifact hosting' },
  ],
  advantages: [
    {
      title: 'Zero server setup and zero cloud plans',
      body: 'You do not need Docker, a database or a $20–$200/month cloud subscription to get full features. Install EchoFlow, connect your <a href="/providers">BYOK providers</a> and track every cent in <a href="/spend-tracking">Spend tracking</a>.',
    },
    {
      title: 'True offline AI on Android',
      body: 'LobeHub’s mobile app relies on cloud accounts or connected desktop devices. EchoFlow runs <a href="/local-models">on-device models</a> directly on your phone with LiteRT-LM, MediaPipe and llama.cpp, with <a href="/hugging-face-models">Hugging Face discovery</a> built in.',
    },
    {
      title: 'Built natively for Android',
      body: 'EchoFlow uses Kotlin, Jetpack Compose and Material 3 for <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/dictation">system-wide dictation</a> into any app, <a href="/intelligent-ui">Intelligent UI</a> and background <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'Live voice calls and multi-model fusion',
      body: 'Use <a href="/voice-mode">Voice Mode</a> with ElevenLabs, Gemini Live or OpenAI Realtime, run <a href="/echo-fusion">Echo Fusion</a> to combine 2–8 models with a judge, and generate cited reports with <a href="/deep-research">Deep Research</a>.',
    },
    {
      title: 'Permissive MIT licence',
      body: 'EchoFlow is <a href="/open-source">MIT-licensed</a> with no extra commercial restrictions, whereas LobeChat/LobeHub moved to the LobeHub Community License requiring a commercial licence for derivative works.',
    },
  ],
  theirStrengths: [
    'Cross-platform apps across web, macOS, Windows, Linux, iOS and Android with cloud sync',
    'Collaborative multi-agent team workspaces, cloud machines and hosted Artifact sites',
    'Large community marketplace of agents, plugins and MCP connectors',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a fast, account-free, MIT-licensed Android app that runs both BYOK cloud models and offline on-device models without managing servers or cloud quotas.',
  chooseThem:
    'Choose <strong>LobeChat (LobeHub)</strong> if you want a cross-platform collaborative agent workspace with cloud sync, cloud machines or a self-hosted web stack for a team.',
  faqs: [
    {
      question: 'Is LobeChat free?',
      answer: 'Self-hosting LobeChat (LobeHub) with Docker is free under the LobeHub Community License. Its hosted cloud service has a limited free tier and paid plans from $20 to $200/month. EchoFlow is completely free on Android with no cloud plans.',
    },
    {
      question: 'Does LobeChat have an Android app?',
      answer: 'Yes. LobeHub publishes an Android app on Google Play that signs into your LobeHub account. Unlike EchoFlow, it is not designed to run offline GGUF or LiteRT models directly on the handset.',
    },
    {
      question: 'Can I use my OpenRouter or Ollama setup in EchoFlow?',
      answer: 'Yes. EchoFlow supports OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral, Cerebras, Together and local Ollama or OpenAI-compatible endpoints.',
    },
    {
      question: 'Why did LobeChat’s licence change matter?',
      answer: 'Since v1.0, LobeChat uses the LobeHub Community License (Apache 2.0 with extra clauses requiring a commercial licence for derivative works). EchoFlow remains standard MIT.',
    },
  ],
  sources: [
    { label: 'LobeHub pricing', url: 'https://lobehub.com/pricing' },
    { label: 'LobeHub downloads', url: 'https://lobehub.com/downloads' },
    { label: 'LobeHub on GitHub', url: 'https://github.com/lobehub/lobe-chat' },
    { label: 'LobeHub Community License', url: 'https://github.com/lobehub/lobe-chat/blob/main/LICENSE' },
  ],
  related: [
    { label: 'Open source', href: '/open-source' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Echo Agents', href: '/echo-agents' },
  ],
};

export default entry;
