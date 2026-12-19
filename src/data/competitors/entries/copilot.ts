import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'copilot',
  name: 'Microsoft Copilot',
  maker: 'Microsoft',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'Microsoft Copilot Alternative for Android — Open-Source, Multi-Model | EchoFlow',
    description:
      'EchoFlow vs Microsoft Copilot on Android: model choice, your own API keys, on-device chat storage, Deep Research and pricing compared. A fair look at where each one fits.',
    primaryKeyword: 'Copilot alternative Android',
    secondaryKeywords: ['Microsoft Copilot alternative', 'Copilot vs EchoFlow', 'Copilot pricing', 'open-source Copilot alternative'],
  },
  heading: 'Microsoft Copilot alternative for Android',
  lead: 'Copilot is Microsoft’s assistant, tied to Microsoft accounts and Microsoft 365. EchoFlow is a free, open-source Android app where you choose the model and keep chats on your phone.',
  overview: [
    '<strong>Microsoft Copilot</strong> is free to use at copilot.cloud.microsoft and in apps for Windows, macOS, iOS and Android. Signing in with a personal account unlocks chat history, image creation, longer conversations and voice. Paid access comes through Microsoft 365 plans, which add higher usage limits and Copilot inside Word, Excel, PowerPoint and Outlook.',
    'A <strong>Copilot alternative for Android</strong> makes sense if you do not live in Microsoft 365 and would rather pick the model yourself, pay providers directly and keep your history on the device.',
  ],
  pricing:
    'Copilot is free, with limits. Higher limits come with a Microsoft 365 subscription: Personal from $9.99/month (a first-month offer of $6.99 was shown), Family at $12.99/month and Premium at $19.99/month. Prices from microsoft.com and Microsoft’s announcement of Microsoft 365 Premium, December 2026; check the vendor for your region.',
  platforms: 'Web, Windows, macOS, iOS, Android and Edge',
  rows: [
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free with limits; Microsoft 365 plans from $9.99/month for more' },
    { label: 'Models', echoflow: 'Your choice: OpenAI, Anthropic, Gemini, xAI, OpenRouter and more', competitor: 'Models chosen by Microsoft' },
    { label: 'Account', echoflow: 'No EchoFlow account', competitor: 'Microsoft, Google or Apple sign-in for most features' },
    { label: 'Chat storage', echoflow: 'On your device', competitor: 'Tied to your Copilot account' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'Closed source' },
    { label: 'On-device models', echoflow: 'LiteRT-LM, MediaPipe and GGUF models, offline chat', competitor: 'Not a core feature' },
    { label: 'Research', echoflow: 'Deep Research with cited reports, free EchoCrawl search', competitor: 'Deep Research listed by Microsoft as retiring' },
    { label: 'Microsoft 365', echoflow: 'No integration', competitor: 'Core strength on paid plans' },
  ],
  advantages: [
    {
      title: 'You choose the model',
      body: 'EchoFlow connects to <a href="/providers">OpenAI, Anthropic, Google Gemini, xAI, Mistral</a> and many more, plus <a href="/openrouter">OpenRouter</a> for hundreds of models. Switch per chat, or ask several at once with <a href="/echo-fusion">Echo Fusion</a>.',
    },
    {
      title: 'Your chats stay on your phone',
      body: 'There is no EchoFlow account, backend or telemetry. Chats, settings and API keys are stored on the device. See the <a href="/privacy">privacy page</a> for what is and is not sent to providers.',
    },
    {
      title: 'No subscription, no usage tiers',
      body: 'The app is free and MIT-licensed. You pay your model provider at its own prices, and the <a href="/spend-tracking">Spend ledger</a> shows what each key has cost.',
    },
    {
      title: 'Works offline with on-device models',
      body: 'Download a model and chat with no internet connection or key. See <a href="/local-models">local models</a> and <a href="/hugging-face-models">Hugging Face search</a>.',
    },
    {
      title: 'Research and automation built in',
      body: '<a href="/deep-research">Deep Research</a> runs in the background and returns cited reports. <a href="/scheduled-tasks">Scheduled tasks</a>, <a href="/voice-mode">voice calls</a> and <a href="/dictation">system-wide dictation</a> are included.',
    },
    {
      title: 'Open source you can inspect',
      body: 'Every line is on <a href="/open-source">GitHub</a>. You can read, build and change the app that holds your keys.',
    },
  ],
  theirStrengths: [
    'Deep integration with Word, Excel, PowerPoint, Outlook and OneDrive on paid plans',
    'A managed assistant with no API keys to set up',
    'Apps on Windows, macOS and iOS as well as Android',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want model choice, on-device chat storage and your own keys on an Android phone, without a subscription.',
  chooseThem:
    'Choose <strong>Copilot</strong> if your work lives in Microsoft 365, Windows or Edge, or you want an assistant that needs no setup.',
  faqs: [
    {
      question: 'Is Microsoft Copilot free?',
      answer: 'Yes, with limits. Microsoft says you can chat, create images and upload files for free, subject to capacity. Higher limits and Copilot in Office apps need a Microsoft 365 subscription.',
    },
    {
      question: 'Does Microsoft Copilot work on Android?',
      answer: 'Yes. Microsoft lists Copilot apps for Android and iOS as well as Windows and macOS. EchoFlow is Android-only.',
    },
    {
      question: 'Can I use Microsoft or OpenAI models in EchoFlow?',
      answer: 'You can use OpenAI models with an OpenAI key or through OpenRouter, alongside Claude, Gemini and others. EchoFlow is not affiliated with Microsoft and does not connect to a Copilot account.',
    },
    {
      question: 'Where does EchoFlow store my chats?',
      answer: 'On your device. Prompts still go to whichever model provider you choose, unless you use an on-device model.',
    },
  ],
  sources: [
    { label: 'Copilot free vs Microsoft 365', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365' },
    { label: 'Copilot pricing for individuals', url: 'https://www.microsoft.com/en-us/copilot/pricing/individuals' },
    { label: 'Copilot app updates', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
  ],
  related: [
    { label: 'Providers & BYOK', href: '/providers' },
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Privacy', href: '/privacy' },
  ],
};

export default entry;
