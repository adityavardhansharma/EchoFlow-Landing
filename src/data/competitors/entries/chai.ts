import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'chai',
  name: 'Chai',
  maker: 'Chai Research',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Chai AI Alternative for Android — A General Assistant With Your Own Keys | EchoFlow',
    description:
      'EchoFlow vs Chai AI on Android: character chat versus a general-purpose assistant. Pricing, models, privacy and open source compared, with no weekly plans or ads.',
    primaryKeyword: 'Chai AI alternative',
    secondaryKeywords: ['Chai alternative Android', 'Chai vs EchoFlow', 'Chai AI pricing', 'Chai AI free alternative'],
  },
  heading: 'Chai AI alternative for Android',
  lead: 'Chai is a social platform for chatting with AI characters. EchoFlow is a general assistant that uses models you choose and keeps your chats on your phone.',
  overview: [
    '<strong>Chai AI</strong> is a social AI platform where people create and share AI characters, with over 25 million characters according to its FAQ. It runs its own language models and has a free tier, with a Pro subscription for faster replies and more advanced models. Its FAQ describes the website and the app as separate platforms.',
    'EchoFlow is not a character or companion app. It is a general assistant for writing, research, coding and voice, with custom instructions per <a href="/projects">Project</a>. A <strong>Chai AI alternative</strong> makes sense if you want a tool for work and learning rather than character chat.',
  ],
  pricing:
    'Chai is free to start. Chai AI Pro on the web: a 24-hour free trial, then $159.99/year or $9.99/week. A CHAI MAX add-on is $90/month, or $0.66 per 1,000 tokens generated. App-store prices may differ from the website. Prices from chai-ai.com, December 2026.',
  platforms: 'Web, plus a separate mobile app (check the vendor for current availability)',
  rows: [
    { label: 'Main purpose', echoflow: 'General assistant', competitor: 'Chatting with AI characters' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free to start; Pro $9.99/week or $159.99/year' },
    { label: 'Models', echoflow: 'Your choice, including on-device', competitor: 'Chai’s in-house models' },
    { label: 'Ads', echoflow: 'None', competitor: 'Pro removes ads' },
    { label: 'Account', echoflow: 'No EchoFlow account', competitor: 'Sign-in with Google' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Not offered' },
    { label: 'Research and tools', echoflow: 'Deep Research, search, documents, images', competitor: 'Not a core feature' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
  ],
  advantages: [
    {
      title: 'Predictable cost',
      body: 'No weekly plans and no per-token add-on from us. Pay your <a href="/providers">chosen provider</a> directly, see the total in <a href="/spend-tracking">Spend</a>, or use <a href="/local-models">on-device models</a> for free.',
    },
    {
      title: 'Models you can choose',
      body: 'Connect OpenAI, Anthropic, Gemini, xAI and more, or <a href="/openrouter">OpenRouter</a>. You are not tied to one in-house model.',
    },
    {
      title: 'Built for tasks, not just chat',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/documents">document chat</a>, <a href="/artifacts">Artifacts</a> and <a href="/voice-mode">voice calls</a> cover study, work and everyday questions.',
    },
    {
      title: 'Private and ad-free',
      body: 'No ads, no account, no telemetry. Chats are stored on your device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Open source',
      body: 'Read or build the whole app from <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'An enormous library of user-made characters',
    'Models tuned for expressive, creative conversation',
    'A social platform for sharing characters',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a practical assistant with your own keys, no ads and on-device storage.',
  chooseThem:
    'Choose <strong>Chai</strong> if you mainly want to chat with and create AI characters.',
  faqs: [
    {
      question: 'Is Chai AI free?',
      answer: 'It is free to start. Pro adds faster responses, no ads and more advanced models, starting with a 24-hour trial on the website.',
    },
    {
      question: 'How much does Chai AI cost?',
      answer: 'On chai-ai.com, Pro is $9.99 a week or $159.99 a year. CHAI MAX is an add-on for heavy users. Check the vendor for app-store prices.',
    },
    {
      question: 'Is EchoFlow a Chai replacement?',
      answer: 'Only if you want a general assistant. EchoFlow has no character library or companion features. It offers voice mode and custom instructions for a general-purpose helper.',
    },
    {
      question: 'Does EchoFlow have ads or weekly billing?',
      answer: 'No. EchoFlow is free with no ads. You pay model providers directly, or nothing with on-device models.',
    },
  ],
  sources: [
    { label: 'Chai pricing', url: 'https://www.chai-ai.com/pricing' },
    { label: 'Chai FAQ', url: 'https://www.chai-ai.com/faq' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
