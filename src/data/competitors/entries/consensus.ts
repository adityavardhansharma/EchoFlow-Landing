import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'consensus',
  name: 'Consensus',
  maker: 'Consensus',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Consensus Alternative for Android — Free Cited Research and Document Chat | EchoFlow',
    description:
      'EchoFlow vs Consensus: pricing, academic paper search versus general Deep Research, and Android support compared. A free option for everyday cited research on your phone.',
    primaryKeyword: 'Consensus alternative',
    secondaryKeywords: ['Consensus AI alternative', 'Consensus vs EchoFlow', 'Consensus pricing', 'Consensus alternative Android'],
  },
  heading: 'Consensus alternative for Android',
  lead: 'Consensus searches peer-reviewed papers and summarises what they say. EchoFlow is a general-purpose Android app for cited web research and document chat, with your own keys.',
  overview: [
    '<strong>Consensus</strong> is an AI search tool for scholarly literature. You ask a question and it finds relevant papers, summarises findings and cites each claim. Its help centre lists a research agent, paper search, data extraction, and API and MCP access.',
    'Consensus searches scholarly databases and EchoFlow does not. A <strong>Consensus alternative</strong> makes sense if your questions go beyond published studies, if you want a phone-first tool, or if you prefer not to pay for a research subscription.',
  ],
  pricing:
    'Consensus plans, from its help centre in December 2026: Free ($0, limited usage); Pro at $20/month or $144/year billed annually; Deep at $65/month or $540/year billed annually. Teams are priced by team size and Enterprise by quote.',
  platforms: 'Web; mobile apps not mentioned on its pricing page',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free tier; Pro $20/month; Deep $65/month' },
    { label: 'Source material', echoflow: 'The open web via EchoCrawl, Exa, Parallel or Firecrawl', competitor: 'Peer-reviewed scholarly papers' },
    { label: 'Academic depth', echoflow: 'General cited reports, not a paper database', competitor: 'Purpose-built for studies and findings' },
    { label: 'Cited reports', echoflow: 'Background Deep Research with source links', competitor: 'Research agent and deep reviews with citations' },
    { label: 'Your documents', echoflow: 'Files in Projects, EchoOCR for scans', competitor: 'Upload research PDFs into collections' },
    { label: 'Models', echoflow: 'Your choice of provider, plus on-device', competitor: 'Chosen by Consensus' },
    { label: 'Account', echoflow: 'None; data stays on the device', competitor: 'Free account needed to save work' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Proprietary' },
  ],
  advantages: [
    {
      title: 'Cited research beyond academia',
      body: '<a href="/deep-research">Deep Research</a> works on the open web, so it handles products, policy, news, local questions and technical topics that scholarly search is not designed for.',
    },
    {
      title: 'No plan or usage allowance',
      body: 'EchoFlow is free and has no monthly allowance of its own. You pay providers per token, and see the cost of each key in the <a href="/spend-tracking">Spend ledger</a>. Consensus ties deeper reviews to Pro and Deep plans.',
    },
    {
      title: 'Choose the model and the search source',
      body: 'Run research with the model you trust from <a href="/providers">your providers</a>, using free <a href="/free-web-search">EchoCrawl</a> or your own <a href="/web-search">search key</a>. Combine answers with <a href="/echo-fusion">Echo Fusion</a>.',
    },
    {
      title: 'Documents and research in one place',
      body: 'Keep papers, notes and instructions in <a href="/projects">Projects</a>, read scans with <a href="/ocr">EchoOCR</a> and turn results into versioned <a href="/artifacts">Artifacts</a>.',
    },
    {
      title: 'Built for Android and private by default',
      body: 'Native app, no EchoFlow account or telemetry, chats and keys stored on the device, and <a href="/open-source">MIT-licensed source</a> on GitHub.',
    },
  ],
  theirStrengths: [
    'A large index of peer-reviewed papers with summaries of study findings, which EchoFlow does not have',
    'Evidence-focused features designed for researchers, students and clinicians',
    'API and MCP access so its paper search can be used inside other AI tools',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want free, general-purpose cited research and document chat on an Android phone.',
  chooseThem:
    'Choose <strong>Consensus</strong> if your question is “what does the published research say?” and you need results drawn from scholarly papers.',
  faqs: [
    {
      question: 'Is Consensus free?',
      answer: 'It has a free tier with limited usage. Paid plans were Pro at $20/month ($144/year billed annually) and Deep at $65/month ($540/year) in December 2026. EchoFlow is free; you pay only the providers you use.',
    },
    {
      question: 'Can EchoFlow replace Consensus for finding papers?',
      answer: 'Not fully. EchoFlow has no scholarly paper index. Deep Research searches the web and can cite publisher or repository pages, but for literature searches Consensus is the specialist.',
    },
    {
      question: 'Does Consensus have an Android app?',
      answer: 'Its pricing page does not mention mobile apps. EchoFlow is a native Android app.',
    },
    {
      question: 'Can I upload PDFs to EchoFlow?',
      answer: 'Yes. Add files to a project or chat and ask questions with the model of your choice. EchoOCR handles scanned pages.',
    },
  ],
  sources: [
    { label: 'Consensus subscription plans', url: 'https://help.consensus.app/en/articles/10087865-subscription-plans' },
    { label: 'Consensus pricing', url: 'https://consensus.app/pricing/' },
  ],
  related: [
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Documents', href: '/documents' },
    { label: 'Projects', href: '/projects' },
  ],
};

export default entry;
