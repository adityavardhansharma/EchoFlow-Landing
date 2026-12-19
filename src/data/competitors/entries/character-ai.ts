import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'character-ai',
  name: 'Character.AI',
  maker: 'Character Technologies',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Character.AI Alternative for Android — A General-Purpose, Open-Source Assistant | EchoFlow',
    description:
      'EchoFlow vs Character.AI on Android: one is for role-play characters, the other a general assistant with your own keys. Pricing, voice, memory and privacy compared honestly.',
    primaryKeyword: 'Character.AI alternative',
    secondaryKeywords: ['Character AI alternative Android', 'Character.AI vs EchoFlow', 'c.ai+ pricing', 'Character AI free alternative'],
  },
  heading: 'Character.AI alternative for Android',
  lead: 'Character.AI is built around chatting with characters. EchoFlow is a general assistant for work, research and everyday questions, with your own keys and custom instructions.',
  overview: [
    '<strong>Character.AI</strong> lets you chat with user-made and official characters. It is free with ads and slower replies at busy times, with paid c.ai+ and c.ai lite plans that cut ads and slow mode and improve memory.',
    'EchoFlow is a different kind of app. It is a general assistant, not a companion or role-play app. If you came looking for a <strong>Character.AI alternative</strong> because you want a tool for writing, research, coding or voice conversations on Android, with models you choose, this page explains the differences. You can set custom instructions per <a href="/projects">Project</a> and talk by <a href="/voice-mode">voice</a>, but EchoFlow has no character library.',
  ],
  pricing:
    'Character.AI is free with ads. Paid plans: c.ai lite at $4.99/month and c.ai+ at $9.99/month or $94.99/year, billed through Google Play on Android or the web. Prices are US prices from character.ai and its help centre, December 2026; regional prices differ.',
  platforms: 'Web, iOS and Android',
  rows: [
    { label: 'Main purpose', echoflow: 'General assistant: writing, research, code, voice', competitor: 'Chatting with characters' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free with ads; lite $4.99/month, c.ai+ $9.99/month' },
    { label: 'Models', echoflow: 'Your choice, including on-device', competitor: 'Character.AI’s own models (chat styles)' },
    { label: 'Ads', echoflow: 'None', competitor: 'On free and lite plans' },
    { label: 'Memory', echoflow: 'Projects, instructions, opt-in memory (beta)', competitor: 'Pins and Lorebook, by plan' },
    { label: 'Voice', echoflow: 'Live calls via ElevenLabs, Gemini Live or OpenAI Realtime, your key', competitor: 'Voice calls with characters' },
    { label: 'Research and tools', echoflow: 'Deep Research, web search, documents, images', competitor: 'Not a core feature' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
  ],
  advantages: [
    {
      title: 'A tool for getting things done',
      body: 'EchoFlow is aimed at work and learning: <a href="/deep-research">Deep Research</a>, <a href="/documents">documents</a>, <a href="/artifacts">Artifacts</a>, <a href="/projects">Projects</a> and <a href="/scheduled-tasks">scheduled tasks</a>.',
    },
    {
      title: 'You choose the model',
      body: 'Use any of the <a href="/providers">supported providers</a>, <a href="/openrouter">OpenRouter</a> or <a href="/local-models">on-device models</a>, and switch whenever one suits a task better.',
    },
    {
      title: 'No ads and no subscription',
      body: 'EchoFlow is free and has no ads. You pay model providers directly, tracked in <a href="/spend-tracking">Spend</a>, or use on-device models at no cost.',
    },
    {
      title: 'Private by design',
      body: 'No account, backend or telemetry; chats are stored on the device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Open source',
      body: 'The whole app is MIT-licensed on <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'A huge library of characters made by the community',
    'Built specifically for character role-play and creative storytelling',
    'iOS and web apps as well as Android',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a general assistant with your own keys, research tools and local storage.',
  chooseThem:
    'Choose <strong>Character.AI</strong> if you want to chat with characters and community-made personas.',
  faqs: [
    {
      question: 'Is Character.AI free?',
      answer: 'Yes. It is free with ads and some slower replies. c.ai lite ($4.99/month) and c.ai+ ($9.99/month) reduce or remove ads and slow mode.',
    },
    {
      question: 'Does Character.AI work on Android?',
      answer: 'Yes, and subscriptions can be bought through Google Play. EchoFlow is also an Android app but serves a different purpose.',
    },
    {
      question: 'Can EchoFlow replace Character.AI characters?',
      answer: 'Not directly. EchoFlow has no character library or companion features. You can write custom instructions in a Project to set a tone or persona, but it is a general assistant.',
    },
    {
      question: 'Is EchoFlow free to use?',
      answer: 'Yes. The app is free and open source. You only pay the model providers you connect, or nothing with on-device models.',
    },
  ],
  sources: [
    { label: 'Character.AI plans', url: 'https://character.ai/subscribe' },
    { label: 'c.ai+ offer terms (help centre)', url: 'https://support.character.ai/hc/en-us/articles/51248493096987-c-ai-Summer-Flash-Sale-Offer-Terms' },
  ],
  related: [
    { label: 'Voice mode', href: '/voice-mode' },
    { label: 'Projects', href: '/projects' },
    { label: 'Providers & BYOK', href: '/providers' },
  ],
};

export default entry;
