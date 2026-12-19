import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'openrouter-chatroom',
  name: 'OpenRouter Chatroom',
  maker: 'OpenRouter',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'OpenRouter Chatroom Alternative for Android — Native OpenRouter Client | EchoFlow',
    description:
      'EchoFlow vs OpenRouter Chat: a web playground for comparing models against a native Android app with OpenRouter, other providers, voice, Deep Research and spend tracking.',
    primaryKeyword: 'OpenRouter Chatroom alternative',
    secondaryKeywords: ['OpenRouter chat app Android', 'OpenRouter Chatroom vs EchoFlow', 'OpenRouter chat pricing', 'OpenRouter Android client'],
  },
  heading: 'OpenRouter Chatroom alternative for Android',
  lead: 'OpenRouter’s web chat compares models side by side. EchoFlow is a native Android app that uses the same OpenRouter models and adds much more.',
  overview: [
    '<strong>OpenRouter Chat</strong> is OpenRouter’s browser playground. You pick one or more models, send a message and read the responses side by side. The page says it covers models from OpenAI, Google, Anthropic and 700+ others, all behind OpenRouter’s single API.',
    'It is a good place to try models quickly. An <strong>OpenRouter Chatroom alternative for Android</strong> matters when you want a native app, saved projects, voice and research tools rather than a browser tab. EchoFlow works with your own OpenRouter key.',
  ],
  pricing:
    'The chat page itself does not state a price. OpenRouter bills model usage at each model’s published rate, and EchoFlow users pay OpenRouter directly with their own key. See openrouter.ai for current rates. Checked December 2026.',
  platforms: 'Web (browser)',
  rows: [
    { label: 'Price', echoflow: 'Free; pay OpenRouter and others directly', competitor: 'Page lists no price; usage billed per model by OpenRouter' },
    { label: 'Built for', echoflow: 'Native Android app', competitor: 'Browser playground' },
    { label: 'Providers', echoflow: 'OpenRouter plus OpenAI, Anthropic, Gemini, xAI, Groq and more', competitor: 'Models on OpenRouter' },
    { label: 'Multi-model', echoflow: 'Echo Fusion judge, Echo Adviser, Echo Agents', competitor: 'Side-by-side comparison' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF on the phone', competitor: 'Not applicable; cloud models only' },
    { label: 'Voice', echoflow: 'Live calls and system-wide dictation', competitor: 'Not described on the page' },
    { label: 'Research', echoflow: 'Deep Research with cited reports; OpenRouter search supported', competitor: 'Not described on the page' },
    { label: 'Spend tracking', echoflow: 'On-device ledger per key', competitor: 'Account dashboard on OpenRouter' },
  ],
  advantages: [
    {
      title: 'A native app, not a browser tab',
      body: 'EchoFlow uses Android notifications, <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/dictation">dictation into any app</a>, with chats stored on the device.',
    },
    {
      title: 'Same models, plus more tools',
      body: 'Use your OpenRouter key for <a href="/echo-fusion">Echo Fusion</a>, <a href="/echo-adviser">Echo Adviser</a>, <a href="/echo-agents">Echo Agents</a> and <a href="/imagine">image and video generation</a>. See the <a href="/openrouter">OpenRouter guide</a>.',
    },
    {
      title: 'Not limited to one gateway',
      body: 'Add keys for OpenAI, Anthropic, Gemini, xAI, Groq and others directly, or your own <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Models that run offline',
      body: 'EchoFlow downloads and runs <a href="/local-models">on-device models</a> for chat without internet.',
    },
    {
      title: 'Know what each key spent',
      body: '<a href="/spend-tracking">Spend tracking</a> keeps an on-device ledger per key, and <a href="/projects">Projects</a> and <a href="/artifacts">Artifacts</a> keep work organised.',
    },
  ],
  theirStrengths: [
    'Zero install: compare many OpenRouter models in a browser straight away',
    'Tied directly to your OpenRouter account and its latest model list',
    'Works on any device with a browser, including iPhone and desktop',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use OpenRouter on Android and want a native app with voice, research and agents.',
  chooseThem:
    'Choose <strong>OpenRouter Chat</strong> if you want to compare models in a browser without installing anything.',
  faqs: [
    {
      question: 'Is OpenRouter Chat free?',
      answer: 'The chat page does not state a price here. OpenRouter charges for model usage at each model’s rate, so check openrouter.ai. In EchoFlow you pay OpenRouter directly and EchoFlow itself is free.',
    },
    {
      question: 'Can I use my OpenRouter key in EchoFlow?',
      answer: 'Yes. OpenRouter is a core provider in EchoFlow, and some tools such as Echo Fusion need an OpenRouter key.',
    },
    {
      question: 'Does OpenRouter have an Android app?',
      answer: 'The chat page is a web playground and does not mention a mobile app. EchoFlow is a native Android client for OpenRouter and other providers.',
    },
    {
      question: 'Can EchoFlow compare models side by side?',
      answer: 'EchoFlow’s Echo Fusion sends one question to 2–8 models and has a judge combine the answers. It is built for a combined result rather than a side-by-side playground.',
    },
  ],
  sources: [
    { label: 'OpenRouter Chat', url: 'https://openrouter.ai/chat' },
  ],
  related: [
    { label: 'OpenRouter on Android', href: '/openrouter' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Best OpenRouter clients', href: '/alternatives/openrouter-clients' },
  ],
};

export default entry;
