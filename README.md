# Spur AI Chat Agent - Founding Engineer Take-Home

This project is a mini AI support agent for a live chat widget, built as part of the Spur take-home assignment.

## Tech Stack
- **Backend**: Node.js, Express, TypeScript, Prisma (v7), SQLite.
- **Frontend**: SvelteKit, Vanilla CSS.
- **LLM**: Google Gemini (model: `gemini-1.5-flash`).
- **Database**: SQLite (local persistence).

## Features
- **Premium UI**: Sleek landing page with a smooth-scrolling shampoo carousel.
- **AI Chat Widget**: Bottom-left persistent chat panel with typing indicators and auto-scroll.
- **Contextual AI**: Generates responses using Gemini with a persistence-backed conversation history.
- **Robustness**: Input validation via Zod, error handling for LLM failures, and clean fallback states.
- **Domain Knowledge**: Seeded with "Spur Essentials" store policies (Shipping, Returns, Hours).

## Setup & Running Locally

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Backend Setup
```bash
cd backend
npm install
# Create .env file and add your GEMINI_API_KEY
echo "DATABASE_URL=\"file:./dev.db\"\nPORT=3000\nGEMINI_API_KEY=your_key_here" > .env
# Initialize DB
npx prisma migrate dev --name init
# Start server
npm run start # or npx ts-node src/server.ts
```

### 3. Frontend Setup
```bash
cd frontend
npm install
# Start dev server
npm run dev -- --port 5173
```
Open `http://localhost:5173` to see the app.

## Architecture

### Backend Structure
- `src/server.ts`: Configures Express, CORS, and Middlewares.
- `src/routes/chat.ts`: Main API logic. Handles session management, DB persistence, and LLM orchestration.
- `src/services/llm.ts`: Encapsulated Gemini service. Manages conversation history formatting and system prompting.
- `prisma/`: Database schema and migrations.

### Design Decisions
- **Prisma 7**: Used the latest Prisma for modern DB management, overcoming v7 configuration nuances (hoisting `dotenv` before initialization).
- **Session-based Chat**: Messages are grouped by `sessionId`, allowing memory persistence across page reloads.
- **Svelte 5 (Runes)**: Leveraged the latest Svelte features (`$state`) for clean reactive code in the chat widget.
- **Mock Fallback**: If no API key is provided, the backend returns a friendly "Offline" message instead of crashing.

## LLM Notes
- **Provider**: Google Gemini was chosen for its speed and long context window.
- **Prompting**: Uses a detailed System Prompt to define "Spur Essentials" domain knowledge.
- **History**: Full session history is passed to the LLM to maintain context in multi-turn conversations.

## If I had more time...
- **Redis Integration**: Use Redis for transient session caching.
- **Markdown Support**: Add a markdown renderer for the AI responses to support bolding, lists, etc.
- **Unit/E2E Tests**: Add Playwright tests for the chat flow.
- **Better Carousel**: Use a library like Swiper or keen-slider for even smoother mobile interactions.
