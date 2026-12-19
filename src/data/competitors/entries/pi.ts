import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'pi',
  name: 'Pi',
  maker: 'Inflection AI',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Pi AI Alternative for Android — Choose Your Model, Open-Source | EchoFlow',
    description:
      'EchoFlow vs Pi by Inflection AI on Android: a supportive chat companion versus a general assistant with model choice, voice calls, Deep Research and local storage.',
    primaryKeyword: 'Pi AI alternative',
    secondaryKeywords: ['Pi alternative Android', 'Pi vs EchoFlow', 'Inflection Pi alternative', 'Pi AI free'],
  },
  heading: 'Pi AI alternative for Android',
  lead: 'Pi is a conversational AI designed to be emotionally supportive. EchoFlow is a general assistant that lets you pick the model, run it on your phone and use research tools.',
  overview: [
    '<strong>Pi</strong> is a personal AI from Inflection AI. Its Google Play listing describes it as an emotionally intelligent AI for talking through difficult topics, learning, planning and brainstorming, with a voice mode for live conversation. It has apps on Android and iOS and a web version.',
    'EchoFlow is a different product: a general assistant, not an emotional-support companion. A <strong>Pi alternative</strong> fits you if you want to choose the models, bring your own keys, and use tools such as Deep Research, documents and scheduled tasks. EchoFlow also offers <a href="/voice-mode">live voice calls</a> and custom instructions.',
  ],
  pricing:
    'Pi is listed as free on the App Store and Google Play, and the pages checked show no paid plan. Pricing is not published on those pages, so see the vendor for current terms. Checked December 2026.',
  platforms: 'Android, iOS and web',
  rows: [
    { label: 'Main purpose', echoflow: 'General assistant', competitor: 'Supportive, conversational AI' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free to download; no paid plan found' },
    { label: 'Models', echoflow: 'Your choice, including on-device', competitor: 'Inflection’s models only' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime), dictation', competitor: 'Voice conversations in the mobile apps' },
    { label: 'Research and tools', echoflow: 'Deep Research, search, documents, images', competitor: 'Reminders and to-dos' },
    { label: 'Account', echoflow: 'No EchoFlow account', competitor: 'Sign-in required' },
    { label: 'Offline', echoflow: 'On-device models', competitor: 'Not offered' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
  ],
  advantages: [
    {
      title: 'Model choice',
      body: 'Pi runs on Inflection’s models. EchoFlow connects to <a href="/providers">many providers</a>, <a href="/openrouter">OpenRouter</a> and <a href="/local-models">on-device models</a>.',
    },
    {
      title: 'Real research and documents',
      body: '<a href="/deep-research">Deep Research</a> produces cited reports; <a href="/documents">document chat</a>, <a href="/ocr">OCR</a> and <a href="/projects">Projects</a> help with real work.',
    },
    {
      title: 'Voice calls with the voices you choose',
      body: 'Use your own ElevenLabs, Gemini or OpenAI key for <a href="/voice-mode">live calls</a>, and <a href="/dictation">dictate into any app</a>.',
    },
    {
      title: 'Private and local',
      body: 'No account, backend or telemetry; chats stay on the device. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Open source',
      body: 'The whole app is MIT-licensed on <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'A warm conversational style designed around supportive talk',
    'Free and simple, with nothing to configure',
    'iOS and web apps as well as Android',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want to pick the model and use research, documents and automation tools with your own keys.',
  chooseThem:
    'Choose <strong>Pi</strong> if you want a simple, free assistant focused on friendly conversation.',
  faqs: [
    {
      question: 'Is Pi free?',
      answer: 'Pi is listed as free on the App Store and Google Play. Pricing is not published on the pages checked, so see the vendor.',
    },
    {
      question: 'Does Pi work on Android?',
      answer: 'Yes. Pi is on Google Play and has a voice call button in the Android app. It also has iOS and web versions.',
    },
    {
      question: 'Is EchoFlow a companion like Pi?',
      answer: 'No. EchoFlow is a general assistant. It has voice calls and custom instructions, but it is not designed as an emotional-support companion.',
    },
    {
      question: 'Does EchoFlow need an account?',
      answer: 'No EchoFlow account is needed. You add provider keys, or download an on-device model.',
    },
  ],
  sources: [
    { label: 'Pi on Google Play', url: 'https://play.google.com/store/apps/details?id=ai.inflection.pi' },
    { label: 'Pi help centre: voice', url: 'https://help.pi.ai/en/articles/13171336-how-do-i-use-voice-to-talk-with-pi' },
    { label: 'Pi home', url: 'https://hey.pi.ai/' },
  ],
  related: [
    { label: 'Voice mode', href: '/voice-mode' },
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Deep Research', href: '/deep-research' },
  ],
};

export default entry;
