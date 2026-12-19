import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'talkie',
  name: 'Talkie',
  maker: 'SUBSUP',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Talkie AI Alternative for Android — Ad-Free, Open-Source Assistant | EchoFlow',
    description:
      'EchoFlow vs Talkie on Android: an AI character community versus a general assistant with your own keys. Pricing, ads, memory, voice and privacy compared plainly.',
    primaryKeyword: 'Talkie AI alternative',
    secondaryKeywords: ['Talkie alternative Android', 'Talkie vs EchoFlow', 'Talkie+ pricing', 'Talkie AI free alternative'],
  },
  heading: 'Talkie AI alternative for Android',
  lead: 'Talkie is a community app for AI characters. EchoFlow is a general assistant with no ads, using the models you pick.',
  overview: [
    '<strong>Talkie</strong> is an AI content community where people create and chat with AI personas called “Talkies”. Its Google Play listing mentions image, video, audio and music tools, extended memory and a large community, and notes ads and in-app purchases.',
    'EchoFlow is not a companion or character app. It is a general assistant for writing, research, coding and voice, with custom instructions per <a href="/projects">Project</a>. A <strong>Talkie AI alternative</strong> fits you if you want a practical tool rather than character chat.',
  ],
  pricing:
    'Talkie is free to use with ads, and subscriptions (Talkie+) are sold only inside the apps through the stores. Talkie’s own site does not list prices; third-party reports put Talkie+ at about $9.99/month on the US App Store. Prices vary by store and region, so see the vendor. Checked December 2026.',
  platforms: 'Android and iOS (the iOS listing is named differently), plus web',
  rows: [
    { label: 'Main purpose', echoflow: 'General assistant', competitor: 'AI character community and creation' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free with ads; Talkie+ subscription in app' },
    { label: 'Ads', echoflow: 'None', competitor: 'Yes on the free tier' },
    { label: 'Models', echoflow: 'Your choice, including on-device', competitor: 'Talkie’s own models' },
    { label: 'Voice', echoflow: 'Live calls with your own key, system-wide dictation', competitor: 'Voice with characters' },
    { label: 'Research and tools', echoflow: 'Deep Research, search, documents, OCR', competitor: 'Not a core feature' },
    { label: 'Account', echoflow: 'No EchoFlow account', competitor: 'Account for community features' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
  ],
  advantages: [
    {
      title: 'No ads, no message wall',
      body: 'EchoFlow shows no ads and adds no message limits. Your provider’s rate limits apply, and on-device models have none.',
    },
    {
      title: 'Choose the model behind every chat',
      body: 'Connect <a href="/providers">OpenAI, Anthropic, Gemini, xAI</a> or <a href="/openrouter">OpenRouter</a>, or use <a href="/local-models">on-device models</a>.',
    },
    {
      title: 'Real work tools',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/documents">documents</a>, <a href="/ocr">OCR</a>, <a href="/projects">Projects</a> and <a href="/imagine">image and video generation</a> in one app.',
    },
    {
      title: 'Clear privacy',
      body: 'No account, backend or telemetry. Chats and keys stay on your phone. See <a href="/privacy">privacy</a>.',
    },
    {
      title: 'Open source',
      body: 'Everything is MIT-licensed on <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'A very large community of creators and user-made personas',
    'Built-in tools for creating images, video and audio for your characters',
    'No setup: install and start chatting',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want an ad-free general assistant with your own keys and local storage.',
  chooseThem:
    'Choose <strong>Talkie</strong> if you want to explore and create AI characters in a community.',
  faqs: [
    {
      question: 'Is Talkie free?',
      answer: 'Yes, with ads and daily usage limits. A Talkie+ subscription is sold in the apps; check the store for your region’s price.',
    },
    {
      question: 'Does Talkie work on Android?',
      answer: 'Yes. Talkie is on Google Play as “Talkie: Creative AI Community” and lists 50M+ downloads.',
    },
    {
      question: 'Is EchoFlow a Talkie replacement?',
      answer: 'Only for general-assistant use. EchoFlow has no character library or companion features, though voice mode and custom instructions are available.',
    },
    {
      question: 'Does EchoFlow have ads?',
      answer: 'No. EchoFlow is free, open source and ad-free.',
    },
  ],
  sources: [
    { label: 'Talkie on Google Play', url: 'https://play.google.com/store/apps/details?id=com.weaver.app.prod' },
    { label: 'Talkie VIP FAQ', url: 'https://www.talkie-ai.com/static/vip-faq' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Voice mode', href: '/voice-mode' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
