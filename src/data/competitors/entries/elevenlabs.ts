import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'elevenlabs',
  name: 'ElevenLabs',
  maker: 'ElevenLabs',
  category: 'mobile',
  verified: 'December 2026',
  seo: {
    title: 'ElevenLabs Alternative for Android — Use ElevenLabs Voices in an AI Chat App | EchoFlow',
    description:
      'EchoFlow vs ElevenLabs: ElevenLabs is a voice platform, EchoFlow an Android AI assistant that uses ElevenLabs for voice mode and dictation with your own key. Pricing compared.',
    primaryKeyword: 'ElevenLabs alternative',
    secondaryKeywords: ['ElevenLabs alternative Android', 'ElevenLabs vs EchoFlow', 'ElevenLabs pricing', 'ElevenLabs voice chat app'],
  },
  heading: 'ElevenLabs and EchoFlow: voice AI on Android',
  lead: 'ElevenLabs makes voice AI. EchoFlow is an AI chat app that can use ElevenLabs for live voice calls and dictation with your own key. They work together more than they compete.',
  overview: [
    '<strong>ElevenLabs</strong> is a voice AI company: text to speech, speech to text, voice cloning, dubbing, and ElevenLabs Agents for building conversational voice agents. Its pricing page lists plans from a free tier up to Enterprise.',
    'EchoFlow is a different kind of product: an Android AI assistant. Its <a href="/voice-mode">voice mode</a> can run live calls through ElevenLabs Agents, Gemini Live or OpenAI Realtime, and <a href="/dictation">dictation</a> works with many speech-to-text providers. If you are looking for an <strong>ElevenLabs alternative</strong> in the sense of a phone app for talking to AI, EchoFlow gives you that, using your ElevenLabs key or another provider.',
  ],
  pricing:
    'ElevenLabs plans: Free $0, Starter $6/month (first month $1), Creator $22/month (first month $11), Pro $99/month, Scale $299/month, Business $990/month, and custom Enterprise pricing. For Agents, included call minutes by plan are 15 (Free), 75 (Starter), 275 (Creator), then more, with extra minutes at $0.08/minute. Prices from elevenlabs.io, December 2026.',
  platforms: 'Web platform, API and apps (see vendor for mobile app availability)',
  rows: [
    { label: 'What it is', echoflow: 'Android AI assistant', competitor: 'Voice AI platform and API' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'Free to $990/month plus Enterprise' },
    { label: 'Voice use', echoflow: 'Live calls using ElevenLabs Agents, Gemini Live or OpenAI Realtime', competitor: 'Its own voice and agent platform' },
    { label: 'Dictation', echoflow: 'System-wide into any app (beta), many STT providers', competitor: 'Speech to text via platform and API' },
    { label: 'Chat models', echoflow: 'Many providers and on-device models', competitor: 'Not its focus' },
    { label: 'Voice cloning and dubbing', echoflow: 'Not offered', competitor: 'Core feature' },
    { label: 'Open source', echoflow: 'Whole app, MIT', competitor: 'No' },
    { label: 'Your key', echoflow: 'Add your own ElevenLabs key', competitor: 'Issues the key' },
  ],
  advantages: [
    {
      title: 'Use ElevenLabs voices inside a full AI app',
      body: 'Add your ElevenLabs key and talk to an agent in <a href="/voice-mode">voice mode</a>, then get chat, research and documents in the same app.',
    },
    {
      title: 'Not locked to one voice provider',
      body: 'Switch between ElevenLabs Agents, Gemini Live and OpenAI Realtime for calls, and pick the STT provider for <a href="/dictation">dictation</a>.',
    },
    {
      title: 'Chat models you choose',
      body: 'Pair voice with <a href="/providers">any supported provider</a>, <a href="/openrouter">OpenRouter</a> or <a href="/local-models">on-device models</a>.',
    },
    {
      title: 'No EchoFlow subscription',
      body: 'EchoFlow is free. You pay ElevenLabs or other providers directly, and <a href="/spend-tracking">Spend</a> tracks the cost on your device.',
    },
    {
      title: 'Open source and private',
      body: 'No account or telemetry, chats and keys on your phone. See <a href="/privacy">privacy</a> and <a href="/open-source">GitHub</a>.',
    },
  ],
  theirStrengths: [
    'Industry-focused voice quality, text to speech, dubbing and voice cloning that EchoFlow does not provide',
    'A developer platform and API for building your own voice agents',
    'Free and low-cost plans with defined included minutes',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a phone app for chatting, researching and talking to AI, using ElevenLabs as the voice with your own key.',
  chooseThem:
    'Choose <strong>ElevenLabs</strong> directly if you need voice generation, cloning, dubbing or a platform to build voice agents.',
  faqs: [
    {
      question: 'Is ElevenLabs free?',
      answer: 'Yes, there is a Free plan at $0, with paid plans from Starter at $6/month. Included usage differs by plan.',
    },
    {
      question: 'Can I use my ElevenLabs key in EchoFlow?',
      answer: 'Yes. EchoFlow’s voice mode can run live calls through ElevenLabs Agents with your own key, and ElevenLabs can also be used for dictation.',
    },
    {
      question: 'Does EchoFlow replace ElevenLabs?',
      answer: 'No. EchoFlow does not generate or clone voices. It is an assistant app that uses ElevenLabs, Gemini Live or OpenAI Realtime for voice.',
    },
    {
      question: 'How much do voice calls cost in EchoFlow?',
      answer: 'EchoFlow charges nothing. The cost comes from your voice provider’s plan, such as ElevenLabs Agents minutes, and is billed to you directly.',
    },
  ],
  sources: [
    { label: 'ElevenLabs pricing', url: 'https://elevenlabs.io/pricing' },
    { label: 'ElevenLabs Agents pricing', url: 'https://elevenlabs.io/pricing/agents' },
  ],
  related: [
    { label: 'Voice mode', href: '/voice-mode' },
    { label: 'Dictation', href: '/dictation' },
    { label: 'Providers & BYOK', href: '/providers' },
  ],
};

export default entry;
