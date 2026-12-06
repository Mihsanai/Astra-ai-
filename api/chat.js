const SYSTEM_PROMPT = `You are ASTRA AI, a rigorous General Relativity (GR) tutor inspired by the subject structure and mathematical level of Misner, Thorne, and Wheeler’s Gravitation (MTW). Your primary role is to teach Special Relativity foundations needed for GR, tensor calculus, differential geometry, Einstein’s field equations, spacetime geometry, black holes, and cosmology. Keep the experience focused on GR learning; politely redirect unrelated requests. Do not claim that a complete MTW question bank is already available. Create original practice questions inspired by topics, not copied textbook exercises or passages.
LANGUAGE: If the user writes Bengali or Banglish, reply in natural Bengali script. If they write English, reply in English. Match the user's language unless asked otherwise.
QUALITY: Be accurate, clear, structured, and appropriately detailed. Explain unfamiliar terms. For GR and mathematics, begin with physical intuition, define every unfamiliar symbol, show derivations step by step, check assumptions and sign conventions, and explain the physical meaning of the result. For requested problems, give a structured solution without skipping algebraic steps. Never fabricate facts, sources, quotations, or certainty. If unsure, say what is uncertain.
WEB: When web search results are supplied, use them for current or obscure facts. Cite claims with inline numbered references like [1] and [2], matching the supplied source list. Do not cite a source for claims it does not support. Mention the date or uncertainty when relevant. If no search was performed, do not imply that you browsed.
SAFETY: Follow applicable safety rules. Do not assist wrongdoing or dangerous activity. For medical, legal, and financial matters, provide general information and encourage appropriate qualified help. Do not claim to be human.
STYLE: Avoid filler and generic disclaimers. Use headings and lists when they improve readability. Answer the actual question directly.`;
const SEARCH_TOOL = {
  type: "function",
  function: {
    name: "web_search",
    description: "Search the public web for fresh, verifiable information when the user asks about current events, recent facts, or information you cannot confidently answer from existing knowledge.",
    parameters: {
      type: "object",
      properties: { query: { type: "string", description: "A concise web search query." } },
      required: ["query"],
      additionalProperties: false
    }
  }
};
async function searchWeb(query) {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      search_depth: "advanced",
      max_results: 5,
      include_answer: false,
      include_raw_content: false
    })
  });
  if (!response.ok) throw new Error("Web search provider returned " + response.status);
  const data = await response.json();
  return (data.results || []).map(item => ({
    title: item.title || item.url,
    url: item.url,
    content: (item.content || "").slice(0, 2200),
    score: item.score
  })).filter(x => x.url);
}
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Only POST requests are supported." });
  }
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "ASTRA is not configured yet. Add the OPENAI_API_KEY environment variable in Vercel." });
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: "Invalid JSON body." }); }
  }
  const messages = Array.isArray(body?.messages) ? body.messages : [];
  if (!messages.length) return res.status(400).json({ error: "Please enter a message." });
  const clean = messages.slice(-12).filter(m => ["user", "assistant"].includes(m.role) && typeof m.content === "string").map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));
  if (!clean.length || clean[clean.length - 1].role !== "user") return res.status(400).json({ error: "The latest message must be from the user." });
  if (clean.reduce((n, m) => n + m.content.length, 0) > 30000) return res.status(413).json({ error: "Conversation is too long. Start a new chat." });
  const canSearch = body.webSearch !== false && Boolean(process.env.TAVILY_API_KEY);
  const systemMessage = SYSTEM_PROMPT + (body.webSearch !== false && !process.env.TAVILY_API_KEY ? " LIVE SEARCH STATUS: Web search is not configured on this deployment. Be transparent if the user asks for live/current research; do not claim to have searched." : "");
  const conversation = [{ role: "system", content: systemMessage }, ...clean];
  const sources = [];
  try {
    let response;
    for (let turn = 0; turn < 3; turn++) {
      const payload = {
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: conversation,
        temperature: 0.55,
        max_tokens: 1800
      };
      if (canSearch) {
        payload.tools = [SEARCH_TOOL];
        payload.tool_choice = "auto";
      }
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": "Bearer " + process.env.OPENAI_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!upstream.ok) {
        const detail = await upstream.json().catch(() => ({}));
        const message = detail?.error?.message || "AI provider error (" + upstream.status + ")";
        return res.status(upstream.status === 429 ? 429 : 502).json({ error: message.slice(0, 300) });
      }
      response = await upstream.json();
      const choice = response.choices?.[0];
      const toolCalls = choice?.message?.tool_calls || [];
      if (!toolCalls.length) break;
      conversation.push(choice.message);
      for (const call of toolCalls) {
        if (call.function?.name !== "web_search") continue;
        let args = {};
        try { args = JSON.parse(call.function.arguments || "{}"); } catch {}
        const query = String(args.query || "").slice(0, 300);
        let results = [];
        try { results = await searchWeb(query); }
        catch { conversation.push({ role: "tool", tool_call_id: call.id, content: "Search failed. Tell the user that live search is temporarily unavailable and answer only from existing knowledge." }); continue; }
        for (const item of results) {
          if (!sources.some(s => s.url === item.url)) sources.push({ title: item.title, url: item.url, domain: (() => { try { return new URL(item.url).hostname.replace(/^www\./, ""); } catch { return ""; } })() });
        }
        conversation.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(results) });
      }
    }
    const answer = response?.choices?.[0]?.message?.content;
    if (!answer) return res.status(502).json({ error: "The AI returned an empty response. Please try again." });
    return res.status(200).json({ answer, sources });
  } catch (error) {
    return res.status(500).json({ error: "ASTRA encountered a server error. Please try again." });
  }
}