import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'elicit',
  name: 'Elicit',
  maker: 'Elicit',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Elicit Alternative for Android — General Research and Document Chat | EchoFlow',
    description:
      'EchoFlow vs Elicit: pricing, scholarly search versus general Deep Research, document chat and Android support compared. A free option for everyday research on your phone.',
    primaryKeyword: 'Elicit alternative',
    secondaryKeywords: ['Elicit alternative free', 'Elicit vs EchoFlow', 'Elicit pricing', 'Elicit AI alternative Android'],
  },
  heading: 'Elicit alternative for Android',
  lead: 'Elicit is built for systematic literature review across academic papers. EchoFlow is a general-purpose Android app for cited research, document chat and multi-model answers, with your own keys.',
  overview: [
    '<strong>Elicit</strong> is an AI research assistant for scientific literature. Its site describes unlimited search across more than 138 million papers, a Research Agent, Research Reports, data extraction into tables and systematic literature review workflows.',
    'Be clear about the difference: Elicit searches scholarly databases, and EchoFlow does not. An <strong>Elicit alternative</strong> makes sense if your research is broader than papers, you want to work from your phone, or you do not need a paid research plan.',
  ],
  pricing:
    'Elicit plans, from elicit.com/pricing in December 2026: Basic is free with limited agent and report usage. Pro is $49 per user/month billed annually ($588/year). Scale is $229 per user/month billed annually ($2,748/year). Enterprise is custom priced.',
  platforms: 'Web; mobile apps not mentioned on its pricing page',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free Basic; Pro $49/user/month billed annually' },
    { label: 'Source material', echoflow: 'The open web via EchoCrawl, Exa, Parallel or Firecrawl', competitor: 'Scholarly index of 138M+ papers' },
    { label: 'Literature review', echoflow: 'Not a systematic-review tool', competitor: 'Screening, extraction and review workflows' },
    { label: 'Cited reports', echoflow: 'Deep Research with links to sources', competitor: 'Research Reports from papers' },
    { label: 'Your documents', echoflow: 'Chat with files in Projects, EchoOCR for scans', competitor: 'Upload papers for custom extraction (Pro)' },
    { label: 'Models', echoflow: 'Your choice of provider, plus on-device', competitor: 'Elicit chooses the models' },
    { label: 'Account', echoflow: 'None; data stays on the device', competitor: 'Account required' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Proprietary' },
  ],
  advantages: [
    {
      title: 'Research on any topic, not only papers',
      body: '<a href="/deep-research">Deep Research</a> searches the open web and returns a cited report, which suits news, products, regulations, travel and technical questions as well as background reading on a subject.',
    },
    {
      title: 'Free, with nothing to renew',
      body: 'EchoFlow has no plan. You pay model and search providers directly, and the <a href="/spend-tracking">Spend ledger</a> shows the cost of each key. Elicit’s paid tiers start at $49 per user per month.',
    },
    {
      title: 'Chat with your own documents',
      body: 'Keep PDFs and notes in <a href="/projects">Projects</a> and ask questions across them. <a href="/ocr">EchoOCR</a> reads scans and photos, and <a href="/documents">document chat</a> works with whichever model you choose.',
    },
    {
      title: 'Built for the phone',
      body: 'Start a report, lock the screen and get notified when it finishes. Use <a href="/voice-mode">voice</a> to ask questions and <a href="/scheduled-tasks">scheduled tasks</a> to repeat a search each week.',
    },
    {
      title: 'Your data stays on the device',
      body: 'No EchoFlow account, backend or telemetry. Chats and keys are stored on your phone, and the code is <a href="/open-source">open source</a>.',
    },
  ],
  theirStrengths: [
    'Searches a large scholarly index and is designed for systematic reviews, screening and structured data extraction',
    'Extracts data from papers into tables with explanations for answers',
    'Team features, an admin panel and an API on higher plans',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want general-purpose cited research and document chat on an Android phone, for free, with your own keys.',
  chooseThem:
    'Choose <strong>Elicit</strong> if you run literature reviews, need to screen and extract data from academic papers, or work in a research team.',
  faqs: [
    {
      question: 'Is Elicit free?',
      answer: 'There is a free Basic plan with limited use of the Research Agent and Reports. Pro is $49 per user per month billed annually, as listed in December 2026. EchoFlow is free; you pay only the providers you connect.',
    },
    {
      question: 'Can EchoFlow search academic papers like Elicit?',
      answer: 'Not as a dedicated scholarly index. Deep Research searches the open web, which can include publisher and repository pages, but it does not replace a systematic review tool.',
    },
    {
      question: 'Does Elicit have an Android app?',
      answer: 'Its pricing page does not mention mobile apps. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I chat with a PDF in EchoFlow?',
      answer: 'Yes. Add files to a project or chat, and use EchoOCR for scanned pages. Answers come from the model you choose.',
    },
  ],
  sources: [
    { label: 'Elicit pricing', url: 'https://elicit.com/pricing' },
    { label: 'Elicit', url: 'https://elicit.com' },
  ],
  related: [
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Documents', href: '/documents' },
    { label: 'Projects', href: '/projects' },
  ],
};

export default entry;
