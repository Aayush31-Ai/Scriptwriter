import { useEffect, useState } from 'react'
import ChatWindow from './components/ChatWindow'
import ProfilePanel from './components/ProfilePanel'
import RecommendationPanel from './components/RecommendationPanel'
import TypingIndicator from './components/TypingIndicator'
import { generateCareerGuidance } from './services/openai.service'

const WELCOME_MESSAGE =
  'Tell me your interests and goals, and I will recommend career paths, required skills, and a personalized roadmap.'

function App() {
  const [profile, setProfile] = useState({
    interests: 'AI tools, design, and building products',
    background: 'Beginner coder with strong communication skills',
    weeklyHours: '8-10',
    timeline: '6 months',
  })
  const [messages, setMessages] = useState([{ role: 'assistant', text: WELCOME_MESSAGE }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [guidance, setGuidance] = useState(null)

  useEffect(() => {
    if (error) setError('')
  }, [input, profile, error])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed) {
      setError('Enter a message so I can generate recommendations.')
      return
    }

    const userTurn = { role: 'user', text: trimmed }
    const nextMessages = [...messages, userTurn]

    setInput('')
    setMessages(nextMessages)
    setLoading(true)

    try {
      const response = await generateCareerGuidance({
        message: trimmed,
        profile,
        history: nextMessages,
      })

      setGuidance(response)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: response.assistantMessage },
      ])
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to generate career guidance.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-8 font-body text-slate-100 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-0 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-500/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[320px_1fr]">
        <ProfilePanel profile={profile} setProfile={setProfile} />

        <section className="space-y-6">
          <header className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-sky-300">
              Career Guidance Chatbot
            </p>
            <h1 className="mt-2 font-display text-3xl text-white sm:text-4xl">
              Career Path Recommender
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Get role recommendations, skill priorities, and a personalized learning roadmap in one conversation.
            </p>
          </header>

          <ChatWindow
            messages={messages}
            input={input}
            onInputChange={setInput}
            onSend={handleSend}
            loading={loading}
          />

          {loading && <TypingIndicator />}

          {error && (
            <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          )}

          {guidance && <RecommendationPanel guidance={guidance} />}
        </section>
      </div>
    </main>
  )
}

export default App
