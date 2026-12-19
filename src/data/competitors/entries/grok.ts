import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'grok',
  name: 'Grok (xAI)',
  maker: 'xAI',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Grok Alternative for Android — Use Grok Models With Your Own xAI Key | EchoFlow',
    description:
      'EchoFlow vs the Grok app on Android: use xAI’s Grok models with your own API key next to Claude, GPT and Gemini, with no subscription tier. Pricing and features compared.',
    primaryKeyword: 'Grok alternative',
    secondaryKeywords: ['Grok alternative Android', 'Grok vs EchoFlow', 'Grok pricing', 'use Grok API key Android'],
  },
  heading: 'Grok alternative for Android',
  lead: 'Grok is xAI’s assistant, sold as part of an X subscription. EchoFlow lets you use Grok models with your own xAI key, next to models from every other provider.',
  overview: [
    '<strong>Grok</strong> is xAI’s AI assistant, available on the web and in mobile apps. It is now sold through a single subscription that bundles Grok, Grok Build and X benefits, with a free tier and paid Plus, Premium, Super and Ultra plans.',
    'EchoFlow is not a competitor to xAI’s models, since it can use them. Add an xAI key (see the <a href="/providers/xai-grok">xAI Grok provider page</a>) and use Grok alongside Claude, GPT, Gemini and others. A <strong>Grok alternative</strong> makes sense if you want that choice without a bundled subscription.',
  ],
  pricing:
    'Published plans: Free ($0, limited), Plus $8/month, Premium $30/month, Super $100/month and Ultra $200/month, with lower yearly prices (Plus $80/year). Prices exclude tax. Plus includes Grok chat, image generation and API access; video generation starts at Premium. Prices from grok.com/pricing, December 2026.',
  platforms: 'Web and mobile apps including Android',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free tier; paid plans $8–$200/month' },
    { label: 'Grok models', echoflow: 'Yes, with your xAI API key', competitor: 'Yes, native' },
    { label: 'Other models', echoflow: 'OpenAI, Anthropic, Gemini, Mistral, OpenRouter and more', competitor: 'Grok models' },
    { label: 'Usage limits', echoflow: 'Your API provider’s limits', competitor: 'Usage multiples by plan' },
    { label: 'On-device models', echoflow: 'Offline chat', competitor: 'Not offered' },
    { label: 'Chat storage', echoflow: 'On your device', competitor: 'Tied to your account' },
    { label: 'Research and tools', echoflow: 'Deep Research, Browser Flow, Data Agent', competitor: 'Built-in tools by plan' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
  ],
  advantages: [
    {
      title: 'Grok and every other model in one app',
      body: 'Add your xAI key and use Grok next to OpenAI, Anthropic, Gemini and <a href="/openrouter">hundreds of OpenRouter models</a>. See <a href="/providers/xai-grok">xAI Grok</a> and <a href="/providers">all providers</a>.',
    },
    {
      title: 'Pay for tokens, not a tier',
      body: 'API usage is billed per token by xAI. The <a href="/spend-tracking">Spend ledger</a> shows what each key cost, with no bundled X subscription.',
    },
    {
      title: 'Compare models side by side',
      body: '<a href="/echo-fusion">Echo Fusion</a> asks 2–8 models and combines the answers, so Grok can sit beside other models.',
    },
    {
      title: 'Local storage and offline chat',
      body: 'No account, backend or telemetry. Chats and keys stay on the phone, and <a href="/local-models">on-device models</a> work offline.',
    },
    {
      title: 'Open source',
      body: 'All of EchoFlow is MIT-licensed on <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'Direct access to the newest Grok features, such as video generation, as soon as xAI ships them',
    'X integration and a bundled subscription with Grok Build',
    'No API key to manage',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want Grok models and others in one Android app, billed per use by providers.',
  chooseThem:
    'Choose <strong>Grok</strong> if you want xAI’s own app, X integration and a single bundled subscription.',
  faqs: [
    {
      question: 'Is Grok free?',
      answer: 'Grok has a free tier with limited usage. Paid plans start at $8/month (Plus) and go up to $200/month (Ultra).',
    },
    {
      question: 'Can I use my Grok (xAI) API key in EchoFlow?',
      answer: 'Yes. Add an xAI API key in EchoFlow to use Grok models alongside other providers. A Grok app subscription is separate from an API key.',
    },
    {
      question: 'Does EchoFlow include Grok-only features like video generation?',
      answer: 'EchoFlow supports image and video generation via OpenRouter, but it cannot mirror every feature in xAI’s own app.',
    },
    {
      question: 'Does Grok work on Android?',
      answer: 'xAI’s help centre describes an Android app with Google Play subscriptions. EchoFlow is Android only.',
    },
  ],
  sources: [
    { label: 'Grok pricing', url: 'https://grok.com/pricing' },
    { label: 'Grok help: pricing and plans', url: 'https://grok.com/help/account-and-billing/pricing' },
    { label: 'xAI docs: pricing', url: 'https://docs.grok.com/x-subscription/pricing' },
  ],
  related: [
    { label: 'xAI Grok provider', href: '/providers/xai-grok' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
  ],
};

export default entry;
