import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'msty',
  name: 'Msty',
  maker: 'CloudStack, LLC',
  category: 'byok',
  verified: 'December 2026',
  seo: {
    title: 'Msty Alternative for Android — Standalone, Free, Open-Source AI | EchoFlow',
    description:
      'EchoFlow vs Msty on Android: standalone offline AI vs Msty Go desktop relay, Aurum pricing ($149/yr or $349), voice and open-source licensing compared.',
    primaryKeyword: 'Msty alternative',
    secondaryKeywords: [
      'Msty alternative Android',
      'Msty vs EchoFlow',
      'Msty pricing',
      'offline local AI app Android',
    ],
  },
  heading: 'Msty alternative for Android',
  lead: 'Msty Studio is a powerful desktop AI app, and its mobile app Msty Go requires a computer left running at home. EchoFlow runs completely standalone on Android, offline or via BYOK, free and MIT-licensed.',
  overview: [
    '<strong>Msty</strong> (by CloudStack, LLC) is a closed-source desktop workspace (Msty Studio) for macOS, Windows and Linux that combines local models (Ollama, llama.cpp, MLX) with online providers, Split Chats, Knowledge Stacks and Crew Conversations. Its mobile app, <strong>Msty Go</strong>, pairs to a running Msty Go Desktop instance over an encrypted relay.',
    'On Android, a <strong>Msty alternative</strong> is essential when you want your phone to work independently—without keeping a laptop awake—and want an open-source app free for both personal and work use without a $149/year or $349 Aurum licence.',
  ],
  pricing:
    'Msty Studio has a Free tier ($0 forever, restricted to personal, non-commercial use with limits on personas, crews, RAG and MCP) and paid Aurum licences: <strong>Aurum Annual</strong> at $149/user/year or <strong>Aurum Lifetime</strong> at $349/user (one-time). <strong>Msty Go</strong> is $0 during beta, with Teams and Enterprise pricing not yet published. Prices from msty.ai, December 2026.',
  platforms: 'macOS, Windows and Linux (Msty Studio & Go Desktop); Android and iOS companion (Msty Go)',
  rows: [
    { label: 'Works standalone on Android', echoflow: 'Yes; runs cloud APIs and on-device models directly on the phone', competitor: 'No; Msty Go mobile pauses if your desktop sleeps or goes offline' },
    { label: 'Price', echoflow: 'Free for personal or work use; pay only providers', competitor: 'Studio Free (personal non-commercial) or Aurum $149/yr / $349 lifetime' },
    { label: 'Open source', echoflow: 'Whole app, MIT-licensed on GitHub', competitor: 'Closed source, proprietary licence' },
    { label: 'On-device models', echoflow: 'Runs LiteRT-LM, MediaPipe and GGUF models on Android', competitor: 'Local models run on desktop (Ollama, llama.cpp, MLX), not on phone' },
    { label: 'Voice & dictation', echoflow: 'Live voice calls (ElevenLabs, Gemini Live, OpenAI Realtime) and system-wide dictation', competitor: 'Not a core Android feature' },
    { label: 'Multi-model answers', echoflow: 'Echo Fusion (2–8 models + judge) and Echo Adviser', competitor: 'Split Chats and Crew Conversations on desktop' },
    { label: 'Research & browser', echoflow: 'Deep Research, free EchoCrawl search, Browser Flow and Data Agent', competitor: 'Agent Mode, Real-Time Data Providers and Knowledge Stacks' },
    { label: 'Android features', echoflow: 'Native Material 3, home-screen widgets, Intelligent UI and scheduled tasks', competitor: 'Companion remote control for desktop agents' },
  ],
  advantages: [
    {
      title: 'Runs standalone on Android—no awake desktop needed',
      body: 'Msty Go mobile routes through your desktop computer and stops working when that machine sleeps. EchoFlow connects directly to <a href="/providers">cloud providers</a> or runs <a href="/local-models">on-device models</a> right on your phone, anywhere you have your handset.',
    },
    {
      title: 'Free for every use, with no $149–$349 Aurum tier',
      body: 'Msty Studio’s free tier is restricted to personal, non-commercial use and limits features like RAG, personas and MCP. EchoFlow is <a href="/open-source">MIT-licensed</a> and completely free for personal or work use, with built-in <a href="/spend-tracking">spend tracking</a>.',
    },
    {
      title: 'Offline models on the phone itself',
      body: 'Download GGUF, LiteRT-LM and MediaPipe models via <a href="/hugging-face-models">Hugging Face search</a> and chat offline on a flight. When you are at home, EchoFlow also connects to Ollama or LM Studio through <a href="/custom-endpoints">custom endpoints</a>.',
    },
    {
      title: 'Voice calls, dictation and Android widgets',
      body: 'EchoFlow is built natively for Android with <a href="/voice-mode">Voice Mode</a> (ElevenLabs, Gemini Live, OpenAI Realtime), <a href="/dictation">system-wide dictation</a>, <a href="/home-screen-widgets">home-screen widgets</a> and <a href="/intelligent-ui">Intelligent UI</a>.',
    },
    {
      title: 'Built-in Deep Research and multi-model synthesis',
      body: 'Run background <a href="/deep-research">Deep Research</a> with cited reports and free <a href="/free-web-search">EchoCrawl search</a>, or combine 2–8 models with a judge in <a href="/echo-fusion">Echo Fusion</a>.',
    },
  ],
  theirStrengths: [
    'Rich desktop workstation for macOS, Windows and Linux with Apple MLX, llama.cpp and Ollama support',
    'Turnstiles workflow automation, Split Chats, Shadow Personas and local Knowledge Stacks on desktop',
    'Msty Go integrations with Discord, Telegram and WhatsApp plus upcoming team controls',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a standalone, open-source Android AI app that runs local and BYOK models on your phone without keeping a computer awake or paying for Aurum.',
  chooseThem:
    'Choose <strong>Msty</strong> if your primary AI workspace is a Mac, Windows or Linux desktop and you want local desktop inference with an encrypted mobile remote.',
  faqs: [
    {
      question: 'Does Msty have an Android app?',
      answer: 'Yes—Msty Go is available on Google Play, but it is a companion app that connects to Msty Go Desktop on your computer. If your desktop sleeps or goes offline, mobile access pauses. EchoFlow runs directly on Android with no desktop required.',
    },
    {
      question: 'Is Msty free and open source?',
      answer: 'Msty is closed source. Msty Studio is free only for personal, non-commercial use with feature limits; full features require Aurum ($149/year or $349 lifetime). EchoFlow is free and MIT-licensed for any use.',
    },
    {
      question: 'Can EchoFlow run local models like Msty?',
      answer: 'Yes, directly on your Android phone using LiteRT-LM, MediaPipe GenAI and llama.cpp (GGUF), and it can also connect to desktop Ollama or LM Studio servers via custom endpoints.',
    },
    {
      question: 'Can I use my OpenRouter, OpenAI or Anthropic keys in EchoFlow?',
      answer: 'Yes. EchoFlow supports OpenRouter, OpenAI, Anthropic, Google Gemini, xAI, Groq, Mistral, Cerebras, Together and any OpenAI-compatible endpoint.',
    },
  ],
  sources: [
    { label: 'Msty official site', url: 'https://msty.ai/' },
    { label: 'Msty pricing', url: 'https://msty.ai/pricing/' },
    { label: 'Msty Studio overview', url: 'https://msty.ai/products/studio/' },
    { label: 'Msty Go mobile announcement', url: 'https://msty.ai/resources/blog/msty-go-now-available-on-ios-and-android/' },
  ],
  related: [
    { label: 'Local models', href: '/local-models' },
    { label: 'Custom endpoints', href: '/custom-endpoints' },
    { label: 'Open source', href: '/open-source' },
  ],
};

export default entry;
