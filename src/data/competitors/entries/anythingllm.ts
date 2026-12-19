import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'anythingllm',
  name: 'AnythingLLM',
  maker: 'Mintplex Labs',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'AnythingLLM Alternative for Android — Multi-Model, Voice, Deep Research | EchoFlow',
    description:
      'EchoFlow vs AnythingLLM Mobile on Android: compare pricing, on-device models, BYOK providers, voice, research and multi-model tools in a free MIT-licensed app.',
    primaryKeyword: 'AnythingLLM alternative',
    secondaryKeywords: ['AnythingLLM alternative Android', 'AnythingLLM vs EchoFlow', 'AnythingLLM pricing', 'AnythingLLM Mobile'],
  },
  heading: 'AnythingLLM alternative for Android',
  lead: 'AnythingLLM Mobile is a capable local-first agent. EchoFlow goes further on multi-model answers, live voice, Deep Research and interactive widgets.',
  overview: [
    '<strong>AnythingLLM</strong> is an open-source AI assistant from Mintplex Labs. It has a free desktop app, a paid hosted Cloud for teams, and a local-first Android app that runs small models on the phone, searches the web, chats with documents, schedules jobs and keeps memory. The mobile app can also pair with AnythingLLM Desktop, LM Studio, Ollama or cloud providers.',
    'It is a strong Android option, so an <strong>AnythingLLM alternative</strong> is about different strengths. EchoFlow is built around many models working together, with live voice calls, cited Deep Research and interactive answers.',
  ],
  pricing:
    'The AnythingLLM desktop and Android apps are free. AnythingLLM Cloud, for teams, lists Basic at $50/month and Pro at $99/month, with Enterprise on request. You bring your own LLM API key. Checked on anythingllm.com, December 2026.',
  platforms: 'macOS, Windows, Linux, Android and a team cloud',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Apps free; Cloud $50 or $99/month' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Desktop MIT; Android app GPLv3' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF', competitor: 'GGUF models with device fit badges' },
    { label: 'BYOK providers', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq and more', competitor: 'Anthropic, OpenAI, Gemini, OpenRouter, Bedrock and more' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion (2–8 models and a judge), Echo Adviser', competitor: 'Dynamic model selection' },
    { label: 'Voice', echoflow: 'Live voice calls plus system-wide dictation', competitor: 'Voice input' },
    { label: 'Research', echoflow: 'Background Deep Research with cited reports', competitor: 'Agentic web search with citations' },
    { label: 'Interactive answers', echoflow: 'Intelligent UI widgets, pinnable to the home screen', competitor: 'Documents, slides and files generated from chats' },
  ],
  advantages: [
    {
      title: 'Several models answer at once',
      body: '<a href="/echo-fusion">Echo Fusion</a> sends one question to 2–8 models and has a judge combine the result; <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when needed. These need an OpenRouter key.',
    },
    {
      title: 'Live voice calls',
      body: 'EchoFlow can hold real-time calls through ElevenLabs Agents, Gemini Live or OpenAI Realtime with your own key, and dictate into any app. See <a href="/voice-mode">voice mode</a> and <a href="/dictation">dictation</a>.',
    },
    {
      title: 'Deep Research that runs in the background',
      body: '<a href="/deep-research">Deep Research</a> does multi-step research and returns a cited report, with a free search option in <a href="/free-web-search">EchoCrawl</a> and no key needed.',
    },
    {
      title: 'Interactive answers and automation',
      body: '<a href="/intelligent-ui">Intelligent UI</a> turns answers into widgets, <a href="/browser-flow">Browser Flow</a> drives a live remote browser and <a href="/data-agent">Data Agent</a> extracts structured data.',
    },
    {
      title: 'Tracked spend and one licence',
      body: 'Every key’s cost is tracked on-device in <a href="/spend-tracking">Spend</a>, and the whole app is <a href="/open-source">MIT-licensed</a>, with no cloud tier to compare.',
    },
  ],
  theirStrengths: [
    'Pairs with AnythingLLM Desktop and self-hosted servers to chat with full workspaces and document libraries',
    'Can be set as the phone’s default assistant, and runs background jobs and memory',
    'Team-ready Cloud and self-hosting, which EchoFlow does not offer',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want multi-model answers, live voice and Deep Research on your phone, free of any hosted plan.',
  chooseThem:
    'Choose <strong>AnythingLLM</strong> if you already use its desktop workspaces or need a shared, multi-user workspace for a team.',
  faqs: [
    {
      question: 'Is AnythingLLM free?',
      answer: 'The desktop app and Android app are free. AnythingLLM Cloud for teams is listed from $50/month. EchoFlow is free with no paid tier.',
    },
    {
      question: 'Does AnythingLLM work on Android?',
      answer: 'Yes. AnythingLLM Mobile is a local-first Android app on Google Play. EchoFlow is another native Android option with a different feature set.',
    },
    {
      question: 'Can I run models offline in EchoFlow like AnythingLLM Mobile?',
      answer: 'Yes. EchoFlow runs LiteRT-LM, MediaPipe and GGUF models on the device and chats offline once a model is downloaded.',
    },
    {
      question: 'Can I use my own API keys in EchoFlow?',
      answer: 'Yes. OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and others work, plus OpenAI-compatible endpoints such as LM Studio and Ollama.',
    },
  ],
  sources: [
    { label: 'AnythingLLM', url: 'https://anythingllm.com/' },
    { label: 'AnythingLLM Mobile', url: 'https://anythingllm.com/mobile' },
    { label: 'AnythingLLM Cloud pricing', url: 'https://anythingllm.com/cloud' },
  ],
  related: [
    { label: 'Local models', href: '/local-models' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Deep Research', href: '/deep-research' },
  ],
};

export default entry;
