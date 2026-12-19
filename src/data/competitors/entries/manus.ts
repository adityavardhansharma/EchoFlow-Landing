import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'manus',
  name: 'Manus',
  maker: 'Manus (Butterfly Effect)',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Manus Alternative for Android — Agents Without Credits or an Account | EchoFlow',
    description:
      'EchoFlow vs Manus: Free and Pro credit plans compared with a free, open-source Android app for research, browser automation and agents that use your own API keys.',
    primaryKeyword: 'Manus alternative',
    secondaryKeywords: ['Manus vs EchoFlow', 'Manus pricing', 'Manus AI alternative Android', 'autonomous AI agent app'],
  },
  heading: 'Manus alternative for Android',
  lead: 'Manus is a general AI agent that works in a cloud computer and bills in credits. EchoFlow runs agents, research and browser automation from Android on your own keys.',
  overview: [
    '<strong>Manus</strong> is a general AI agent that plans a task, works on its own cloud computer and delivers finished videos, slides, documents, websites and apps. Its Android app on Google Play has 10M+ downloads and about a 4.6 rating, and it keeps working after you close the app.',
    'A <strong>Manus alternative</strong> fits you if you want agent-style help without a credit balance, or prefer to control the model and keep data on your phone. EchoFlow offers <a href="/echo-agents">Echo Agents</a>, <a href="/browser-flow">Browser Flow</a>, <a href="/deep-research">Deep Research</a> and <a href="/scheduled-tasks">scheduled tasks</a>.',
  ],
  pricing:
    'Manus’s Help Center lists Free ($0, 300 daily credits, 1 concurrent task), Pro from $20/month (about 17% off billed annually, from 4,000 credits, 20 concurrent tasks), a second Pro tier from $40/month (from 8,000 credits) and Team plans. Third-party trackers also list a $200/month tier with 40,000 credits, which I could not confirm from Manus itself. Credits per task are not published. Prices from manus.im, December 2026.',
  platforms: 'Web, iOS, Android, Chrome extension',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free; Pro from $20/mo; higher credit tiers; Team' },
    { label: 'Billing model', echoflow: 'Per-token provider prices, tracked in Spend', competitor: 'Credits per task; amount not published' },
    { label: 'Account', echoflow: 'No account; data on device', competitor: 'Manus account; tasks run in the cloud' },
    { label: 'Agent runs', echoflow: 'Echo Agents with search and fetch tools; Browser Flow', competitor: 'Autonomous agent on its own cloud computer' },
    { label: 'Research', echoflow: 'Deep Research with cited reports', competitor: 'Advanced and Wide Research on Pro' },
    { label: 'Builds apps and sites', echoflow: 'Artifacts: versioned documents and pages', competitor: 'Websites, apps, games and videos' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Needs internet' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'No credits, no surprise cost',
      body: 'Manus does not publish credits per task, so cost depends on what you ask. EchoFlow shows exactly what each key spent in the on-device <a href="/spend-tracking">Spend ledger</a>, and you can cap spending at the provider.',
    },
    {
      title: 'Choose the model behind the agent',
      body: '<a href="/echo-agents">Echo Agents</a> use a worker model you pick, <a href="/echo-adviser">Echo Adviser</a> consults a stronger one, and <a href="/echo-fusion">Echo Fusion</a> combines several. Manus decides which models it uses.',
    },
    {
      title: 'Your data stays on the phone',
      body: 'No EchoFlow account, backend or telemetry. Manus runs tasks on its own cloud computer, so your files and prompts go to its servers. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Approval before sensitive actions',
      body: '<a href="/browser-flow">Browser Flow</a> controls a live remote browser through your own Firecrawl key and asks you to approve sensitive steps. It is in beta.',
    },
    {
      title: 'Automation and offline use',
      body: '<a href="/scheduled-tasks">Scheduled tasks</a> run recurring or one-time prompts and notify you. On-device <a href="/local-models">local models</a> work with no connection.',
    },
    {
      title: 'Free and open source',
      body: 'EchoFlow is MIT-licensed on GitHub with no paid edition. See <a href="/open-source">open source</a>.',
    },
  ],
  theirStrengths: [
    'Builds finished outputs: slide decks, websites, apps, games and videos',
    'Runs tasks in the cloud and keeps going after you close the app',
    'Web, iOS and Chrome extension, plus team plans',
    'A free daily credit allowance to try it',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want research and agent tools on Android with your own keys, on-device privacy and no credits.',
  chooseThem:
    'Choose <strong>Manus</strong> if you want an autonomous cloud agent to build videos, websites or apps from a single prompt.',
  faqs: [
    {
      question: 'Is Manus free?',
      answer: 'Manus has a free plan with 300 daily credits and one concurrent task. Paid plans start at $20/month. EchoFlow is free, and you pay only the providers you connect.',
    },
    {
      question: 'Does Manus work on Android?',
      answer: 'Yes. Manus has an Android app on Google Play (10M+ downloads). EchoFlow is also a native Android app, with different strengths.',
    },
    {
      question: 'Can EchoFlow browse the web for me like Manus?',
      answer: 'Yes, in beta. Browser Flow controls a live remote browser using your Firecrawl key and asks you to approve sensitive steps.',
    },
    {
      question: 'Does EchoFlow build websites and apps?',
      answer: 'Not as an autonomous builder. EchoFlow creates versioned documents and pages with Artifacts. Manus is stronger for full website, app and game generation.',
    },
  ],
  sources: [
    { label: 'Manus membership pricing', url: 'https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus' },
    { label: 'Manus on Google Play', url: 'https://play.google.com/store/apps/details?id=tech.butterfly.app' },
    { label: 'Manus plans documentation', url: 'https://manus.im/docs/introduction/plans' },
  ],
  related: [
    { label: 'Echo Agents', href: '/echo-agents' },
    { label: 'Browser Flow', href: '/browser-flow' },
    { label: 'Genspark alternative', href: '/alternatives/genspark' },
  ],
};

export default entry;
