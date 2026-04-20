# Dream Home Studio

A cozy, modern quiz-to-AI dream home generator. Six warm questions turn into a custom AI-rendered home — yours to download and share. Links to your Beehiiv newsletter for ongoing inspiration.

## Features

- **6-step cozy quiz** with tactile selection UI
- **OpenAI image generation** (`gpt-image-1` by default, `dall-e-3` fallback)
- **Server-side API key** — your key never touches the browser
- **Instant HD rendering** (1536×1024), returned as a data URL
- **Download** button saves a PNG locally
- **Share** uses the Web Share API with a clipboard fallback
- **Beehiiv newsletter** embed slot via a single env var
- Warm cream + terracotta palette, Fraunces display type, Inter body

## Getting started

```bash
npm install
cp .env.example .env.local
# open .env.local and paste your OpenAI API key into OPENAI_API_KEY
npm run dev
```

Visit http://localhost:3000.

## Where to put your API key

Open **`.env.local`** (server-side only — gitignored) and set:

```
OPENAI_API_KEY=sk-...your-real-key...
```

The key is read by the server route `app/api/generate/route.ts` via `process.env.OPENAI_API_KEY`. It is **never** included in any client bundle, never sent to the browser, and never visible in network requests made from the user's machine.

## Beehiiv newsletter slot

In `.env.local`, set:

```
NEXT_PUBLIC_BEEHIIV_EMBED_URL=https://embeds.beehiiv.com/your-embed-id
NEXT_PUBLIC_BEEHIIV_URL=https://yourbrand.beehiiv.com
```

You can grab the embed URL from Beehiiv → Settings → Embed. Until you add it, the newsletter section shows a placeholder with the instructions.

## How it works

1. User answers 6 quiz questions → `Answers` object.
2. Client POSTs `{ answers }` to `/api/generate`.
3. Server builds a detailed architectural prompt from the answers (`lib/quiz.ts → buildImagePrompt`).
4. Server calls OpenAI `images/generations` with your key.
5. Server returns a base64 data URL; client renders, downloads, or shares it.

## Project layout

```
app/
  api/generate/route.ts   # server-side image generation
  layout.tsx
  page.tsx                # stage machine: hero → quiz → result
  globals.css
components/
  Hero.tsx
  Quiz.tsx
  Result.tsx
  Newsletter.tsx
  Footer.tsx
lib/
  quiz.ts                 # questions + prompt builder
```
