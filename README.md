# ASTRA AI

A premium, responsive AI chat application with optional live web search and source links.

## Features

- Bengali (including Banglish input) and English responses
- AI answers through the OpenAI Chat Completions API
- Tool-directed web search through Tavily
- Source links displayed under answers
- Responsive dark interface with optional light appearance
- Local conversation history, copy answers, and Markdown export
- API keys kept on the server, never in browser code

## Deploy

1. Push this repository to GitHub.
2. Import `Mihsanai/Astra-ai-` into Vercel.
3. In Vercel → Project Settings → Environment Variables, add:
   - `OPENAI_API_KEY` — your OpenAI API key
   - `TAVILY_API_KEY` — your Tavily API key (enables web search)
   - `OPENAI_MODEL` — optional; defaults to `gpt-4o-mini`
4. Deploy. Redeploy after changing environment variables.

The API keys must only be stored as Vercel environment variables. Never put them in `index.html`, `app.js`, or any public GitHub file.

## Run locally

Install Node.js and Vercel CLI, then run:

```bash
npm install -g vercel
vercel dev
```

Add the environment variables to your Vercel project or local environment before testing.

## Important

The website's source code can be public, but API credentials must remain private. OpenAI and Tavily may charge for API usage according to their own pricing and account terms. A live deployment is not functional until the required keys are configured. Web search is unavailable if `TAVILY_API_KEY` is not set.
