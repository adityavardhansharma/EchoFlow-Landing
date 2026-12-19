import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'perplexity',
  name: 'Perplexity',
  maker: 'Perplexity AI',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Perplexity Alternative for Android — Cited Research, Your Own Keys, No Subscription | EchoFlow',
    description:
      'EchoFlow vs Perplexity on Android: Free, Pro and Max pricing compared with free web search, cited Deep Research, on-device models and your own API keys. See how EchoFlow differs.',
    primaryKeyword: 'Perplexity alternative Android',
    secondaryKeywords: ['Perplexity vs EchoFlow', 'Perplexity pricing', 'Perplexity Pro alternative', 'AI research app Android'],
  },
  heading: 'Perplexity alternative for Android',
  lead: 'Perplexity is an answer engine with citations on every reply. EchoFlow gives Android users cited Deep Research and free web search too, with the model and the bill in your hands.',
  overview: [
    '<strong>Perplexity</strong> is an AI search product: you ask a question and get an answer with inline citations. It has a free tier, a Pro plan and a Max plan, and its Android app (100M+ downloads on Google Play) offers voice, Pro Search, a Library of past threads and a Wear OS companion. Pro and Max add Perplexity Computer, deep research and a choice between models from OpenAI, Anthropic, Google and others.',
    'A <strong>Perplexity alternative for Android</strong> makes sense if you want research answers without a subscription tier deciding how many searches you get, or you want to pick the model and search provider yourself. EchoFlow is a free, open-source Android app where you bring your own keys, run models on the phone, and use <a href="/deep-research">Deep Research</a> for background, cited reports.',
  ],
  pricing:
    'Perplexity lists Free ($0), Pro at US$17/month when billed annually, and Max at US$167/month when billed annually (the Max help page gives US$200/month or US$2,000/year). Pro adds Computer access, deep research and model selection; Max adds the highest usage limits, 10,000 monthly Computer credits and early access to new features. Education Pro is US$10/month with verification. I could not confirm a published month-to-month Pro price. Prices from perplexity.ai and its Help Center, December 2026.',
  platforms: 'Web, iOS, Android, Comet browser (desktop), Wear OS',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free, Pro (US$17/mo billed annually), Max (US$167/mo billed annually)' },
    { label: 'Account', echoflow: 'No account; data stays on device', competitor: 'Perplexity account; history syncs across devices' },
    { label: 'Models', echoflow: 'Any model from OpenRouter, OpenAI, Anthropic, Gemini, xAI and more, or on-device', competitor: 'Perplexity selects models; Pro and Max can choose a preferred one' },
    { label: 'Web search', echoflow: 'Free EchoCrawl, or Exa, Parallel, Firecrawl, OpenRouter with your key', competitor: 'Perplexity’s own search, limited on Free' },
    { label: 'Deep research', echoflow: 'Background, multi-step, cited reports with your own model', competitor: 'Deep research on Pro and Max, with higher limits on Max' },
    { label: 'Offline', echoflow: 'On-device models chat with no connection', competitor: 'Needs internet' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Voice questions in the app' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
  ],
  advantages: [
    {
      title: 'Research without a usage tier',
      body: 'Perplexity’s free plan limits Pro searches and deep research sits behind Pro and Max. EchoFlow has no tiers: <a href="/deep-research">Deep Research</a> runs in the background, writes a cited report and you pay only the model and search providers you chose. The <a href="/free-web-search">free EchoCrawl search</a> needs no key.',
    },
    {
      title: 'You choose the model and the search',
      body: 'Perplexity orchestrates models for you and lets paid users pick one. In EchoFlow you can connect <a href="/providers">OpenAI, Anthropic, Google, xAI, Mistral, Groq</a> or <a href="/openrouter">OpenRouter</a>, choose among search engines, and compare answers with <a href="/echo-fusion">Echo Fusion</a>, which asks 2–8 models and has a judge combine them.',
    },
    {
      title: 'Private by design',
      body: 'EchoFlow has no account, backend or telemetry. Chats, settings and API keys are stored on the device, so your research history is not held by a vendor. Perplexity’s Google Play listing says it collects data such as location and personal info. See <a href="/privacy">how EchoFlow handles privacy</a>.',
    },
    {
      title: 'Works offline and on the phone',
      body: 'EchoFlow can download and run models on Android with LiteRT-LM, MediaPipe and llama.cpp, so you can <a href="/local-models">chat offline</a>. Perplexity is an online service.',
    },
    {
      title: 'Agents and automation on Android',
      body: '<a href="/browser-flow">Browser Flow</a> drives a live remote browser and asks before sensitive steps, <a href="/data-agent">Data Agent</a> extracts structured data, and <a href="/scheduled-tasks">scheduled tasks</a> run recurring prompts with notifications, all with your own keys.',
    },
    {
      title: 'Open source and free',
      body: 'All of EchoFlow is MIT-licensed on GitHub. There is no Pro or Max edition to upgrade to; see <a href="/open-source">open source</a>.',
    },
  ],
  theirStrengths: [
    'Citations on every answer by default, plus premium data sources such as PitchBook and Statista on paid plans',
    'Apps for iOS and the web, and the Comet browser, which EchoFlow does not have',
    'Zero setup: no API keys needed to start',
    'Perplexity Computer for long-running project work on paid plans',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you research on an Android phone and want free cited search, Deep Research, your choice of model and keys, and no account.',
  chooseThem:
    'Choose <strong>Perplexity</strong> if you want a managed answer engine across web, iOS and Android with premium data sources and no key management.',
  faqs: [
    {
      question: 'Is Perplexity free?',
      answer: 'Yes, Perplexity has a free tier with limited Pro searches and basic models. Pro and Max are paid; see the pricing above. EchoFlow is free with no paid tier, and you only pay the AI providers you connect.',
    },
    {
      question: 'Does Perplexity work on Android?',
      answer: 'Yes. The Perplexity app on Google Play is free, with in-app purchases for paid plans. EchoFlow is a separate native Android app that covers research with Deep Research and web search.',
    },
    {
      question: 'Can EchoFlow give cited answers like Perplexity?',
      answer: 'Yes. With web search turned on, EchoFlow answers using search results, and Deep Research produces multi-step reports with citations. EchoCrawl search is free, with a daily limit.',
    },
    {
      question: 'Can I use ChatGPT, Claude or Gemini models in EchoFlow?',
      answer: 'Yes, with your own API keys for OpenAI, Anthropic or Google, or through OpenRouter. An API key is separate from a consumer subscription.',
    },
  ],
  sources: [
    { label: 'Perplexity pricing', url: 'https://www.perplexity.ai/hub/pricing' },
    { label: 'Perplexity Max help article', url: 'https://www.perplexity.ai/help-center/en/articles/11680686-perplexity-max' },
    { label: 'Perplexity on Google Play', url: 'https://play.google.com/store/apps/details?id=ai.perplexity.app.android' },
  ],
  related: [
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Free web search', href: '/free-web-search' },
    { label: 'Genspark alternative', href: '/alternatives/genspark' },
  ],
};

export default entry;
