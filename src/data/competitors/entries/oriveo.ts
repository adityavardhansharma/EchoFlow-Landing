import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'oriveo',
  name: 'Oriveo',
  maker: 'Oriveo',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Oriveo Alternative for Android — Fully Open-Source Multi-Model Chat | EchoFlow',
    description:
      'EchoFlow vs Oriveo on Android: compare pricing, BYOK providers, on-device models, voice, memory and research in a free, fully MIT-licensed app with no account.',
    primaryKeyword: 'Oriveo alternative',
    secondaryKeywords: ['Oriveo alternative Android', 'Oriveo vs EchoFlow', 'Oriveo pricing', 'Oriveo multi-model AI chat'],
  },
  heading: 'Oriveo alternative for Android',
  lead: 'Oriveo is a multi-model chat app on iPhone, Android and web. EchoFlow is Android-only, fully open source and needs no account or hosted tier.',
  overview: [
    '<strong>Oriveo</strong> is a multi-model chat app for iPhone, Android and the web. It supports 15 official providers and any OpenAI-compatible endpoint, shows an estimated cost per reply, offers a second-opinion feature, notes, memory, voice, and an Agent that creates files such as slides and spreadsheets. Its community edition is AGPL-3.0.',
    'It overlaps with EchoFlow more than most. An <strong>Oriveo alternative</strong> makes sense if you want a native Android app with no account and sync layer, on-device models and richer research and multi-model tools.',
  ],
  pricing:
    'Oriveo has three ways to pay: Oriveo Free (no sign-in, daily allowance), Oriveo AI (prepaid balance at official list prices, no markup) and BYOK with your own key. Its site also mentions Pro and Lifetime plans for cloud sync, but exact prices are not on the pages we checked, so see the vendor. Checked on oriveoai.com, December 2026.',
  platforms: 'iPhone, iPad, Android (8+) and web; macOS in development',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free tier, prepaid AI balance, BYOK; Pro and Lifetime plans exist (see vendor)' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Community edition, AGPL-3.0' },
    { label: 'Account and sync', echoflow: 'No account or backend; data stays on the device', competitor: 'Works without an account; optional cloud sync' },
    { label: 'BYOK providers', echoflow: 'OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and more', competitor: '15 official providers plus OpenAI-compatible' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF on the phone', competitor: 'Cloud models; on-device speech recognition' },
    { label: 'Multi-model', echoflow: 'Echo Fusion (2–8 models and a judge), Echo Adviser, Echo Agents', competitor: 'Sequential second opinion from another model' },
    { label: 'Research', echoflow: 'Background Deep Research with cited reports', competitor: 'Web search with any model' },
    { label: 'Files and agents', echoflow: 'Artifacts, Data Agent, Browser Flow', competitor: 'Agent creates Excel, Word, PowerPoint and PDF files' },
  ],
  advantages: [
    {
      title: 'Models that run on the phone',
      body: 'EchoFlow runs LiteRT-LM, MediaPipe and GGUF models on the device, with <a href="/hugging-face-models">Hugging Face search</a>, so you can chat offline. See <a href="/local-models">local models</a>.',
    },
    {
      title: 'No account, no hosted AI tier',
      body: 'EchoFlow has no accounts, backend or telemetry, and no prepaid balance to top up. Keys and chats stay on the device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Several models, one combined answer',
      body: '<a href="/echo-fusion">Echo Fusion</a> has 2–8 models answer and a judge merge the result, and <a href="/echo-adviser">Echo Adviser</a> consults a stronger model. These need an OpenRouter key.',
    },
    {
      title: 'Deeper research and automation',
      body: '<a href="/deep-research">Deep Research</a> runs in the background with cited reports, and <a href="/browser-flow">Browser Flow</a> and <a href="/data-agent">Data Agent</a> work on live pages.',
    },
    {
      title: 'One licence for the whole app',
      body: 'All of EchoFlow is <a href="/open-source">MIT-licensed</a>, including voice, <a href="/voice-mode">live calls</a> and <a href="/intelligent-ui">Intelligent UI</a>. There is no separate community and paid edition.',
    },
  ],
  theirStrengths: [
    'iPhone, Android and web with optional cloud sync between them',
    'An Agent that produces Word, Excel and PowerPoint files',
    'A free tier and prepaid balance for people who do not want to manage keys',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you use Android only and want on-device models, no account and multi-model research tools.',
  chooseThem:
    'Choose <strong>Oriveo</strong> if you need the same app on iPhone and web with sync, or want an Agent that builds office files.',
  faqs: [
    {
      question: 'Is Oriveo free?',
      answer: 'It has a free tier with a daily allowance and a BYOK mode with no markup. Pro and Lifetime plans exist for sync; see the vendor for prices. EchoFlow is free.',
    },
    {
      question: 'Does Oriveo work on Android?',
      answer: 'Yes. Its download page lists Android 8+ on Google Play, alongside iOS and web. EchoFlow is Android only, from Android 7.0.',
    },
    {
      question: 'Can I use my own keys in EchoFlow?',
      answer: 'Yes. OpenRouter, OpenAI, Anthropic, Gemini, xAI, Groq, Mistral and others work, plus OpenAI-compatible endpoints.',
    },
    {
      question: 'Does EchoFlow sync across devices like Oriveo?',
      answer: 'No. EchoFlow has no cloud sync and keeps data on the device. If you need sync between iPhone, Android and web, Oriveo offers it.',
    },
  ],
  sources: [
    { label: 'Oriveo', url: 'https://oriveoai.com/' },
    { label: 'Oriveo download', url: 'https://oriveoai.com/download' },
    { label: 'Oriveo on Google Play', url: 'https://play.google.com/store/apps/details?id=com.kenny.oriveo' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Echo Fusion', href: '/echo-fusion' },
    { label: 'Open source', href: '/open-source' },
  ],
};

export default entry;
