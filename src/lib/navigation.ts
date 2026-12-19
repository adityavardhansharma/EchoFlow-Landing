export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export const featureLinks: NavLink[] = [
  { label: 'Models', href: '/models', description: 'Multi-model AI in one app' },
  { label: 'OpenRouter', href: '/openrouter', description: 'OpenRouter Android client' },
  { label: 'Providers & BYOK', href: '/providers', description: 'Bring your own API key' },
  { label: 'Web Search', href: '/web-search', description: 'AI chat with internet access' },
  { label: 'Deep Research', href: '/deep-research', description: 'Multi-step AI research' },
  { label: 'Documents', href: '/documents', description: 'Chat with PDFs and files' },
  { label: 'Imagine', href: '/imagine', description: 'AI image generation' },
  { label: 'Privacy', href: '/privacy', description: 'Local storage, no account' },
  { label: 'Local Models', href: '/local-models', description: 'On-device LLMs' },
  { label: 'Custom Endpoints', href: '/custom-endpoints', description: 'Ollama, LM Studio & more' },
  { label: 'Open Source', href: '/open-source', description: 'GitHub & contributions' },
  { label: 'Intelligent UI', href: '/intelligent-ui', description: 'Interactive widgets in chat' },
  { label: 'Home Screen Widgets', href: '/home-screen-widgets', description: 'Pin what your AI builds' },
  { label: 'Voice Mode', href: '/voice-mode', description: 'Live voice calls with AI' },
  { label: 'Projects', href: '/projects', description: 'Chats, files & instructions together' },
  { label: 'Artifacts', href: '/artifacts', description: 'Reports and pages with versions' },
  { label: 'Echo Fusion', href: '/echo-fusion', description: 'Several models, one answer' },
  { label: 'Echo Adviser', href: '/echo-adviser', description: 'A stronger model on call' },
  { label: 'Echo Agents', href: '/echo-agents', description: 'Agents with search & workers' },
  { label: 'Browser Flow', href: '/browser-flow', description: 'AI that browses for you' },
  { label: 'Data Agent', href: '/data-agent', description: 'Structured data from pages & files' },
  { label: 'Dictation', href: '/dictation', description: 'Dictate into any app' },
  { label: 'Memory', href: '/memory', description: 'Opt-in AI memory' },
  { label: 'Video Generation', href: '/video-generation', description: 'Text to video' },
  { label: 'EchoOCR', href: '/ocr', description: 'Read scanned documents' },
  { label: 'Free Web Search', href: '/free-web-search', description: 'EchoCrawl, no key needed' },
  { label: 'Scheduled Tasks', href: '/scheduled-tasks', description: 'Recurring AI tasks' },
  { label: 'Spend Tracking', href: '/spend-tracking', description: 'What each key has spent' },
];

export const providerLinks: NavLink[] = [
  { label: 'Grok (xAI)', href: '/providers/xai-grok' },
  { label: 'Cerebras', href: '/providers/cerebras' },
  { label: 'Sarvam AI', href: '/providers/sarvam' },
  { label: 'Groq', href: '/providers/groq' },
  { label: 'Mistral', href: '/providers/mistral' },
  { label: 'Together AI', href: '/providers/together' },
  { label: 'Hugging Face models', href: '/hugging-face-models' },
  { label: 'LM Studio', href: '/providers/lm-studio' },
  { label: 'vLLM', href: '/providers/vllm' },
  { label: 'Jan', href: '/providers/jan' },
];

export const resourceLinks: NavLink[] = [
  { label: 'Download', href: '/download' },
  { label: 'Guides', href: '/guides' },
  { label: 'Alternatives', href: '/alternatives' },
  { label: 'Changelog', href: '/changelog' },
];

export const alternativeLinks: NavLink[] = [
  { label: 'ChatGPT alternative', href: '/alternatives/chatgpt' },
  { label: 'Claude alternative', href: '/alternatives/claude' },
  { label: 'Perplexity alternative', href: '/alternatives/perplexity' },
  { label: 'Poe alternative', href: '/alternatives/poe' },
  { label: 'Gemini alternative', href: '/alternatives/gemini' },
  { label: 'Copilot alternative', href: '/alternatives/copilot' },
  { label: 'Grok alternative', href: '/alternatives/grok' },
  { label: 'Chatbox alternative', href: '/alternatives/chatbox' },
  { label: 'ChatGPT voice alternative', href: '/alternatives/chatgpt-voice' },
  { label: 'Best OpenRouter clients', href: '/alternatives/openrouter-clients' },
  { label: 'All comparisons', href: '/alternatives' },
];

export const guideLinks: NavLink[] = [
  { label: 'Use your own API key', href: '/guides/use-your-own-api-key' },
  { label: 'Connect Ollama', href: '/guides/connect-ollama' },
  { label: 'Chat with PDFs', href: '/guides/chat-with-pdf' },
  { label: 'Set up voice mode', href: '/guides/voice-mode' },
  { label: 'Use Intelligent UI', href: '/guides/intelligent-ui' },
  { label: 'System-wide dictation', href: '/guides/system-wide-dictation' },
  { label: 'Free web search', href: '/guides/free-web-search' },
  { label: 'Run Deep Research', href: '/guides/deep-research' },
];
