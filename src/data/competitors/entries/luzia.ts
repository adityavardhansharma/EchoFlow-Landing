import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'luzia',
  name: 'Luzia',
  maker: 'Factoria Elcano',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Luzia Alternative for Android — Choose Your Model, Open-Source | EchoFlow',
    description:
      'EchoFlow vs Luzia on Android: both are free to start. See how model choice, on-device chat, voice, Deep Research and open source set EchoFlow apart from a WhatsApp-style assistant.',
    primaryKeyword: 'Luzia alternative',
    secondaryKeywords: ['Luzia alternative Android', 'Luzia vs EchoFlow', 'Luzia AI free', 'Luzia WhatsApp alternative'],
  },
  heading: 'Luzia alternative for Android',
  lead: 'Luzia is a free, easy assistant that also lives in WhatsApp. EchoFlow gives Android users more control: any model, on-device chat, voice calls and research.',
  overview: [
    '<strong>Luzia</strong> is a free AI assistant for iOS, Android, WhatsApp and the web. Its Google Play listing describes help with writing, studying, maths from a photo, translation, image generation, reminders, voice messages and chat by text or voice. It says it routes each request to current AI models.',
    'A <strong>Luzia alternative</strong> suits Android users who want to choose the model and provider, use their own keys, run models on the phone and use tools such as Deep Research.',
  ],
  pricing:
    'Luzia says it is free, with no subscription needed for core chat, writing and translation, and its Google Play listing shows in-app purchases. Specific prices for paid options are not published on the pages checked, so see the vendor. Prices from luzia.com and Google Play, December 2026.',
  platforms: 'iOS, Android, WhatsApp and web',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free to start; in-app purchases exist' },
    { label: 'Model choice', echoflow: 'Pick any provider or model', competitor: 'Luzia routes requests to models for you' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Not stated' },
    { label: 'Chat history', echoflow: 'On your device', competitor: 'Syncs across devices when signed in' },
    { label: 'On-device models', echoflow: 'Offline chat with local models', competitor: 'Not a core feature' },
    { label: 'Voice', echoflow: 'Live calls (ElevenLabs, Gemini Live, OpenAI Realtime), dictation', competitor: 'Voice chat and voice-note transcription' },
    { label: 'Research', echoflow: 'Deep Research with cited reports', competitor: 'Quick research in chat' },
    { label: 'Messaging apps', echoflow: 'None', competitor: 'WhatsApp and web' },
  ],
  advantages: [
    {
      title: 'You pick the model and provider',
      body: 'Luzia chooses models for you. EchoFlow lets you choose among <a href="/providers">OpenAI, Anthropic, Gemini, xAI</a> and <a href="/openrouter">hundreds of OpenRouter models</a>, and see exactly what each key costs in <a href="/spend-tracking">Spend</a>.',
    },
    {
      title: 'No account, local storage',
      body: 'EchoFlow needs no account and has no backend or telemetry. Chats and keys stay on the device. Read the <a href="/privacy">privacy page</a>.',
    },
    {
      title: 'AI that runs on the phone',
      body: 'Run models offline with LiteRT-LM, MediaPipe or llama.cpp. See <a href="/local-models">local models</a>.',
    },
    {
      title: 'Serious research and agent tools',
      body: '<a href="/deep-research">Deep Research</a>, <a href="/documents">document chat</a>, <a href="/projects">Projects</a> and <a href="/artifacts">Artifacts</a> go beyond one-off answers.',
    },
    {
      title: 'Open source',
      body: 'All of EchoFlow is MIT-licensed on <a href="/open-source">GitHub</a>, so you can verify what it does with your keys and chats.',
    },
  ],
  theirStrengths: [
    'Works inside WhatsApp, so there is nothing to install for casual questions',
    'Free and quick to start, with no setup or keys',
    'Photo-based maths help and an iOS app',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want to control the model, use your own keys and keep chats on your Android phone.',
  chooseThem:
    'Choose <strong>Luzia</strong> if you want a no-setup assistant in WhatsApp or on iPhone.',
  faqs: [
    {
      question: 'Is Luzia free?',
      answer: 'Luzia says it is free to use, with no subscription needed for core chat, writing and translation. The Google Play listing also shows in-app purchases.',
    },
    {
      question: 'Does Luzia work on Android?',
      answer: 'Yes. Luzia has an Android app, plus iOS, WhatsApp and web versions.',
    },
    {
      question: 'Is EchoFlow as easy to start as Luzia?',
      answer: 'Not quite. EchoFlow needs a provider key or a downloaded on-device model before you chat. In exchange you choose the model and keep control.',
    },
    {
      question: 'Can EchoFlow be used on WhatsApp?',
      answer: 'No. EchoFlow is a standalone Android app with no messaging-app integration.',
    },
  ],
  sources: [
    { label: 'Luzia on Google Play', url: 'https://play.google.com/store/apps/details?id=co.thewordlab.luzia' },
    { label: 'Luzia web app', url: 'https://chat.luzia.com/en' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Local models', href: '/local-models' },
    { label: 'Voice mode', href: '/voice-mode' },
  ],
};

export default entry;
