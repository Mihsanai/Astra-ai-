# ASTRA AI — General Relativity Tutor

ASTRA AI is a focused General Relativity learning interface inspired by the subject structure of Misner, Thorne, and Wheeler's *Gravitation* (MTW).

## Current GR Tutor features

- Searchable, topic-filtered question bank with 9 original questions.
- Foundation, undergraduate, graduate, and advanced levels.
- Conceptual questions, derivations, and worked explanations.
- Question detail view with a button to ask ASTRA AI for a deeper explanation.
- Bengali-first interface and responsive layout.
- Local browser conversation history.
- A transparent local question-bank fallback when the AI backend is unavailable.

The questions are independently written around GR topics; MTW exercise text and solutions are not reproduced.

## AI chat deployment

The question bank is static and can be hosted on GitHub Pages. The generative AI chat endpoint in `api/chat.js` requires a serverless deployment such as Vercel and server-side environment variables:

- `OPENAI_API_KEY` — required for AI answers.
- `TAVILY_API_KEY` — optional; enables web search.
- `OPENAI_MODEL` — optional; defaults to `gpt-4o-mini`.

Do not put API keys in browser JavaScript or public GitHub files. AI provider usage may incur charges. The site is not a live generative AI service until the backend is deployed and configured.

## Run locally

Install Node.js and Vercel CLI, then run:

```bash
npm install -g vercel
vercel dev
```

Configure the environment variables in the Vercel project or local environment before testing the AI chat.
