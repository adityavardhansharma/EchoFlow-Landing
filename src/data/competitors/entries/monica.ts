import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'monica',
  name: 'Monica AI',
  maker: 'Butterfly Effect',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Monica AI Alternative for Android — Free, Open-Source, Your Own Keys | EchoFlow',
    description:
      'EchoFlow vs Monica AI on Android: pricing, model access, credits, Deep Research, privacy and open source compared. See why a free BYOK app can beat a credit-based subscription.',
    primaryKeyword: 'Monica AI alternative',
    secondaryKeywords: ['Monica AI alternative Android', 'Monica vs EchoFlow', 'Monica AI pricing', 'free Monica AI alternative'],
  },
  heading: 'Monica AI alternative for Android',
  lead: 'Monica bundles several models behind a subscription with credits. EchoFlow lets you connect the providers directly and pay only for what you use.',
  overview: [
    '<strong>Monica</strong> is an all-in-one AI assistant that runs as a browser extension, on the web, on desktop and on mobile. It offers chat with several models, web search, writing and translation tools, summaries, ChatPDF, image and video generation, and an agent for research and slides.',
    'A <strong>Monica AI alternative</strong> makes sense on Android if you would rather use your own provider keys than daily limits and credits, and want the app to be open source and keep chats on the device.',
  ],
  pricing:
    'Monica has a free plan (40 basic-model uses a day). Paid plans shown on monica.im: Pro at US$8.3/month and Max at US$16.6/month (a flash-sale price), both billed yearly, and Ultra at US$82.9/month billed yearly. Pro includes 200 advanced-model queries a month; credits are used for agent features. Prices from monica.im, December 2026.',
  platforms: 'Web, browser extension, Windows, macOS, iOS and Android',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free plan; paid plans from US$8.3/month billed yearly' },
    { label: 'Usage limits', echoflow: 'Whatever your provider allows', competitor: 'Daily and monthly query limits, plus Advanced Credits' },
    { label: 'Models', echoflow: 'Any provider, OpenRouter or on-device', competitor: 'A set of models Monica selects' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Not stated' },
    { label: 'Accounts', echoflow: 'No EchoFlow account', competitor: 'Sign-in needed to subscribe' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Not a core feature' },
    { label: 'Agents', echoflow: 'Deep Research, Browser Flow, Data Agent, Echo Agents', competitor: 'Deep Research, slides, Browser Operator (use credits)' },
    { label: 'Browser extension', echoflow: 'None', competitor: 'Yes' },
  ],
  advantages: [
    {
      title: 'No credits or query caps from us',
      body: 'Monica meters usage in queries and Advanced Credits. EchoFlow adds no limits of its own: you pay <a href="/providers">your providers</a> at their prices, and the <a href="/spend-tracking">Spend ledger</a> shows each key’s cost.',
    },
    {
      title: 'Any model, not a fixed list',
      body: 'Use OpenAI, Anthropic, Gemini, xAI, Mistral or hundreds of models through <a href="/openrouter">OpenRouter</a>, and compare answers with <a href="/echo-fusion">Echo Fusion</a>.',
    },
    {
      title: 'Free and fully open source',
      body: 'EchoFlow has no paid tier, and all of it is MIT-licensed on <a href="/open-source">GitHub</a>.',
    },
    {
      title: 'Private by design',
      body: 'No account, backend or telemetry. Chats and keys stay on the phone. Run <a href="/local-models">on-device models</a> and nothing leaves it.',
    },
    {
      title: 'Agents without a credit meter',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/browser-flow">Browser Flow</a> and <a href="/data-agent">Data Agent</a> use your own keys, so cost follows the tokens and tools you choose.',
    },
  ],
  theirStrengths: [
    'A browser extension for summarising and translating pages as you read',
    'Desktop and iOS apps alongside Android',
    'Slide creation and ChatPDF in one subscription',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want your own keys, no credits, on-device models and an open-source app on Android.',
  chooseThem:
    'Choose <strong>Monica</strong> if you want a browser extension and cross-device assistant in one managed subscription.',
  faqs: [
    {
      question: 'Is Monica AI free?',
      answer: 'Monica has a free plan with 40 basic-model uses a day and limited trials of other features. Advanced models and agent features need a paid plan.',
    },
    {
      question: 'Does Monica work on Android?',
      answer: 'Monica lists Android among its platforms, alongside web, desktop, iOS and a browser extension. EchoFlow is Android only.',
    },
    {
      question: 'Is EchoFlow cheaper than Monica?',
      answer: 'The app is free. What you spend depends on the models you call; light use of low-cost models can cost far less than a subscription, and heavy use of premium models may not. On-device models cost nothing.',
    },
    {
      question: 'Can I compare several models like in Monica?',
      answer: 'Yes. Echo Fusion sends one prompt to 2–8 models and has a judge model combine the answers. It needs an OpenRouter key.',
    },
  ],
  sources: [
    { label: 'Monica pricing', url: 'https://monica.im/en/pricing' },
    { label: 'Monica home', url: 'https://monica.im' },
  ],
  related: [
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Deep Research', href: '/deep-research' },
  ],
};

export default entry;
