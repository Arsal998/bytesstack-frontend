import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, Zap, BarChart3, FileText } from 'lucide-react'

const suggestions = [
  { icon: Zap,       label: 'Summarise Sprint 4 progress' },
  { icon: BarChart3, label: 'Which tasks are at risk of delay?' },
  { icon: FileText,  label: 'Generate meeting summary for today' },
  { icon: Sparkles,  label: 'Suggest sprint allocation for team' },
]

const seedMessages = [
  {
    id: 1, role: 'assistant',
    content: "Hi! I'm Orbit AI. I can help you analyse your projects, summarise meetings, identify blockers, and answer questions about your team's progress. What would you like to explore?",
    ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
]

const autoReplies = {
  'sprint': "**Sprint 4 Summary**\n\nSprint 4 is currently at 68% completion with 3 days remaining.\n\n• ✅ Completed: 14 tasks (58%)\n• 🔄 In Progress: 6 tasks (25%)\n• ⚠️ At Risk: 2 tasks (auth module, dashboard UI)\n\nVelocity is tracking 12% above the previous sprint. I recommend holding a quick sync on the at-risk tasks.",
  'risk': "**Tasks At Risk**\n\nBased on current velocity and due dates, these tasks may not complete on time:\n\n1. **Auth Module** — Alex Johnson · Due Jul 8 · 60% done\n2. **Dashboard UI** — Leo Park · Due Jul 9 · 55% done\n\nRecommendation: Reallocate 2 story points from 'API Docs' to support these tasks.",
  'meeting': "**Meeting Summary — Sprint 4 Planning**\n\nDate: Jul 5, 2025 · Attendees: AJ, SM, LP, RK\n\n**Key Decisions**\n- Sprint goal: ship auth + dashboard\n- Team capacity: 80% (RK out Wed)\n- Risk flagged: API integration delay\n\n**Action Items**\n- AJ: unblock auth by Jul 8\n- LP: complete dashboard wireframes\n- SM: review DB migration PR",
  'default': "Great question! Based on your current project data, I can see that the BytesStack Platform project is progressing well at 68% completion. Your team velocity has improved 12% over the last sprint.\n\nWould you like me to dive deeper into any specific aspect — blockers, team workload, or timeline projections?",
}

function getReply(msg) {
  const m = msg.toLowerCase()
  if (m.includes('sprint') || m.includes('progress') || m.includes('summary')) return autoReplies.sprint
  if (m.includes('risk') || m.includes('delay') || m.includes('block')) return autoReplies.risk
  if (m.includes('meeting') || m.includes('notes')) return autoReplies.meeting
  return autoReplies.default
}

function Message({ msg }) {
  const isAI = msg.role === 'assistant'
  return (
    <div className={`flex gap-3 ${isAI ? '' : 'flex-row-reverse'}`}>
      <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center ${isAI ? 'bg-orbit-accent/20 border border-orbit-accent/30' : 'bg-orbit-surface border border-orbit-border'}`}>
        {isAI ? <Bot size={15} className="text-orbit-accent" /> : <User size={15} className="text-orbit-subtext" />}
      </div>
      <div className={`max-w-[75%] ${isAI ? '' : 'items-end flex flex-col'}`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${isAI ? 'bg-orbit-card border border-orbit-border text-orbit-text rounded-tl-sm' : 'bg-orbit-accent text-white rounded-tr-sm'}`}>
          {msg.content}
        </div>
        <span className="text-xs text-orbit-muted mt-1 px-1">{msg.ts}</span>
      </div>
    </div>
  )
}

export default function AIPage() {
  const [messages, setMessages] = useState(seedMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg) return
    const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: msg, ts }])
    setInput('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: getReply(msg), ts: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full" style={{ maxHeight: 'calc(100vh - 112px)' }}>
      <div className="flex items-center justify-between mb-5 shrink-0">
        <div>
          <h1 className="section-title">AI Assistant</h1>
          <p className="section-sub">Powered by Orbit Intelligence</p>
        </div>
        <span className="flex items-center gap-1.5 badge-green text-xs px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-orbit-green animate-pulse" />Online
        </span>
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="grid grid-cols-2 gap-3 mb-5 shrink-0">
          {suggestions.map(({ icon: Icon, label }) => (
            <button key={label} onClick={() => send(label)} className="card-hover flex items-center gap-3 text-left p-3">
              <Icon size={16} className="text-orbit-accent shrink-0" />
              <span className="text-xs text-orbit-subtext">{label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map(m => <Message key={m.id} msg={m} />)}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-orbit-accent/20 border border-orbit-accent/30 flex items-center justify-center shrink-0">
              <Bot size={15} className="text-orbit-accent" />
            </div>
            <div className="bg-orbit-card border border-orbit-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              {[0,1,2].map(i => <span key={i} className="w-2 h-2 rounded-full bg-orbit-accent/60 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="shrink-0 flex gap-3 items-end">
        <div className="flex-1 relative">
          <textarea
            rows={1}
            className="input w-full resize-none pr-12 py-3 text-sm"
            placeholder="Ask anything about your projects…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
            style={{ minHeight: 44, maxHeight: 120 }}
          />
        </div>
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="btn-primary p-3 shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
