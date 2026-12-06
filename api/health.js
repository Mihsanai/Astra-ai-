export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Only GET requests are supported." });
  }
  return res.status(200).json({
    status: "ok",
    aiConfigured: Boolean(process.env.OPENAI_API_KEY),
    webSearchConfigured: Boolean(process.env.TAVILY_API_KEY)
  });
}