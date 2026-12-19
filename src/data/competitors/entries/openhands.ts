import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'openhands',
  name: 'OpenHands',
  maker: 'OpenHands (formerly All Hands AI)',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'OpenHands Alternative for Android — A No-Code Agent App on Your Phone | EchoFlow',
    description:
      'OpenHands vs EchoFlow: an open-source coding-agent platform versus a no-code Android app for research, browsing and data agents. Pricing and differences explained.',
    primaryKeyword: 'OpenHands alternative',
    secondaryKeywords: ['OpenHands alternative Android', 'OpenHands vs EchoFlow', 'OpenHands pricing', 'OpenHands AI agent alternative'],
  },
  heading: 'OpenHands alternative for Android',
  lead: 'OpenHands is a developer platform for coding agents. EchoFlow is a no-code Android app for research, browsing and data agents. They suit different jobs.',
  overview: [
    '<strong>OpenHands</strong> is an open-source, MIT-licensed platform for AI software agents. Its repository describes a self-hosted control centre for the OpenHands agent and third-party coding agents such as Claude Code and Codex, installed with Node.js and <code>uv</code>, with Docker sandboxes. It is model-agnostic and supports your own LLM key.',
    'OpenHands is aimed at developers who write and ship code, not at phone users. An <strong>OpenHands alternative</strong> makes sense when you want agent results without a development environment: research, browsing the web, extracting data and scheduled tasks, from an Android phone.',
  ],
  pricing:
    'From openhands.dev/pricing in December 2026: Open Source is free and self-hosted, bring your own LLM key. Teams is $500/month with 10 users included (+$50/month per extra seat), capped at 5,000 sessions a month. Enterprise is custom priced. Model costs are paid separately to your LLM provider.',
  platforms: 'Self-hosted on a laptop or server, plus web interface; no mobile app mentioned in its repository',
  rows: [
    { label: 'Type of product', echoflow: 'No-code Android app', competitor: 'Developer platform and agent framework' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free open source; Teams $500/month' },
    { label: 'Setup', echoflow: 'Install the app, add a key', competitor: 'Node.js 24, uv or Docker sandbox' },
    { label: 'Main job', echoflow: 'Research, chat, browsing and data extraction', competitor: 'Writing and changing code in repositories' },
    { label: 'Your own keys', echoflow: 'Yes, many providers and on-device models', competitor: 'Yes, any LLM' },
    { label: 'Browser automation', echoflow: 'Browser Flow with approval for sensitive steps (beta)', competitor: 'Not its focus; works on code and the sandbox' },
    { label: 'Runs on a phone', echoflow: 'Native Android app', competitor: 'No mobile app mentioned in its repository' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'MIT' },
  ],
  advantages: [
    {
      title: 'Agents without a dev environment',
      body: '<a href="/echo-agents">Echo Agents</a> give a worker model search and fetch tools, with no servers, containers or terminal. Add an OpenRouter key and ask. OpenHands needs Node.js, Docker or a hosted setup first.',
    },
    {
      title: 'Agent work on the phone',
      body: 'EchoFlow is a native Android app, so <a href="/deep-research">Deep Research</a>, <a href="/scheduled-tasks">scheduled tasks</a> and notifications work where you are, not only at a desk.',
    },
    {
      title: 'Browser and data agents for non-code jobs',
      body: '<a href="/browser-flow">Browser Flow</a> drives a live remote browser (via your Firecrawl key) and asks before sensitive steps, and <a href="/data-agent">Data Agent</a> extracts structured data from pages. Both are beta.',
    },
    {
      title: 'Several models, one answer',
      body: '<a href="/echo-fusion">Echo Fusion</a> has two to eight models answer and a judge combine the result, and <a href="/echo-adviser">Echo Adviser</a> consults a stronger model when needed.',
    },
    {
      title: 'Private, with no account',
      body: 'No EchoFlow account, backend or telemetry. Chats and keys stay on your device, and <a href="/spend-tracking">Spend tracking</a> shows what each key cost. The app is <a href="/open-source">MIT-licensed</a> too.',
    },
  ],
  theirStrengths: [
    'A serious platform for autonomous software development, running agents against real repositories in sandboxes',
    'Works with third-party coding agents and any LLM, with team features such as SSO, RBAC and budgeting on paid plans',
    'Self-hosting so code stays inside your own infrastructure',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want agent-style research, browsing and data extraction on your Android phone with no setup. It is not a coding agent.',
  chooseThem:
    'Choose <strong>OpenHands</strong> if you are a developer who wants agents to edit code, run tests and open pull requests in a sandbox you control.',
  faqs: [
    {
      question: 'Is OpenHands free?',
      answer: 'The open-source version is free and MIT-licensed; you pay your LLM provider for usage. Teams is $500/month with 10 users, as listed in December 2026. EchoFlow is also free.',
    },
    {
      question: 'Can EchoFlow write and run code like OpenHands?',
      answer: 'No. EchoFlow is not a coding-agent platform. It can chat about code and build Artifacts, but it does not run agents against your repositories.',
    },
    {
      question: 'Does OpenHands work on Android?',
      answer: 'Its repository does not mention a mobile app. You run it on a computer or server and open its web interface. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I use my own LLM key in EchoFlow?',
      answer: 'Yes. Connect OpenAI, Anthropic, Gemini, xAI, Mistral, OpenRouter and others, or run a model on the device.',
    },
  ],
  sources: [
    { label: 'OpenHands on GitHub', url: 'https://github.com/OpenHands/OpenHands' },
    { label: 'OpenHands pricing', url: 'https://www.openhands.dev/pricing' },
  ],
  related: [
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Browser Flow', href: '/browser-flow' },
    { label: 'Data Agent', href: '/data-agent' },
  ],
};

export default entry;
