// Absolute URLs (canonical, og:image, JSON-LD) must point at a host that actually
// serves this site, or link previews fall back to a blank placeholder. On Vercel
// builds this resolves to the project's production domain automatically; set
// PUBLIC_SITE_URL to pin a custom domain explicitly.
const env = typeof process !== 'undefined' ? process.env : {};
export const SITE_URL = (
  env.PUBLIC_SITE_URL ||
  (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'https://echoflow.adityavs.space'
).replace(/\/$/, '');
export const SITE_NAME = 'EchoFlow';
/** 1200x630 social banner — the link preview image for every page. */
export const DEFAULT_OG_IMAGE = '/brand/og-banner.jpg';
export const OG_IMAGE_ALT =
  'EchoFlow — Talk to any AI. Answer to no one. The open-source AI workspace for Android.';
export const GITHUB_REPO = 'https://github.com/adityavardhansharma/EchoFlow';

export const TAGLINE =
  'An open-source, privacy-first AI workspace for Android: chat with any model using your own API keys or fully on-device, search the web free with no key, dictate messages, organise chats into Projects, keep generated Artifacts, run Deep Research, and stream from Ollama on your own network.';

export interface PageSEO {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: 'informational' | 'commercial' | 'navigational' | 'comparison';
  ogImage?: string;
}

export const pages: Record<string, PageSEO> = {
  home: {
    path: '/',
    title: 'EchoFlow — Open-Source AI App for Android | Multi-Model AI Chatbot',
    description:
      'EchoFlow is a free, open-source AI app for Android. Chat with GPT, Claude, Gemini or on-device models, search the web free with no API key, dictate messages, organise chats into Projects, and keep everything on your phone — no account required.',
    primaryKeyword: 'AI app for Android',
    secondaryKeywords: [
      'AI chatbot app',
      'open-source AI app',
      'multi-model AI app',
      'privacy-focused AI app',
      'AI chat without account',
      'best AI app for Android',
    ],
    intent: 'commercial',
  },
  models: {
    path: '/models',
    title: 'Multi-Model AI App for Android — Switch Between GPT, Claude & Gemini | EchoFlow',
    description:
      'Use multiple AI models in one Android app. Switch between GPT, Claude, Gemini, DeepSeek and more mid-conversation without changing apps. Bring your own API key or use OpenRouter.',
    primaryKeyword: 'multi-model AI app',
    secondaryKeywords: [
      'AI app with multiple models',
      'switch between AI models',
      'universal AI chat app',
      'GPT Claude Gemini in one app',
      'compare AI models in one app',
    ],
    intent: 'informational',
  },
  openrouter: {
    path: '/openrouter',
    title: 'OpenRouter Android App — Open-Source Client with BYOK | EchoFlow',
    description:
      'EchoFlow is an open-source OpenRouter client for Android. Bring your own API key, chat with any OpenRouter model, generate images, and keep conversations on your device. Not affiliated with OpenRouter.',
    primaryKeyword: 'OpenRouter Android app',
    secondaryKeywords: [
      'OpenRouter client',
      'best OpenRouter client for Android',
      'OpenRouter chat app',
      'BYOK OpenRouter app',
      'open-source OpenRouter client',
      'use OpenRouter on Android',
    ],
    intent: 'commercial',
  },
  providers: {
    path: '/providers',
    title: 'Use Your Own API Key — OpenAI, Claude, Gemini & Grok on Android | EchoFlow',
    description:
      'Bring your own API key (BYOK) to EchoFlow on Android. Connect OpenAI, Anthropic Claude, Google Gemini, xAI Grok, Cerebras, Sarvam, Groq, Mistral and custom OpenAI-compatible endpoints — pay-as-you-go, no subscription.',
    primaryKeyword: 'bring your own API key AI app',
    secondaryKeywords: [
      'BYOK AI app',
      'AI chat app with API key',
      'use OpenAI API on Android',
      'use Claude API on Android',
      'pay-as-you-go AI chat app',
      'OpenAI-compatible Android app',
    ],
    intent: 'commercial',
  },
  webSearch: {
    path: '/web-search',
    title: 'AI Search App for Android — Chat with Live Web Search | EchoFlow',
    description:
      'Give any AI model live internet access on Android. EchoFlow connects chat to web search via Exa, Parallel, Firecrawl or OpenRouter — for up-to-date answers with source links when providers return them.',
    primaryKeyword: 'AI app with web search',
    secondaryKeywords: [
      'AI search app',
      'AI chatbot with internet access',
      'AI chat with live web search',
      'AI assistant with sources',
      'AI app that searches the web',
    ],
    intent: 'informational',
  },
  deepResearch: {
    path: '/deep-research',
    title: 'AI Research Assistant for Android — Deep Research with Citations | EchoFlow',
    description:
      'Run multi-step AI research on Android. EchoFlow investigates the web across several steps and writes structured reports with citations from supported providers — in the background while you use your phone.',
    primaryKeyword: 'AI research assistant',
    secondaryKeywords: [
      'deep research AI app',
      'AI research app for Android',
      'AI search with citations',
      'AI app for online research',
      'multi-model AI search app',
    ],
    intent: 'informational',
  },
  documents: {
    path: '/documents',
    title: 'Chat with PDF & Documents on Android — AI Document Analysis | EchoFlow',
    description:
      'Upload PDFs, Word files, CSVs and more to EchoFlow on Android. Ask questions, summarise content, extract data and compare documents with your choice of AI model.',
    primaryKeyword: 'chat with PDF Android',
    secondaryKeywords: [
      'AI PDF chat app',
      'AI document assistant',
      'chat with documents',
      'PDF summariser Android',
      'AI chatbot with attachments',
      'AI spreadsheet analysis',
    ],
    intent: 'informational',
  },
  imagine: {
    path: '/imagine',
    title: 'AI Image Generator for Android — Multi-Model Text-to-Image | EchoFlow',
    description:
      'Generate AI images on Android with EchoFlow Imagine. Use your OpenRouter API key to access multiple image models in a dedicated creative workspace — separate from chat, same app.',
    primaryKeyword: 'AI image generator Android',
    secondaryKeywords: [
      'AI image generation app',
      'text to image AI app',
      'multi-model AI image generator',
      'OpenRouter image generation app',
      'AI image generator using API key',
    ],
    intent: 'commercial',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy-First AI Chat — Local Storage, No Account | EchoFlow',
    description:
      'EchoFlow stores chats locally on your Android device. No account, no sign-up, open-source code you can inspect. Cloud models still process prompts you send — we explain the data flow clearly.',
    primaryKeyword: 'privacy-focused AI app',
    secondaryKeywords: [
      'private AI chat app',
      'AI app without account',
      'AI chats stored locally',
      'open-source private AI app',
      'AI chat without sign-up',
      'local-first AI chat app',
    ],
    intent: 'informational',
  },
  localModels: {
    path: '/local-models',
    title: 'Local LLM on Android — Offline On-Device AI Chat | EchoFlow',
    description:
      'Run LiteRT-LM, MediaPipe and GGUF models locally on Android with EchoFlow. Chat offline with Gemma, Qwen and more from the catalog or Hugging Face — one feature in a broader multi-model AI app.',
    primaryKeyword: 'local LLM Android',
    secondaryKeywords: [
      'offline AI chat Android',
      'on-device AI app',
      'run LLM on Android',
      'GGUF Android app',
      'llama.cpp Android',
      'local AI assistant',
    ],
    intent: 'informational',
  },
  customEndpoints: {
    path: '/custom-endpoints',
    title: 'Ollama & LM Studio on Android — Custom AI Endpoints | EchoFlow',
    description:
      'Connect EchoFlow on Android to Ollama, LM Studio or any OpenAI-compatible endpoint on your network. Chat with self-hosted models from your phone with clear setup and security guidance.',
    primaryKeyword: 'Ollama Android client',
    secondaryKeywords: [
      'LM Studio Android client',
      'self-hosted AI Android client',
      'custom LLM endpoint Android',
      'OpenAI-compatible Android client',
      'home server AI client Android',
    ],
    intent: 'informational',
  },
  openSource: {
    path: '/open-source',
    title: 'Open-Source AI Chatbot for Android — FOSS on GitHub | EchoFlow',
    description:
      'EchoFlow is free, open-source software on GitHub. Inspect the code, contribute features, track releases and build a privacy-friendly AI assistant you control.',
    primaryKeyword: 'open-source AI app Android',
    secondaryKeywords: [
      'open-source AI chatbot Android',
      'FOSS AI app Android',
      'GitHub AI chat app',
      'open-source multi-model AI chat',
      'customisable AI chat app',
    ],
    intent: 'navigational',
  },
  download: {
    path: '/download',
    title: 'Download EchoFlow for Android — Free APK | Open-Source AI App',
    description:
      'Download EchoFlow free for Android. Install the latest APK from GitHub releases. Runs on Android 7.0+; sideload or use your preferred installer. No Google Play account needed.',
    primaryKeyword: 'download AI app Android',
    secondaryKeywords: [
      'EchoFlow APK',
      'free AI chat app Android',
      'open-source AI app download',
      'AI app without login',
    ],
    intent: 'commercial',
  },
  alternatives: {
    path: '/alternatives',
    title: 'AI App Alternatives — Honest Comparisons for Android | EchoFlow',
    description:
      'Compare EchoFlow with ChatGPT, Claude, Gemini, Perplexity, Poe and other AI apps. Fair, factual differences in model access, privacy, API keys, research tools and pricing.',
    primaryKeyword: 'ChatGPT alternative for Android',
    secondaryKeywords: [
      'open-source ChatGPT alternative',
      'private ChatGPT alternative',
      'Perplexity alternative',
      'Poe alternative',
      'multi-model alternative',
    ],
    intent: 'comparison',
  },
  altChatgpt: {
    path: '/alternatives/chatgpt',
    title: 'ChatGPT Alternative for Android — Open-Source, Multi-Model, BYOK | EchoFlow',
    description:
      'Looking for a ChatGPT alternative on Android? EchoFlow offers multiple models, your own API keys, local chat storage and no account — an open-source option for users who want more control.',
    primaryKeyword: 'ChatGPT alternative for Android',
    secondaryKeywords: [
      'open-source ChatGPT alternative',
      'private ChatGPT alternative',
      'ChatGPT alternative without login',
      'ChatGPT alternative with multiple models',
      'ChatGPT alternative with API key',
    ],
    intent: 'comparison',
  },
  altClaude: {
    path: '/alternatives/claude',
    title: 'Claude Alternative for Android — Multi-Model AI with BYOK | EchoFlow',
    description:
      'EchoFlow lets you use Claude alongside GPT, Gemini and other models on Android with your own Anthropic or OpenRouter API key. Compare features, privacy and pricing fairly.',
    primaryKeyword: 'Claude alternative for Android',
    secondaryKeywords: [
      'use Claude API on Android',
      'multi-model alternative to Claude',
      'BYOK Claude Android',
    ],
    intent: 'comparison',
  },
  altPerplexity: {
    path: '/alternatives/perplexity',
    title: 'Perplexity Alternative for Android — AI Search & Research | EchoFlow',
    description:
      'EchoFlow combines web search, Deep Research and multi-model chat on Android. A Perplexity alternative for users who want bring-your-own-key pricing and local chat history.',
    primaryKeyword: 'Perplexity alternative Android',
    secondaryKeywords: [
      'AI search engine app',
      'AI answer engine Android',
      'open-source AI search app',
      'AI research assistant',
    ],
    intent: 'comparison',
  },
  altPoe: {
    path: '/alternatives/poe',
    title: 'Poe Alternative — Open-Source Multi-Model AI Chat for Android | EchoFlow',
    description:
      'EchoFlow is an open-source alternative to Poe for Android. Access multiple AI models with your own API keys, no Poe subscription, and chats stored on your device.',
    primaryKeyword: 'Poe alternative',
    secondaryKeywords: [
      'open-source Poe alternative',
      'multi-model alternative to Poe',
      'chat with different AI models',
    ],
    intent: 'comparison',
  },
  altGemini: {
    path: '/alternatives/gemini',
    title: 'Gemini Alternative App for Android — Multi-Model AI Client | EchoFlow',
    description:
      'Use Gemini alongside other models on Android with EchoFlow. Bring your Google AI or OpenRouter key, switch models per task, and keep conversations locally.',
    primaryKeyword: 'Gemini alternative app',
    secondaryKeywords: [
      'use Gemini API on Android',
      'multi-model AI app',
      'Google AI alternative Android',
    ],
    intent: 'comparison',
  },
  guides: {
    path: '/guides',
    title: 'EchoFlow Guides — Setup, API Keys & AI Workflows on Android',
    description:
      'Step-by-step guides for EchoFlow on Android: bring your own API key, connect Ollama, chat with PDFs, use OpenRouter, and get more from multi-model AI.',
    primaryKeyword: 'AI app guides Android',
    secondaryKeywords: [
      'how to use API key AI app',
      'Ollama Android setup',
      'chat with PDF guide',
    ],
    intent: 'informational',
  },
  guideApiKey: {
    path: '/guides/use-your-own-api-key',
    title: 'How to Use Your Own API Key in EchoFlow on Android',
    description:
      'Set up bring your own API key (BYOK) in EchoFlow: OpenRouter, OpenAI, Anthropic Claude, Google Gemini and custom endpoints. Pay only for what you use.',
    primaryKeyword: 'bring your own API key AI app',
    secondaryKeywords: [
      'BYOK AI app setup',
      'OpenRouter key Android',
      'AI app without monthly subscription',
    ],
    intent: 'informational',
  },
  guideOllama: {
    path: '/guides/connect-ollama',
    title: 'How to Connect Ollama to EchoFlow on Android',
    description:
      'Use Ollama from your Android phone with EchoFlow. Network setup, security considerations and how to chat with self-hosted models on your home server or LAN.',
    primaryKeyword: 'use Ollama on Android',
    secondaryKeywords: [
      'Ollama Android client',
      'connect Android to Ollama',
      'self-hosted AI Android',
    ],
    intent: 'informational',
  },
  guidePdf: {
    path: '/guides/chat-with-pdf',
    title: 'How to Chat with PDFs on Android Using EchoFlow',
    description:
      'Upload a PDF to EchoFlow, pick a model, and ask questions. Summarise chapters, extract facts, compare documents and study with AI on your Android device.',
    primaryKeyword: 'chat with PDF Android',
    secondaryKeywords: [
      'ask questions about a PDF',
      'AI PDF reader Android',
      'AI document analysis app',
    ],
    intent: 'informational',
  },

  // Features
  intelligentUi: {
    path: '/intelligent-ui',
    title: 'Intelligent UI — Interactive AI Widgets Inside Chat on Android | EchoFlow',
    description:
      'EchoFlow Intelligent UI lets AI models answer with live, native widgets — calculators, charts, tables, wizards and games you can touch — right inside the chat on Android.',
    primaryKeyword: 'generative UI AI chat',
    secondaryKeywords: [
      'interactive AI answers',
      'AI chat with widgets',
      'AI generated UI Android',
      'AI calculator in chat',
      'AI charts in chat',
    ],
    intent: 'informational',
  },
  homeScreenWidgets: {
    path: '/home-screen-widgets',
    title: 'AI Home Screen Widgets for Android — Pin What Your AI Builds | EchoFlow',
    description:
      'Pin interactive widgets that an AI model built in chat to your Android home screen. EchoFlow turns Intelligent UI blocks into home-screen widgets you can glance at and refresh.',
    primaryKeyword: 'AI widget Android home screen',
    secondaryKeywords: [
      'AI generated widgets',
      'custom Android widget with AI',
      'AI dashboard widget',
      'make a widget with AI',
    ],
    intent: 'informational',
  },
  voiceMode: {
    path: '/voice-mode',
    title: 'AI Voice Mode for Android — Talk to AI with Your Own Key | EchoFlow',
    description:
      'Have live, two-way voice conversations with AI on Android. EchoFlow voice mode works with ElevenLabs Agents, Gemini Live or OpenAI Realtime using your own API key — with captions and a chat record.',
    primaryKeyword: 'AI voice assistant Android',
    secondaryKeywords: [
      'talk to AI app',
      'AI voice chat Android',
      'OpenAI Realtime Android app',
      'Gemini Live API app',
      'ElevenLabs agent app',
    ],
    intent: 'commercial',
  },
  projects: {
    path: '/projects',
    title: 'AI Projects on Android — Chats, Files & Instructions in One Workspace | EchoFlow',
    description:
      'Group related AI chats, shared instructions and uploaded documents into Projects in EchoFlow on Android. A durable workspace for each subject, stored on your phone.',
    primaryKeyword: 'AI projects app Android',
    secondaryKeywords: [
      'AI workspace app',
      'organise AI chats',
      'ChatGPT projects alternative',
      'AI with custom instructions per project',
    ],
    intent: 'informational',
  },
  artifacts: {
    path: '/artifacts',
    title: 'AI Artifacts on Android — Reports, Pages & Documents with Versions | EchoFlow',
    description:
      'Ask any model to create a page, report or document as an Artifact in EchoFlow. Preview it, read the source, revise it in chat and go back through version history — on Android.',
    primaryKeyword: 'AI artifacts Android',
    secondaryKeywords: [
      'Claude artifacts alternative',
      'AI document generator Android',
      'AI report generator app',
      'AI canvas Android',
    ],
    intent: 'informational',
  },
  echoFusion: {
    path: '/echo-fusion',
    title: 'Echo Fusion — Ask Several AI Models and Get One Best Answer | EchoFlow',
    description:
      'Echo Fusion sends your prompt to multiple AI models, then a judge model compares and combines their answers. Mixture-of-models answers on Android with your own keys.',
    primaryKeyword: 'ask multiple AI models at once',
    secondaryKeywords: [
      'compare AI answers',
      'mixture of models app',
      'AI model ensemble',
      'multi-model AI answer',
    ],
    intent: 'informational',
  },
  echoAdviser: {
    path: '/echo-adviser',
    title: 'Echo Adviser — A Stronger AI Model on Call Mid-Answer | EchoFlow',
    description:
      'Echo Adviser lets your chat model consult a stronger or specialised advisor model during a difficult answer. Fast everyday model, expert help when it matters — on Android.',
    primaryKeyword: 'AI advisor model',
    secondaryKeywords: [
      'use a cheap and a smart AI model together',
      'AI second opinion',
      'reasoning model helper',
    ],
    intent: 'informational',
  },
  echoAgents: {
    path: '/echo-agents',
    title: 'Echo Agents — AI Agents with Search, Fetch & Worker Models | EchoFlow',
    description:
      'Echo Agents gives a model web search and page-fetch tools plus a worker model for delegated subtasks. Run AI agents on Android with your own API keys.',
    primaryKeyword: 'AI agent app Android',
    secondaryKeywords: [
      'AI agents on phone',
      'AI agent with web search',
      'multi-agent AI app',
      'BYOK AI agent',
    ],
    intent: 'informational',
  },
  browserFlow: {
    path: '/browser-flow',
    title: 'Browser Flow — AI That Browses Websites for You on Android | EchoFlow',
    description:
      'Browser Flow gives your AI chat a live remote browser. Watch the model navigate and interact with pages, and approve sensitive actions before they happen.',
    primaryKeyword: 'AI browser agent Android',
    secondaryKeywords: [
      'AI that browses the web',
      'AI web automation app',
      'computer use AI Android',
      'AI browser assistant',
    ],
    intent: 'informational',
  },
  dataAgent: {
    path: '/data-agent',
    title: 'Data Agent — Extract Structured Data from Pages & Files with AI | EchoFlow',
    description:
      'EchoFlow Data Agent pulls structured answers — prices, specs, contacts and other repeated fields — out of web pages and files instead of returning a paragraph.',
    primaryKeyword: 'AI data extraction app',
    secondaryKeywords: [
      'extract data from website AI',
      'AI web scraper app',
      'AI table extraction',
      'structured data from PDF AI',
    ],
    intent: 'informational',
  },
  dictation: {
    path: '/dictation',
    title: 'System-Wide AI Dictation for Android — Speak Into Any App | EchoFlow',
    description:
      'Dictate into any Android app with EchoFlow system-wide dictation (beta). Use your chosen speech-to-text provider and model, separate from your chat model.',
    primaryKeyword: 'AI dictation Android',
    secondaryKeywords: [
      'speech to text any app Android',
      'Deepgram dictation Android',
      'voice typing AI keyboard alternative',
      'system-wide dictation',
    ],
    intent: 'commercial',
  },
  memory: {
    path: '/memory',
    title: 'AI Memory on Android — Opt-In, Bring Your Own Key | EchoFlow',
    description:
      'EchoFlow Memory (beta) lets eligible conversations remember lasting preferences, facts and project context through a memory service you connect. Opt-in and under your control.',
    primaryKeyword: 'AI chat with memory',
    secondaryKeywords: [
      'AI that remembers you',
      'private AI memory',
      'BYOK AI memory',
      'ChatGPT memory alternative',
    ],
    intent: 'informational',
  },
  videoGeneration: {
    path: '/video-generation',
    title: 'AI Video Generator for Android — Text to Video with Your Own Key | EchoFlow',
    description:
      'Generate short AI videos on Android in EchoFlow Imagine. Pick a supported video model and aspect ratio, then refine the result conversationally — bring your own API key.',
    primaryKeyword: 'AI video generator Android',
    secondaryKeywords: [
      'text to video app',
      'AI video generation app',
      'BYOK video generation',
      'OpenRouter video generation',
    ],
    intent: 'commercial',
  },
  ocr: {
    path: '/ocr',
    title: 'EchoOCR — Read Scanned PDFs & Images with AI on Android | EchoFlow',
    description:
      'EchoOCR extracts text from scanned and image-based documents so you can search them and bring them into an AI chat. Document parsing, PDF extraction and on-device OCR on Android.',
    primaryKeyword: 'OCR app Android AI',
    secondaryKeywords: [
      'scanned PDF to text',
      'AI OCR app',
      'chat with scanned PDF',
      'image to text Android',
    ],
    intent: 'informational',
  },
  freeWebSearch: {
    path: '/free-web-search',
    title: 'Free AI Web Search with No API Key — EchoCrawl on Android | EchoFlow',
    description:
      'EchoCrawl gives EchoFlow chats free web search with no search API key. Get current answers with sources on Android, or switch to Exa, Parallel, Firecrawl or OpenRouter search.',
    primaryKeyword: 'free AI search no API key',
    secondaryKeywords: [
      'free web search for AI chat',
      'AI search without API key',
      'EchoCrawl',
      'free AI internet access',
    ],
    intent: 'informational',
  },

  scheduledTasks: {
    path: '/scheduled-tasks',
    title: 'Scheduled AI Tasks on Android — Recurring Prompts & Reminders | EchoFlow',
    description:
      'Ask EchoFlow to run a task on a schedule — daily briefings, weekly summaries or one-time reminders. Create them in plain language and get the result as a notification on Android.',
    primaryKeyword: 'scheduled AI tasks',
    secondaryKeywords: [
      'recurring AI prompts',
      'AI daily briefing app',
      'schedule ChatGPT prompt alternative',
      'AI reminders Android',
    ],
    intent: 'informational',
  },
  spendTracking: {
    path: '/spend-tracking',
    title: 'Track AI API Spend on Android — On-Device Usage Ledger | EchoFlow',
    description:
      'See how much each API key has spent in EchoFlow. An on-device ledger breaks down AI usage cost by provider, model and day — no account, nothing uploaded.',
    primaryKeyword: 'track AI API spending',
    secondaryKeywords: [
      'OpenRouter usage tracker',
      'API cost tracker app',
      'LLM spend tracking',
      'AI usage dashboard Android',
    ],
    intent: 'informational',
  },

  // Providers and model hosts
  providerGroq: {
    path: '/providers/groq',
    title: 'Use Groq on Android — Fast AI Chat with Your Groq API Key | EchoFlow',
    description:
      'Connect your Groq API key to EchoFlow and chat with Groq-hosted open models at high speed on Android. Open-source client, keys stored on your device.',
    primaryKeyword: 'Groq API Android app',
    secondaryKeywords: ['Groq client', 'Groq chat app', 'use Groq with API key'],
    intent: 'commercial',
  },
  providerMistral: {
    path: '/providers/mistral',
    title: 'Use Mistral AI on Android with Your API Key | EchoFlow',
    description:
      'Chat with Mistral models on Android using your own Mistral API key, and use the same key for Voxtral dictation. Switch between Mistral, GPT, Claude and Gemini in one open-source app.',
    primaryKeyword: 'Mistral API Android app',
    secondaryKeywords: ['Mistral AI client', 'Le Chat alternative', 'use Mistral with API key'],
    intent: 'commercial',
  },
  providerTogether: {
    path: '/providers/together',
    title: 'Together AI on Android — Open-Source Models with Your API Key | EchoFlow',
    description:
      'Use Together AI on Android with your own API key and chat with its catalogue of open-weight models in EchoFlow. Keys and chats stay on your device.',
    primaryKeyword: 'Together AI Android app',
    secondaryKeywords: ['Together AI client', 'open-weight models on Android', 'Together API chat app'],
    intent: 'commercial',
  },
  providerXai: {
    path: '/providers/xai-grok',
    title: 'Use Grok on Android with Your xAI API Key | EchoFlow',
    description:
      'Chat with xAI Grok models on Android using your own xAI API key. EchoFlow lets you switch between Grok, GPT, Claude and Gemini in one open-source app with local chat history.',
    primaryKeyword: 'Grok API Android app',
    secondaryKeywords: [
      'xAI API client',
      'use Grok with API key',
      'Grok alternative app',
      'Grok BYOK',
    ],
    intent: 'commercial',
  },
  providerCerebras: {
    path: '/providers/cerebras',
    title: 'Cerebras on Android — Ultra-Fast AI Chat with Your API Key | EchoFlow',
    description:
      'Connect your Cerebras API key to EchoFlow and chat with Cerebras-hosted models at very high token speeds on Android. Open-source client, keys stored on your device.',
    primaryKeyword: 'Cerebras API Android',
    secondaryKeywords: [
      'Cerebras inference app',
      'fastest AI chat app',
      'Cerebras client',
    ],
    intent: 'commercial',
  },
  providerSarvam: {
    path: '/providers/sarvam',
    title: 'Sarvam AI on Android — Indian-Language AI Chat with Your Key | EchoFlow',
    description:
      'Use Sarvam AI on Android with your own Sarvam API key: Indian-language chat alongside GPT, Claude and Gemini, plus dictation in 22 Indian languages and English.',
    primaryKeyword: 'Sarvam AI app',
    secondaryKeywords: [
      'Sarvam API Android',
      'Indian language AI chat app',
      'Hindi AI chatbot',
    ],
    intent: 'commercial',
  },
  huggingFace: {
    path: '/hugging-face-models',
    title: 'Run Hugging Face Models on Android — On-Device AI | EchoFlow',
    description:
      'Search Hugging Face from EchoFlow and run LiteRT-LM and MediaPipe models on your Android phone, or import GGUF files for llama.cpp. Use an access token for gated models.',
    primaryKeyword: 'run Hugging Face model on Android',
    secondaryKeywords: [
      'Hugging Face Android app',
      'LiteRT-LM Android',
      'on-device LLM from Hugging Face',
      'gated model Android',
    ],
    intent: 'informational',
  },
  lmStudio: {
    path: '/providers/lm-studio',
    title: 'LM Studio Android Client — Chat with Your Desktop Models | EchoFlow',
    description:
      'Use LM Studio models from your Android phone. Point EchoFlow at LM Studio’s OpenAI-compatible server on your network and chat with models running on your computer.',
    primaryKeyword: 'LM Studio Android client',
    secondaryKeywords: [
      'LM Studio on phone',
      'LM Studio remote access',
      'LM Studio mobile app',
    ],
    intent: 'informational',
  },
  vllm: {
    path: '/providers/vllm',
    title: 'vLLM Android Client — Chat with Your Self-Hosted Server | EchoFlow',
    description:
      'Connect EchoFlow to a vLLM server through its OpenAI-compatible API and chat with your self-hosted models from Android. Open-source client, no EchoFlow backend.',
    primaryKeyword: 'vLLM Android client',
    secondaryKeywords: [
      'vLLM mobile app',
      'self-hosted LLM client Android',
      'vLLM chat UI',
    ],
    intent: 'informational',
  },
  jan: {
    path: '/providers/jan',
    title: 'Jan Android Client — Use Jan’s Local API Server from Your Phone | EchoFlow',
    description:
      'Chat with models served by Jan on your computer from your Android phone. EchoFlow connects to Jan’s OpenAI-compatible local API server over your network.',
    primaryKeyword: 'Jan AI Android client',
    secondaryKeywords: [
      'Jan local API server',
      'Jan mobile app',
      'Jan AI on phone',
    ],
    intent: 'informational',
  },

  // Guides
  guideVoiceMode: {
    path: '/guides/voice-mode',
    title: 'How to Set Up AI Voice Mode in EchoFlow on Android',
    description:
      'Turn on EchoFlow voice mode with an ElevenLabs, Gemini or OpenAI key and start a live voice call with AI. Setup steps, controls and cost tips.',
    primaryKeyword: 'set up AI voice chat Android',
    secondaryKeywords: [
      'OpenAI Realtime API key setup',
      'Gemini Live API key',
      'ElevenLabs agent setup',
    ],
    intent: 'informational',
  },
  guideIntelligentUi: {
    path: '/guides/intelligent-ui',
    title: 'How to Use Intelligent UI in EchoFlow — Interactive AI Answers',
    description:
      'Turn on Intelligent UI in EchoFlow, choose Balanced or Immersive, and ask for calculators, charts and planners that render as live widgets in chat. Prompts that work well.',
    primaryKeyword: 'how to get interactive AI answers',
    secondaryKeywords: [
      'Intelligent UI setting',
      'AI widget prompts',
      'generative UI prompts',
    ],
    intent: 'informational',
  },
  guideDictation: {
    path: '/guides/system-wide-dictation',
    title: 'How to Dictate into Any Android App with EchoFlow',
    description:
      'Enable EchoFlow system-wide dictation (beta), grant the Android permission it needs and pick a speech-to-text provider. Then dictate into any app on your phone.',
    primaryKeyword: 'dictate into any app Android',
    secondaryKeywords: [
      'enable system-wide dictation',
      'AI speech to text setup Android',
    ],
    intent: 'informational',
  },
  guideFreeSearch: {
    path: '/guides/free-web-search',
    title: 'How to Use Free AI Web Search Without an API Key in EchoFlow',
    description:
      'Give any EchoFlow chat live web search for free with EchoCrawl — no search key needed. When to switch to Exa, Parallel, Firecrawl or OpenRouter search.',
    primaryKeyword: 'AI web search without API key',
    secondaryKeywords: [
      'free search for AI chat',
      'turn on web search AI app',
    ],
    intent: 'informational',
  },
  guideDeepResearch: {
    path: '/guides/deep-research',
    title: 'How to Run Deep Research on Android with EchoFlow',
    description:
      'Start a Deep Research run in EchoFlow, watch its progress, and get a structured, cited report — even if you leave the app. Tips for better research prompts.',
    primaryKeyword: 'deep research on Android',
    secondaryKeywords: [
      'how to use deep research',
      'AI research report app',
      'deep research prompts',
    ],
    intent: 'informational',
  },

  // Comparisons
  altCopilot: {
    path: '/alternatives/copilot',
    title: 'Microsoft Copilot Alternative for Android — Open-Source & Multi-Model | EchoFlow',
    description:
      'Compare EchoFlow with Microsoft Copilot on Android: model choice, your own API keys, local chat storage, research tools and privacy. A fair, factual comparison.',
    primaryKeyword: 'Copilot alternative Android',
    secondaryKeywords: [
      'Microsoft Copilot alternative',
      'open-source Copilot alternative',
      'Copilot vs EchoFlow',
    ],
    intent: 'comparison',
  },
  altChatgptVoice: {
    path: '/alternatives/chatgpt-voice',
    title: 'ChatGPT Voice Mode Alternative for Android — BYOK Voice AI | EchoFlow',
    description:
      'Looking for a ChatGPT voice mode alternative? EchoFlow voice mode runs on ElevenLabs, Gemini Live or OpenAI Realtime with your own key. Compare features and pricing fairly.',
    primaryKeyword: 'ChatGPT voice mode alternative',
    secondaryKeywords: [
      'AI voice chat without subscription',
      'Gemini Live alternative',
      'voice AI with API key',
    ],
    intent: 'comparison',
  },
  bestOpenrouterClients: {
    path: '/alternatives/openrouter-clients',
    title: 'Best OpenRouter Clients for Android — An Honest Comparison | EchoFlow',
    description:
      'Which app should you use for OpenRouter on Android? A fair look at native apps, web clients and self-hosted UIs — including where EchoFlow fits and where others do better.',
    primaryKeyword: 'best OpenRouter client Android',
    secondaryKeywords: [
      'OpenRouter app',
      'OpenRouter mobile client',
      'OpenRouter chat UI',
    ],
    intent: 'comparison',
  },

  changelog: {
    path: '/changelog',
    title: 'EchoFlow Changelog — Release Notes for the Android AI App',
    description:
      'What is new in EchoFlow: release notes for every version of the open-source AI app for Android, pulled from GitHub Releases.',
    primaryKeyword: 'EchoFlow changelog',
    secondaryKeywords: ['EchoFlow release notes', 'EchoFlow latest version', 'EchoFlow update'],
    intent: 'navigational',
  },
};

export function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

export function absoluteImage(path: string): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export const PUBLISHER = {
  '@type': 'Organization',
  name: 'Echo Labs',
  url: SITE_URL,
  email: 'echoflow@echolabs.codes',
  logo: absoluteImage('/brand/echoflow-mark.png'),
  sameAs: [GITHUB_REPO],
};

const SCREENSHOTS = [
  '/brand/shot-home.jpg',
  '/brand/shot-cloud-models.jpg',
  '/brand/shot-web-search.jpg',
  '/brand/shot-deep-research.jpg',
  '/brand/shot-local-models.jpg',
  '/brand/shot-plus-menu.jpg',
];

export function softwareAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: SITE_NAME,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Android 7.0+',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description: TAGLINE,
    downloadUrl: `${GITHUB_REPO}/releases/latest`,
    installUrl: absoluteUrl('/download'),
    releaseNotes: absoluteUrl('/changelog'),
    softwareHelp: absoluteUrl('/guides'),
    url: SITE_URL,
    image: absoluteImage(DEFAULT_OG_IMAGE),
    screenshot: SCREENSHOTS.map(absoluteImage),
    featureList: [
      'Multi-model AI chat with your own API keys',
      'On-device models with LiteRT-LM, MediaPipe and llama.cpp',
      'Ollama and OpenAI-compatible endpoints',
      'Free web search with EchoCrawl',
      'Deep Research with citations',
      'Intelligent UI: interactive widgets in chat',
      'Voice mode',
      'Projects and Artifacts',
      'Image and video generation',
      'System-wide dictation',
    ],
    author: PUBLISHER,
    publisher: PUBLISHER,
    isAccessibleForFree: true,
    license: 'https://opensource.org/licenses/MIT',
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: TAGLINE,
    publisher: PUBLISHER,
  };
}
