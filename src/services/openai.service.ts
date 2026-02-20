import OpenAI from 'openai'

export interface ViralScript {
  hook: string
  body: Array<{
    point: string
    visualCue: string
  }>
  cta: string
  styling: {
    fontStyles: string[]
    captionHexColors: string[]
    musicBpm: string
  }
}

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY
const AI_MODEL = import.meta.env.VITE_AI_MODEL || 'openai/gpt-oss-20b'

const openai = new OpenAI({
  apiKey: GROQ_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
  dangerouslyAllowBrowser: true,
})

const VIRAL_SYSTEM_PROMPT = `
Act as a Viral Reel Growth Hacker. Transform the user's input into a high-retention 30-second script.

Output strictly as valid JSON with this exact structure:
{
  "hook": "Pattern interrupt hook for 0-3 seconds",
  "body": [
    { "point": "Punchy value point 1", "visualCue": "Visual suggestion 1" },
    { "point": "Punchy value point 2", "visualCue": "Visual suggestion 2" },
    { "point": "Punchy value point 3", "visualCue": "Visual suggestion 3" }
  ],
  "cta": "A seamless CTA that loops back to the start",
  "styling": {
    "fontStyles": ["2-4 font suggestions"],
    "captionHexColors": ["3-5 hex colors"],
    "musicBpm": "Recommended BPM range"
  }
}

Rules:
- Keep language crisp and creator-friendly.
- Make it retention-first, scroll-stopping, and easy to perform on camera.
- Keep to a realistic 30-second structure.
`

const normalizeScript = (raw: any): ViralScript => {
  const safeBody = Array.isArray(raw?.body) ? raw.body.slice(0, 3) : []
  while (safeBody.length < 3) {
    safeBody.push({ point: 'Add a sharp value point.', visualCue: 'Quick jump cut.' })
  }

  return {
    hook: String(raw?.hook ?? '').trim(),
    body: safeBody.map((entry: any) => ({
      point: String(entry?.point ?? '').trim(),
      visualCue: String(entry?.visualCue ?? '').trim(),
    })),
    cta: String(raw?.cta ?? '').trim(),
    styling: {
      fontStyles: Array.isArray(raw?.styling?.fontStyles)
        ? raw.styling.fontStyles.map((font: unknown) => String(font))
        : ['Poppins Bold', 'Manrope SemiBold'],
      captionHexColors: Array.isArray(raw?.styling?.captionHexColors)
        ? raw.styling.captionHexColors.map((color: unknown) => String(color))
        : ['#F8FAFC', '#22D3EE', '#FB7185'],
      musicBpm: String(raw?.styling?.musicBpm ?? '105-120 BPM'),
    },
  }
}

export const generateViralScript = async (
  topic: string,
  tone: string,
): Promise<ViralScript> => {
  if (!GROQ_KEY) {
    throw new Error('Missing VITE_GROQ_API_KEY in your environment.')
  }

  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.9,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: VIRAL_SYSTEM_PROMPT },
      {
        role: 'user',
        content: `Topic: "${topic.trim()}"\nTone: "${tone}"\nCreate the best viral reel script now.`,
      },
    ],
  })

  const content = completion.choices[0]?.message?.content
  if (!content) {
    throw new Error('No AI content returned.')
  }

  try {
    const parsed = JSON.parse(content)
    return normalizeScript(parsed)
  } catch {
    throw new Error('AI response was not valid JSON.')
  }
}
