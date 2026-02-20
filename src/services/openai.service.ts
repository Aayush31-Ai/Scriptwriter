import OpenAI from 'openai'

export interface ProfileInput {
  interests: string
  background: string
  weeklyHours: string
  timeline: string
}

export interface CareerPath {
  role: string
  fitReason: string
  salaryRange: string
  demandLevel: string
}

export interface SkillRecommendation {
  skill: string
  reason: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
}

export interface RoadmapStep {
  phase: string
  duration: string
  focus: string
  deliverables: string[]
  resources: string[]
}

export interface CareerGuidance {
  assistantMessage: string
  careerPaths: CareerPath[]
  requiredSkills: SkillRecommendation[]
  roadmap: RoadmapStep[]
}

interface ChatTurn {
  role: 'user' | 'assistant'
  text: string
}

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY
const AI_MODEL = import.meta.env.VITE_AI_MODEL || 'openai/gpt-oss-20b'

const openai = new OpenAI({
  apiKey: GROQ_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
  dangerouslyAllowBrowser: true,
})

const SYSTEM_PROMPT = `
You are a practical career strategist chatbot.

Your job:
- Recommend 3 realistic career paths.
- List high-impact required skills.
- Build a personalized learning roadmap.

Return strictly valid JSON with this exact shape:
{
  "assistantMessage": "short conversational response (4-7 sentences)",
  "careerPaths": [
    {
      "role": "Career role",
      "fitReason": "Why this fits the user",
      "salaryRange": "Estimated salary range",
      "demandLevel": "High | Medium | Emerging"
    }
  ],
  "requiredSkills": [
    {
      "skill": "Skill name",
      "reason": "Why this skill matters",
      "level": "Beginner | Intermediate | Advanced"
    }
  ],
  "roadmap": [
    {
      "phase": "Phase title",
      "duration": "Time range",
      "focus": "Main focus of this phase",
      "deliverables": ["Portfolio or milestone outcomes"],
      "resources": ["Specific course/book/platform/resource ideas"]
    }
  ]
}

Rules:
- Keep recommendations realistic and actionable.
- Personalize using the user's profile and latest message.
- Roadmap must be sequenced from fundamentals to job-ready outcomes.
- Avoid generic advice.
`

const asString = (value: unknown, fallback = ''): string =>
  typeof value === 'string' ? value.trim() : fallback

const normalizeGuidance = (raw: any): CareerGuidance => {
  const careerPaths = Array.isArray(raw?.careerPaths) ? raw.careerPaths.slice(0, 3) : []
  const requiredSkills = Array.isArray(raw?.requiredSkills)
    ? raw.requiredSkills.slice(0, 8)
    : []
  const roadmap = Array.isArray(raw?.roadmap) ? raw.roadmap.slice(0, 5) : []

  return {
    assistantMessage: asString(
      raw?.assistantMessage,
      'I mapped a personalized direction for you below.',
    ),
    careerPaths: careerPaths.map((path: any) => ({
      role: asString(path?.role, 'Career Path'),
      fitReason: asString(path?.fitReason, 'Strong alignment with your stated goals.'),
      salaryRange: asString(path?.salaryRange, 'Varies by region and experience'),
      demandLevel: asString(path?.demandLevel, 'Medium'),
    })),
    requiredSkills: requiredSkills.map((skill: any) => ({
      skill: asString(skill?.skill, 'Core skill'),
      reason: asString(skill?.reason, 'Essential for role performance.'),
      level: asString(skill?.level, 'Beginner') as
        | 'Beginner'
        | 'Intermediate'
        | 'Advanced',
    })),
    roadmap: roadmap.map((step: any) => ({
      phase: asString(step?.phase, 'Phase'),
      duration: asString(step?.duration, '2-4 weeks'),
      focus: asString(step?.focus, 'Build practical competency.'),
      deliverables: Array.isArray(step?.deliverables)
        ? step.deliverables.map((item: unknown) => String(item)).slice(0, 4)
        : ['Complete one practical milestone.'],
      resources: Array.isArray(step?.resources)
        ? step.resources.map((item: unknown) => String(item)).slice(0, 4)
        : ['Use one course + one project-based resource.'],
    })),
  }
}

export const generateCareerGuidance = async ({
  message,
  profile,
  history,
}: {
  message: string
  profile: ProfileInput
  history: ChatTurn[]
}): Promise<CareerGuidance> => {
  if (!GROQ_KEY) {
    throw new Error('Missing VITE_GROQ_API_KEY in your environment.')
  }

  const serializedHistory = history
    .slice(-6)
    .map((turn) => `${turn.role.toUpperCase()}: ${turn.text}`)
    .join('\n')

  const completion = await openai.chat.completions.create({
    model: AI_MODEL,
    temperature: 0.6,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      {
        role: 'user',
        content: `
User profile:
- Interests: ${profile.interests || 'Not provided'}
- Background: ${profile.background || 'Not provided'}
- Weekly learning hours: ${profile.weeklyHours || 'Not provided'}
- Target timeline: ${profile.timeline || 'Not provided'}

Conversation history:
${serializedHistory || 'No prior turns'}

Latest user message:
${message}
`,
      },
    ],
  })

  const content = completion.choices[0]?.message?.content
  if (!content) {
    throw new Error('No AI content returned.')
  }

  try {
    return normalizeGuidance(JSON.parse(content))
  } catch {
    throw new Error('AI response was not valid JSON.')
  }
}
