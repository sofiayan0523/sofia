const AI_BOT_PATTERNS = [
  ["GPTBot", /\bGPTBot\b/i],
  ["ChatGPT-User", /\bChatGPT-User\b/i],
  ["OAI-SearchBot", /\bOAI-SearchBot\b/i],
  ["ClaudeBot", /\bClaudeBot\b/i],
  ["Claude-User", /\bClaude-User\b/i],
  ["PerplexityBot", /\bPerplexityBot\b/i],
  ["Perplexity-User", /\bPerplexity-User\b/i],
  ["Google-Extended", /\bGoogle-Extended\b/i],
  ["Googlebot", /\bGooglebot\b/i],
  ["Bingbot", /\bbingbot\b/i],
  ["Applebot", /\bApplebot\b/i],
  ["Bytespider", /\bBytespider\b/i],
  ["CCBot", /\bCCBot\b/i],
  ["anthropic-ai", /\banthropic-ai\b/i],
  ["cohere-ai", /\bcohere-ai\b/i],
];

const MAX_UA_LENGTH = 120;

export function detectKnownAIBot(userAgent = "") {
  const match = AI_BOT_PATTERNS.find(([, pattern]) => pattern.test(userAgent));
  return match ? match[0] : null;
}

function clampUserAgent(userAgent) {
  return String(userAgent || "").slice(0, MAX_UA_LENGTH);
}

function shouldSamplePath(pathname) {
  return (
    pathname === "/" ||
    pathname === "/robots.txt" ||
    pathname === "/llms.txt" ||
    pathname === "/agent.json" ||
    pathname === "/.well-known/agent.json" ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith("/work/") ||
    pathname.startsWith("/speaker/") ||
    pathname.startsWith("/about/") ||
    pathname.startsWith("/ai-coworker-methodology/")
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const responsePromise = env.__TEST_RESPONSE || fetch(request);

    const userAgent = request.headers.get("user-agent") || "";
    const botName = detectKnownAIBot(userAgent);

    if (botName && shouldSamplePath(url.pathname) && env.SOFIA_BOT_TRAFFIC) {
      // Counting must NEVER break the site. Mounted on sofiayan.cc/*, so any
      // throw here would fail real visitor requests — swallow analytics errors.
      try {
        env.SOFIA_BOT_TRAFFIC.writeDataPoint({
          blobs: [
            botName,
            url.pathname,
            clampUserAgent(userAgent),
            request.cf?.country || "unknown",
          ],
          doubles: [1],
          indexes: [url.hostname],
        });
      } catch (err) {
        // Intentionally ignored: never let counting failures affect responses.
      }
    }

    return responsePromise;
  },
};
