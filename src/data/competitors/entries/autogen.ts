import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'autogen',
  name: 'AutoGen',
  maker: 'Microsoft',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Microsoft AutoGen Alternative for Android — No-Code Multi-Agent App | EchoFlow',
    description:
      'AutoGen vs EchoFlow: Microsoft’s archived developer SDK (succeeded by Microsoft Agent Framework) versus an actively maintained, no-code Android app for multi-model AI.',
    primaryKeyword: 'AutoGen alternative',
    secondaryKeywords: ['AutoGen alternative Android', 'AutoGen vs EchoFlow', 'Microsoft AutoGen pricing', 'multi-agent AI Android'],
  },
  heading: 'Microsoft AutoGen alternative for Android',
  lead: 'Microsoft AutoGen is a developer SDK for multi-agent orchestration that Microsoft has archived in favour of Microsoft Agent Framework. EchoFlow is an actively maintained, no-code Android app for multi-model and agent tasks.',
  overview: [
    '<strong>AutoGen</strong> started as a Microsoft Research programming framework in Python and .NET for building multi-agent conversations, group chats and tool-calling workflows, alongside a prototype web UI called AutoGen Studio. Its GitHub repository now displays an archived notice: Microsoft no longer maintains AutoGen and directs developers to <strong>Microsoft Agent Framework</strong>, which merges AutoGen and Semantic Kernel.',
    'Both AutoGen and its successor are code-first SDKs for software engineers, not consumer apps. An <strong>AutoGen alternative</strong> makes sense when you want multi-model answers, research, web browsing and data extraction on your Android phone without writing Python or .NET code.',
  ],
  pricing:
    'Checked in December 2026: AutoGen (code under MIT, docs under CC-BY-4.0) and its successor Microsoft Agent Framework are free, open-source developer SDKs. There is no licence fee; you pay your own LLM provider (OpenAI, Azure OpenAI, Anthropic, etc.) and any cloud hosting you deploy to.',
  platforms: 'Python and .NET developer SDKs (desktop/server); AutoGen Studio local web prototype; no mobile app',
  rows: [
    { label: 'Type of product', echoflow: 'No-code native Android app', competitor: 'Developer SDK (Python / .NET) for code-built agents' },
    { label: 'Maintenance status', echoflow: 'Actively maintained, MIT', competitor: 'Archived by Microsoft; succeeded by Microsoft Agent Framework' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free SDK; pay LLM providers and cloud hosting' },
    { label: 'Setup', echoflow: 'Install app, add an API key', competitor: 'Install Python/.NET packages, write orchestration code' },
    { label: 'Multi-model workflows', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Programmatic GroupChat, MagenticOne and graph workflows' },
    { label: 'Research & browsing', echoflow: 'Deep Research, Echo Agents, Browser Flow (beta), Data Agent', competitor: 'Requires coding custom tools, MCP servers or agents' },
    { label: 'Runs on a phone', echoflow: 'Native Android app with offline models', competitor: 'No mobile app; runs on desktop or server' },
    { label: 'Voice & daily tools', echoflow: 'Live voice calls, system-wide dictation, scheduled tasks', competitor: 'Not a consumer app; developer library only' },
  ],
  advantages: [
    {
      title: 'Actively maintained, no-code Android app',
      body: 'AutoGen’s repository is archived and AutoGen Studio was explicitly marked as a non-production prototype. EchoFlow is an actively maintained, <a href="/open-source">MIT-licensed</a> Android app ready to use out of the box—no Python, .NET or migration required.',
    },
    {
      title: 'Multi-model collaboration in one tap',
      body: 'Instead of coding a GroupChat loop, <a href="/echo-fusion">Echo Fusion</a> asks two to eight models and uses a judge to synthesise the answer, while <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when a question warrants it.',
    },
    {
      title: 'Built-in agents for search, browsing and data',
      body: '<a href="/echo-agents">Echo Agents</a> combine a worker model with search and fetch tools, <a href="/deep-research">Deep Research</a> builds cited reports, <a href="/browser-flow">Browser Flow</a> (beta) drives a live remote browser with approvals, and <a href="/data-agent">Data Agent</a> extracts structured data.',
    },
    {
      title: 'Runs offline on your phone',
      body: 'Download <a href="/local-models">on-device models</a> (LiteRT-LM, MediaPipe, GGUF) for offline chat, or connect your own <a href="/providers">cloud and Ollama endpoints</a> directly with no EchoFlow backend.',
    },
    {
      title: 'Voice, dictation and mobile automation',
      body: 'EchoFlow adds <a href="/voice-mode">live voice calls</a>, <a href="/dictation">system-wide dictation</a>, <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/scheduled-tasks">scheduled tasks</a>—features a developer SDK does not ship.',
    },
  ],
  theirStrengths: [
    'Pioneered multi-agent GroupChat and event-driven agent patterns in Python and .NET',
    'Its successor, Microsoft Agent Framework, offers production-grade workflows, middleware, MCP/A2A support and Azure Foundry integration',
    'Full programmatic control for engineers embedding custom multi-agent systems inside larger applications',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want multi-model answers, research, web browsing and data extraction on your Android phone without writing or maintaining agent code.',
  chooseThem:
    'Choose <strong>Microsoft Agent Framework</strong> (AutoGen’s successor) if you are a Python or .NET developer building custom backend multi-agent software, especially on Azure.',
  faqs: [
    {
      question: 'Is Microsoft AutoGen still maintained?',
      answer: 'No. As of December 2026, Microsoft has archived the microsoft/autogen repository and recommends migrating to Microsoft Agent Framework. EchoFlow is actively maintained as an MIT-licensed Android app.',
    },
    {
      question: 'Is AutoGen free?',
      answer: 'Yes. Both AutoGen and Microsoft Agent Framework are open-source SDKs with no licence fee; you only pay for the LLM APIs or cloud hosting you use. EchoFlow is also free and BYOK.',
    },
    {
      question: 'Does AutoGen work on Android?',
      answer: 'No. AutoGen is a Python and .NET developer framework with a local web prototype (AutoGen Studio), not a mobile app. EchoFlow is built natively for Android.',
    },
    {
      question: 'Can EchoFlow replace AutoGen for custom software pipelines?',
      answer: 'No. EchoFlow is a no-code personal Android app, not a programming SDK. It gives end users multi-model and agent results on their phone without coding.',
    },
  ],
  sources: [
    { label: 'Microsoft AutoGen on GitHub', url: 'https://github.com/microsoft/autogen' },
    { label: 'AutoGen to Microsoft Agent Framework migration guide', url: 'https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/' },
    { label: 'Microsoft Agent Framework overview', url: 'https://learn.microsoft.com/en-us/agent-framework/overview/' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Echo Adviser', href: '/echo-adviser' },
    { label: 'Echo Agents', href: '/echo-agents' },
  ],
};

export default entry;
