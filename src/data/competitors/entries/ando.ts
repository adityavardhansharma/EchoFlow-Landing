import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'ando',
  name: 'Ando',
  maker: 'Asari, Inc.',
  category: 'multi-agent',
  verified: 'December 2026',
  seo: {
    title: 'Ando Alternative for Android — Personal, Local-First & Open Source | EchoFlow',
    description:
      'EchoFlow vs Ando on Android: personal BYOK AI, on-device offline models and zero accounts versus Ando’s hosted team messenger for humans and agents.',
    primaryKeyword: 'Ando alternative',
    secondaryKeywords: ['Ando alternative Android', 'Ando vs EchoFlow', 'Ando pricing', 'multi-agent AI app Android'],
  },
  heading: 'Ando alternative for Android',
  lead: 'Ando is a hosted team messaging platform where AI agents join channels alongside colleagues. EchoFlow is a personal, open-source Android app for multi-model and agent work with no account or workspace server.',
  overview: [
    '<strong>Ando</strong> (built by Asari, Inc.) is a Slack-style team messenger designed for humans and AI agents to work together in channels, direct messages, threads and audio calls called Jams. Teams can run Ando’s built-in cloud agents or connect external agents such as Claude Code, Codex and Grok Bot via OAuth or MCP, alongside a shared Wiki and Slack sync.',
    'If you are an individual on Android rather than a company replacing Slack, an <strong>Ando alternative</strong> makes sense when you want multi-model answers, research and browser agents on your phone without creating a workspace account, paying per seat or routing chats through a hosted messaging server.',
  ],
  pricing:
    'From ando.so/pricing in December 2026: Free ($0 forever, unlimited human and agent seats, 500 shared workspace credits/month for Ando agents, 20 Jam transcripts/month), Pro at $7.25/person/month billed yearly ($8.75/month billed monthly; 500 credits/person/month shared, unlimited Jams, two-way Slack sync), and Business at $15/person/month billed yearly ($18/month billed monthly; 1,200 credits/person/month, SSO, audit trail). External agents on their own subscriptions do not take seats or credits.',
  platforms: 'macOS, Windows, Linux, web, iOS and Android',
  rows: [
    { label: 'Focus', echoflow: 'Personal multi-model and agent app', competitor: 'Team messaging platform for humans and agents' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free tier; Pro $7.25–$8.75/user/mo; Business $15–$18/user/mo' },
    { label: 'Account required', echoflow: 'No account, backend or telemetry', competitor: 'Work email account and hosted cloud workspace' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Proprietary' },
    { label: 'On-device models', echoflow: 'Offline LiteRT-LM, MediaPipe and GGUF models', competitor: 'Not offered; cloud or external machine agents' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Agents collaborate in channels and Rooms' },
    { label: 'Research & browsing', echoflow: 'Deep Research, free EchoCrawl, Browser Flow (beta), Data Agent', competitor: 'Via connected agents and integrations (GitHub, Linear, Notion)' },
    { label: 'Android features', echoflow: 'Native Kotlin/Compose, home-screen widgets, system-wide dictation', competitor: 'Android mobile client for workspace chat and Jams' },
  ],
  advantages: [
    {
      title: 'Private by default, with no workspace account',
      body: 'Ando stores team channels, transcripts and wikis on its hosted cloud service. EchoFlow has no account, no backend and no telemetry: your chats, projects and API keys stay on your phone. Read more on <a href="/privacy">Privacy</a>.',
    },
    {
      title: 'No per-seat plans or workspace credits',
      body: 'You never pay seat fees or manage shared credit pools. Connect OpenRouter, OpenAI, Anthropic, Gemini, xAI or other <a href="/providers">BYOK providers</a> directly at their own rates, and track costs locally with <a href="/spend-tracking">Spend tracking</a>.',
    },
    {
      title: 'Runs models offline on Android',
      body: 'EchoFlow downloads and runs <a href="/local-models">on-device models</a> with LiteRT-LM, MediaPipe and llama.cpp so you can chat with no signal at all. Ando relies on cloud workspaces and external agents.',
    },
    {
      title: 'Built-in multi-model synthesis and research tools',
      body: 'Instead of coordinating separate external bots, <a href="/echo-fusion">Echo Fusion</a> combines answers from two to eight models with a judge, <a href="/echo-adviser">Echo Adviser</a> consults a stronger model on demand, and <a href="/deep-research">Deep Research</a> produces cited reports in the background.',
    },
    {
      title: 'Native Android workflows beyond chat',
      body: 'EchoFlow includes <a href="/voice-mode">live voice calls</a>, <a href="/dictation">system-wide dictation</a> into any Android app, <a href="/home-screen-widgets">home-screen widgets</a>, <a href="/browser-flow">Browser Flow</a> (beta) and <a href="/scheduled-tasks">scheduled tasks</a>, all under an <a href="/open-source">MIT licence</a>.',
    },
  ],
  theirStrengths: [
    'Full Slack-style team messaging with channels, threads, Bridges between companies and live transcribed Jams',
    'Connects external coding and work agents such as Claude Code, Codex and Grok Bot into shared team channels',
    'Desktop, web and iOS apps alongside Android, with SOC 2 Type II compliance and SSO on Business',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a private, open-source Android app for your own multi-model chat, Deep Research, voice and offline AI without setting up a team workspace.',
  chooseThem:
    'Choose <strong>Ando</strong> if you want a hosted team chat platform where colleagues and external coding agents collaborate in shared channels across desktop, web and mobile.',
  faqs: [
    {
      question: 'Is Ando free to use?',
      answer: 'Ando has a Free plan with unlimited human and agent seats and 500 shared monthly credits for Ando’s built-in agents, plus Pro ($7.25/person/month billed yearly) and Business ($15/person/month billed yearly) plans as of December 2026. EchoFlow is free and MIT-licensed; you only pay your chosen API providers.',
    },
    {
      question: 'Does Ando have an Android app?',
      answer: 'Yes. Ando offers an Android app on Google Play alongside iOS, desktop and web apps. EchoFlow is built exclusively as a native Android app with offline models, widgets and system-wide dictation.',
    },
    {
      question: 'Does EchoFlow support team channels or group chats with colleagues?',
      answer: 'No. EchoFlow is a personal Android app with no cloud sync or multi-human team workspaces. If you need shared company channels, Ando is built for that.',
    },
    {
      question: 'Can I use Claude, OpenAI or Gemini in EchoFlow like in Ando?',
      answer: 'Yes. You can connect your own Anthropic, OpenAI, Google Gemini, OpenRouter and other provider keys directly in EchoFlow, or run models locally on your phone.',
    },
  ],
  sources: [
    { label: 'Ando pricing', url: 'https://www.ando.so/pricing' },
    { label: 'Ando features', url: 'https://www.ando.so/features' },
    { label: 'Ando documentation', url: 'https://docs.ando.so/docs/welcome' },
    { label: 'Ando on Google Play', url: 'https://play.google.com/store/apps/details?id=so.ando.mobile' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
