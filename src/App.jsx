import { useEffect, useState } from 'react'
import InputSection from './components/InputSection'
import LoadingSpinner from './components/LoadingSpinner'
import ScriptDisplay from './components/ScriptDisplay'
import { generateViralScript } from './services/openai.service'

function App() {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('Bold')
  const [script, setScript] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (error) setError('')
  }, [topic, tone])

  const handleGenerateScript = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic first.')
      return
    }

    setLoading(true)
    setError('')
    try {
      const response = await generateViralScript(topic, tone)
      setScript(response)
    } catch (err) {
      setScript(null)
      setError(err instanceof Error ? err.message : 'Unable to generate script.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-10 font-body text-slate-100 sm:px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-120px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute bottom-[-160px] right-[-40px] h-[320px] w-[320px] rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">
            Frontend-Only AI Architect
          </p>
          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Viral Reel Script Writer
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-300 sm:text-base">
            Input a boring topic and generate a 30-second viral script with hooks,
            punchy value points, visual cues, CTA loop, caption styling, and music BPM.
          </p>
        </header>

        <InputSection
          topic={topic}
          tone={tone}
          loading={loading}
          onTopicChange={setTopic}
          onToneChange={setTone}
          onSubmit={handleGenerateScript}
        />

        {error && (
          <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        {loading && <LoadingSpinner />}

        {!loading && script && (
          <ScriptDisplay script={script} key={`${script.hook}-${script.cta}`} />
        )}
      </div>
    </main>
  )
}

export default App
