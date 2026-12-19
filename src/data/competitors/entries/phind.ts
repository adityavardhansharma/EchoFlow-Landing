import type { Competitor } from '../types';

const entry: Competitor = {
  slug: 'phind',
  name: 'Phind',
  maker: 'Phind (discontinued January 2026)',
  category: 'research',
  verified: 'December 2026',
  seo: {
    title: 'Phind Alternative for Android — Cited Search & Deep Research (2026) | EchoFlow',
    description:
      'Phind shut down in January 2026. EchoFlow replaces cited technical web search and visual answers on Android with free EchoCrawl, Deep Research, BYOK and zero lock-in.',
    primaryKeyword: 'Phind alternative',
    secondaryKeywords: ['Phind alternative Android', 'Phind vs EchoFlow', 'Phind pricing', 'Phind shut down replacement'],
  },
  heading: 'Phind alternative for Android',
  lead: 'Phind shut down its AI search service on 16 January 2026. EchoFlow gives Android users cited web search, background Deep Research and interactive visual answers backed by your own keys—with no single-vendor shutdown risk.',
  overview: [
    '<strong>Phind</strong> was an AI answer engine built for developers, known for pairing live web search with code-focused models (including Phind-70B and Phind-405B) and, in its late-2025 Phind 3 release, interactive visual answers. On 16 January 2026 Phind shut down its hosted service and API, issued prorated refunds to subscribers, and deleted user data on 30 January 2026; only older open-weights models such as Phind-CodeLlama-34B-v2 remain on Hugging Face.',
    'If you are looking for a <strong>Phind alternative</strong> on Android, EchoFlow covers the same job—cited technical search, multi-step research and interactive answers—while keeping your chats on your phone and letting you switch models and search engines freely.',
  ],
  pricing:
    'Checked in December 2026: Phind is no longer operating and has no active plans. Before shutting down on 16 January 2026, third-party records note a free tier alongside Pro (~$20/month) and Business (~$40/user/month) subscriptions; paid users received prorated refunds.',
  platforms: 'Discontinued (formerly web and VS Code extension; no active service)',
  rows: [
    { label: 'Status (Dec 2026)', echoflow: 'Active, open source (MIT)', competitor: 'Shut down on 16 January 2026' },
    { label: 'Price', echoflow: 'Free; pay providers directly', competitor: 'No active plans (formerly ~$20/mo Pro)' },
    { label: 'Web search', echoflow: 'Free EchoCrawl (daily limit) plus Exa, Firecrawl, Parallel, OpenRouter', competitor: 'Formerly live developer web search (offline)' },
    { label: 'Deep research', echoflow: 'Background, multi-step Deep Research with cited reports', competitor: 'No longer available' },
    { label: 'Visual answers', echoflow: 'Intelligent UI interactive widgets in chat', competitor: 'Formerly Phind 3 visual answers (offline)' },
    { label: 'Models', echoflow: 'Any BYOK cloud provider plus offline on-device models', competitor: 'Formerly hosted Phind and third-party models' },
    { label: 'Data ownership', echoflow: 'Stored on your Android device; no EchoFlow backend', competitor: 'Hosted accounts and history deleted 30 Jan 2026' },
    { label: 'Android app', echoflow: 'Native Kotlin and Jetpack Compose app', competitor: 'None (formerly web and VS Code)' },
  ],
  advantages: [
    {
      title: 'No single-vendor shutdown risk',
      body: 'Phind’s sudden closure wiped hosted search history after two weeks’ notice. EchoFlow is <a href="/open-source">MIT-licensed</a> with no backend of its own—your chats stay on your phone, and you can swap <a href="/providers">model providers</a> or run <a href="/local-models">on-device models</a> anytime.',
    },
    {
      title: 'Free cited web search plus bring-your-own search engines',
      body: 'Use <a href="/free-web-search">free EchoCrawl</a> with no API key (daily limit), or connect Exa, Firecrawl, Parallel or OpenRouter <a href="/web-search">web search</a> for deeper technical lookups with linked sources.',
    },
    {
      title: 'Multi-step Deep Research in the background',
      body: 'For harder technical questions, <a href="/deep-research">Deep Research</a> runs multi-step searches in the background and compiles a cited report you can save and revisit on your phone.',
    },
    {
      title: 'Interactive visual answers without lock-in',
      body: 'If you liked Phind 3’s move beyond plain text, EchoFlow’s <a href="/intelligent-ui">Intelligent UI</a> renders interactive widgets directly inside chat (Off, Balanced or Immersive) using your own cloud models, and you can pin them as <a href="/home-screen-widgets">home-screen widgets</a>.',
    },
    {
      title: 'Compare top coding models instead of one wrapper',
      body: 'Connect Anthropic, OpenAI, Google Gemini, DeepSeek via <a href="/openrouter">OpenRouter</a> or other providers directly, or let <a href="/echo-fusion">Echo Fusion</a> combine answers from several models at once.',
    },
  ],
  theirStrengths: [
    'Historically pioneered fast, cited developer search before frontier labs added native web search',
    'Offered a VS Code extension for desktop editor workflows while it operated',
    'Released open-weights code models (such as Phind-CodeLlama-34B-v2) that remain downloadable on Hugging Face',
  ],
  chooseEchoFlow:
    'Choose <strong>EchoFlow</strong> if you want a live, open-source Phind replacement on Android with cited web search, Deep Research, interactive widgets and local data ownership.',
  chooseThem:
    '<strong>Phind</strong> is no longer available as a service. If you need desktop editor integration rather than an Android app, consider a dedicated IDE assistant or a web-based research tool such as <a href="/alternatives/perplexity">Perplexity</a>.',
  faqs: [
    {
      question: 'Is Phind still operating in 2026?',
      answer: 'No. Phind shut down its search engine and API on 16 January 2026 and deleted hosted user data on 30 January 2026. EchoFlow is an active, MIT-licensed Android alternative for cited search and Deep Research.',
    },
    {
      question: 'Can I get free web search in EchoFlow like Phind’s free tier?',
      answer: 'Yes. EchoFlow includes free EchoCrawl web search with a daily limit and no search key required, alongside BYOK options for Exa, Firecrawl, Parallel and OpenRouter search.',
    },
    {
      question: 'Can EchoFlow answer coding questions with frontier models?',
      answer: 'Yes. Connect your own Anthropic, OpenAI, Google Gemini, OpenRouter (including DeepSeek) or Ollama endpoints, or run GGUF and LiteRT-LM models offline on your phone.',
    },
    {
      question: 'Could my EchoFlow chats disappear if a company shuts down?',
      answer: 'No. EchoFlow has no account or cloud backend—chats, Projects and Artifacts are stored on your device, and the entire app is MIT-licensed on GitHub.',
    },
  ],
  sources: [
    { label: 'Phind shutdown discussion (Hacker News, Jan 2026)', url: 'https://news.ycombinator.com/item?id=46594533' },
    { label: 'Phind shutdown and pricing record (UsagePricing)', url: 'https://www.usagepricing.com/blueprint/phind' },
    { label: 'Phind review and shutdown record (LabFin)', url: 'https://labfin.org/phind-review/' },
    { label: 'Phind review (LemonSight)', url: 'https://lemonsight.com/tool/developer/phind' },
  ],
  related: [
    { label: 'Deep Research', href: '/deep-research' },
    { label: 'Free web search', href: '/free-web-search' },
    { label: 'Perplexity alternative', href: '/alternatives/perplexity' },
  ],
};

export default entry;
