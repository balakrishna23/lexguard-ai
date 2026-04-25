# LexGuard Project Handoff

## Overview

LexGuard is a full-stack contract risk analysis app.

- Frontend: React, Vite, Zustand, Tailwind CSS
- Backend: Express served through `tsx server.ts`
- AI provider: Groq via `groq-sdk`
- Auth / persistence: Supabase

The AI path has been migrated away from Anthropic and away from Supabase Edge Functions. Contract analysis now runs through the local Express server.

## Current Architecture

Analysis request flow:

1. Frontend starts analysis from `src/store/analysisStore.ts`
2. Frontend helper in `src/lib/groq.ts` sends `POST /api/analyze`
3. Express route in `server/routes/analyze.ts` receives the request
4. Route calls `server/services/groq.ts`
5. `server/services/groq.ts` sends the prompt to Groq
6. Route returns normalized analysis JSON to the frontend

Supabase is still used for:

- frontend auth session handling
- fetching recent analyses
- optional persistence of analyses on the server when a user token is present

## Key Files

Backend:

- `server.ts`
- `server/routes/analyze.ts`
- `server/routes/reports.ts`
- `server/services/groq.ts`
- `server/services/extractor.ts`
- `server/services/scorer.ts`

Frontend:

- `src/store/analysisStore.ts`
- `src/store/authStore.ts`
- `src/lib/groq.ts`
- `src/lib/supabaseClient.ts`
- `src/types/index.d.ts`
- `src/pages/Dashboard.tsx`
- `src/pages/Analyzer.tsx`

Config:

- `.env`
- `.env.example`
- `package.json`
- `tsconfig.json`
- `supabase/schema.sql`

## What Has Already Been Done

- Replaced server-side Anthropic usage with Groq
- Added `server/services/groq.ts`
- Renamed the server analysis function to `analyzeContract(contractText, role)`
- Added fallback Groq models:
  - `llama-3.3-70b-versatile`
  - `mixtral-8x7b-32768`
- Improved server-side JSON parsing and error logging for Groq responses
- Updated `server/routes/analyze.ts` to use Groq
- Switched frontend analysis away from Supabase Edge Functions
- Updated frontend helper to call local `POST /api/analyze`
- Added explicit `.env` loading in the server entrypoint
- Fixed env templates and missing env variables

## Environment Variables

Server:

- `GROQ_API_KEY`
- `GROQ_MODEL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Frontend:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Important Runtime Notes

- The server entrypoint now loads `.env` before route modules are imported.
- If env values change, the dev server should be fully restarted.
- Frontend analysis no longer depends on Supabase Edge Functions.
- Supabase is still part of auth and persistence flows.

## Known Project State

- `server/services/claude.ts` is now unused and safe to delete.
- `src/types/index.ts` does not exist; the project uses `src/types/index.d.ts`.
- `src/store/analysisStore.ts` still uses `recentAnalyses: any[]`.
- `src/lib/groq.ts` has `analyzeSBOM()` intentionally disabled for now.
- `server/routes/analyze.ts` defaults a missing role to `"customer"` instead of strictly validating it.
- DB writes may happen from both frontend and server flows depending on the path, which could be simplified later.

## Known Working Direction

The intended direction right now is:

- keep using the local Express server for AI analysis
- keep Supabase for auth and persistence
- avoid Supabase Edge Functions unless explicitly reintroduced later

## Current API Behavior

### `POST /api/analyze`

Request body:

```json
{
  "text": "contract text here",
  "role": "customer"
}
```

Response shape is expected to align with the frontend `AnalysisResult` shape:

- `id`
- `fileName`
- `role`
- `overallScore`
- `verdict`
- `description`
- `categories`
- `clauses`
- `createdAt`

### `GET /api/reports`

- Requires Supabase auth token
- Returns recent analyses for the authenticated user

## Current AI Service Notes

`server/services/groq.ts`:

- uses `groq-sdk`
- reads `GROQ_API_KEY` and `GROQ_MODEL` from env
- uses fallback models if the configured model fails
- enforces JSON-only output through the prompt
- parses the returned JSON and logs raw output if parsing fails

## Common Failure Points

If analysis fails, check these first:

1. `.env` exists in repo root
2. `GROQ_API_KEY` is present and valid
3. `groq-sdk` is installed
4. dev server was restarted after env changes
5. Supabase values are valid if auth/persistence is involved

## Recommended Next Steps

1. Delete `server/services/claude.ts`
2. Add strict runtime validation for `role`
3. Replace `recentAnalyses: any[]` with a proper type
4. Decide whether analysis persistence should happen only on the server or only on the client
5. Add request/response typing around `/api/analyze`
6. Add basic route-level test coverage for Groq failure modes

## Suggested Handoff Summary

LexGuard is a React + Express contract risk analysis app. The main AI flow has been migrated from Anthropic and Supabase Edge Functions to Groq through a local Express route at `/api/analyze`. Supabase is still used for auth and data persistence. Env loading has been fixed in `server.ts`, the frontend now calls the local route, and the biggest remaining cleanup items are removing the unused Claude service, tightening types, and simplifying persistence behavior.
