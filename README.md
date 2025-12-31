# Spur AI Chat Agent - Founding Engineer Take-Home

This project is a mini AI support agent for a live chat widget, built as part of the Spur take-home assignment.

## Tech Stack
- **Backend**: Node.js, Express, TypeScript, Prisma (v7), PostgreSQL.
- **Frontend**: SvelteKit, Vanilla CSS.
- **LLM**: Google Gemini (model: `gemini-1.5-flash`).
- **Database**: PostgreSQL (Neon/Supabase).

## Features
- **Premium UI**: Sleek landing page with a smooth-scrolling shampoo carousel with edge-blur effects.
- **AI Chat Widget**: Bottom-left persistent chat panel with typing indicators, markdown support, and auto-scroll.
- **Contextual AI**: Generates responses using Gemini with a persistence-backed conversation history.
- **Robustness**: Input validation via Zod, error handling for LLM failures, and clean fallback states.
- **Domain Knowledge**: Seeded with "Spur Essentials" store policies (Shipping, Returns, Hours).

## Deployment

### Backend (Vercel)
1.  **Database**: Use a hosted PostgreSQL. Update `DATABASE_URL` in `.env`.
2.  **Vercel Settings**:
    *   Set **Root Directory** to `backend`.
    *   Set **Build Command** to `npm run build`.
    *   Add **Env Vars**: `DATABASE_URL`, `GEMINI_API_KEY`.
3.  **Sync**: Run `npx prisma db push` locally once to sync schema to the new Postgres DB.

### Frontend (Vercel)
1.  **Vercel Settings**:
    *   Set **Root Directory** to `frontend`.
    *   Add **Env Var**: `PUBLIC_BASE_URL` (the URL of your deployed backend).
2.  Deploy normally as a SvelteKit project.

## Architecture

### Backend Structure
- `src/server.ts`: Configures Express, CORS, and Middlewares.
- `src/routes/chat.ts`: Main API logic. Handles session management, DB persistence, and LLM orchestration.
- `src/services/llm.ts`: Encapsulated Gemini service. Manages conversation history formatting and system prompting.
- `prisma/`: Database schema (Postgres).

### Design Decisions
- **Prisma 7**: Used the latest Prisma for modern DB management.
- **Session-based Chat**: Messages are grouped by `sessionId`, allowing memory persistence across page reloads.
- **Markdown Rendering**: Integrated `marked` for assistant messages to support rich text.
- **Svelte 5 (Runes)**: Leveraged the latest Svelte features (`$state`) for clean reactive code.

## LLM Notes
- **Provider**: Google Gemini was chosen for its speed and long context window.
- **Prompting**: Uses a detailed System Prompt to define "Spur Essentials" domain knowledge.
- **History**: Full session history is passed to the LLM to maintain context.

## If I had more time...
- **Redis Integration**: Use Redis for transient session caching.
- **Unit/E2E Tests**: Add Playwright tests for the chat flow.
- **Admin Dashboard**: A way to view all conversations and analytics.
