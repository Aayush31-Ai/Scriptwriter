# Viral Reel Script Writer

A React + Vite frontend app that turns a boring topic into a high-retention 30-second reel script using AI.

## Features

- AI-generated reel script with:
  - Hook (0-3s pattern interrupt)
  - 3 punchy value points + visual cues
  - CTA loop
  - Caption styling suggestions (fonts + hex colors)
  - Music BPM recommendation
- Service-oriented AI layer in `src/services/openai.service.ts`
- Dark-themed glassmorphism UI (Tailwind CSS)
- GSAP animations:
  - Custom loading spinner
  - Staggered reveal of generated script lines

## Tech Stack

- React (Hooks: `useState`, `useEffect`)
- Vite
- Tailwind CSS
- GSAP
- OpenAI SDK (`openai`) with Groq OpenAI-compatible endpoint

## Project Structure

```text
src/
  components/
    InputSection.jsx
    LoadingSpinner.jsx
    ScriptDisplay.jsx
  services/
    openai.service.ts
  App.jsx
  index.css
```

## Environment Variables

Create a `.env` file in the root:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_AI_MODEL=openai/gpt-oss-20b
```

Default model fallback in code:

- `openai/gpt-oss-20b`

## Install & Run

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## How AI Generation Works

1. User enters topic + tone in `InputSection`.
2. `App.jsx` triggers `generateViralScript(topic, tone)`.
3. `openai.service.ts` calls Groq via OpenAI SDK:
   - `baseURL: https://api.groq.com/openai/v1`
   - `dangerouslyAllowBrowser: true`
4. Response is parsed as strict JSON and normalized.
5. `ScriptDisplay` renders animated output.

## Notes

- This is a frontend-only architecture by design.
- API key is used in-browser (`dangerouslyAllowBrowser: true`), so use restricted keys and rotate regularly.
