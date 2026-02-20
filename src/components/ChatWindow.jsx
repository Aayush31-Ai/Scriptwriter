import { useEffect, useRef } from 'react'

function ChatWindow({ messages, input, onInputChange, onSend, loading }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-glass backdrop-blur-xl sm:p-6">
      <div className="max-h-[360px] space-y-3 overflow-y-auto pr-2">
        {messages.map((message, index) => {
          const isAssistant = message.role === 'assistant'

          return (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isAssistant
                    ? 'border border-sky-400/25 bg-sky-500/10 text-sky-100'
                    : 'border border-emerald-400/25 bg-emerald-500/10 text-emerald-100'
                }`}
              >
                {message.text}
              </div>
            </div>
          )
        })}
        <div ref={endRef} />
      </div>

      <div className="mt-4 flex gap-3">
        <textarea
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          placeholder="Ask about career options, transitions, salaries, or a focused learning plan..."
          className="min-h-[90px] flex-1 resize-y rounded-2xl border border-white/15 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none ring-sky-300/40 transition focus:ring-2"
        />
        <button
          onClick={onSend}
          disabled={loading}
          className="h-fit rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Thinking...' : 'Send'}
        </button>
      </div>
    </section>
  )
}

export default ChatWindow
