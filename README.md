# Career Path Chatbot

A React + Vite AI chatbot that recommends career paths, required skills, and a personalized learning roadmap.

## What It Does

- Conversational chatbot for career guidance
- Recommends 3 role-aligned career paths
- Lists role-critical skills with levels
- Generates a phased learning roadmap with deliverables and resources
- Personalizes output using your profile (interests, background, weekly hours, timeline)

## Tech Stack

- React (Hooks: `useState`, `useEffect`)
- Tailwind CSS (dark glassmorphism UI)
- GSAP (animated typing indicator + staggered recommendation reveal)
- OpenAI SDK (`openai`) with Groq OpenAI-compatible endpoint
- Vite

## Project Structure

```text
src/
  components/
    ChatWindow.jsx
    ProfilePanel.jsx
    RecommendationPanel.jsx
    TypingIndicator.jsx
  services/
    openai.service.ts
  App.jsx
  index.css
```

## Environment Variables

Create `.env` in the project root:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_AI_MODEL=openai/gpt-oss-20b
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## AI Service Design

`src/services/openai.service.ts` contains all AI communication.

- `generateCareerGuidance({ message, profile, history })`
- Sends profile + chat context to model
- Expects strict JSON response containing:
  - `assistantMessage`
  - `careerPaths[]`
  - `requiredSkills[]`
  - `roadmap[]`
- Normalizes output to prevent UI breakage

## Security Note

This is a frontend-only architecture and uses browser-side keys (`dangerouslyAllowBrowser: true`).
Use restricted keys and rotate them regularly.
