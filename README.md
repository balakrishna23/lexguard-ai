# LexGuard: AI contract risk analyzer

Upload a commercial contract (PDF or Word), choose which side you are on, and LexGuard reads it clause by clause, flags the risky ones, scores the contract and suggests redlines. The document and the analysis sit side by side, so clicking a finding jumps to its clause.

## How it works

1. The browser extracts the contract text (`react-pdf` / `pdfjs-dist` for PDF, `mammoth` for .docx).
2. `POST /api/analyze` sends the text and your role to a small Express server, so the AI key stays on the server.
3. `server/services/groq.ts` asks Groq (`llama-3.3-70b-versatile` by default, falling back to `mixtral-8x7b-32768`) for a structured JSON review of each clause.
4. `server/services/scorer.ts` combines the clause findings into one weighted score: liability 35%, indemnification 30%, data privacy 20%, termination 15%.
5. If you are signed in, the analysis is saved to Supabase so recent reviews appear on your dashboard.

## Stack

React 19, Vite, Tailwind CSS v4, Motion, Zustand · Express via `tsx` · Groq API (`groq-sdk`) · Supabase (auth, Postgres, storage).

## Run it locally

```bash
npm install
cp .env.example .env    # fill in your own keys
npm run dev             # Express + Vite on one port via server.ts
```

| Variable | Purpose |
|---|---|
| `GROQ_API_KEY`, `GROQ_MODEL` | Server-side Groq key and optional model override |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Server-side saving of analyses. Never expose the service role key to the browser. |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Client sign-in |

Then run `supabase/schema.sql` in your Supabase project's SQL editor.

## Architecture

```text
Browser (React)  ──POST /api/analyze──▶  Express (server.ts)  ──▶  Groq API
      │                                        │
      └──────────── Supabase (auth, saved analyses) ◀─────┘
```

`PROJECT_HANDOFF.md` has the full request flow and the notes from moving the AI path from Anthropic to Groq.
