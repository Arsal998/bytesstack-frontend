import { useState } from 'react'
import { Plus, Search, FileText, Users, Calendar, Trash2, Edit3 } from 'lucide-react'
import { notes as initialNotes } from '../../data/mockData'

const tagColors = {
  Sprint:    'badge-purple',
  Client:    'badge-cyan',
  Technical: 'badge-orange',
  Design:    'badge-green',
}

export default function NotesPage() {
  const [notes, setNotes] = useState(initialNotes)
  const [search, setSearch] = useState('')
  const [active, setActive] = useState(initialNotes[0])
  const [editing, setEditing] = useState(false)
  const [editContent, setEditContent] = useState(active.content)

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  )

  const selectNote = (n) => {
    setActive(n)
    setEditContent(n.content)
    setEditing(false)
  }

  const saveEdit = () => {
    const updated = notes.map(n => n.id === active.id ? { ...n, content: editContent } : n)
    setNotes(updated)
    setActive({ ...active, content: editContent })
    setEditing(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Meeting Notes</h1>
          <p className="section-sub">{notes.length} notes saved</p>
        </div>
        <button className="btn-primary"><Plus size={16} />New Note</button>
      </div>

      <div className="grid lg:grid-cols-3 gap-5" style={{ minHeight: 500 }}>
        {/* Notes list */}
        <div className="card p-0 overflow-hidden flex flex-col">
          <div className="p-3 border-b border-orbit-border">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-orbit-muted" />
              <input className="input pl-9 text-xs py-2" placeholder="Search notes…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="overflow-y-auto flex-1">
            {filtered.map(note => (
              <button
                key={note.id}
                onClick={() => selectNote(note)}
                className={`w-full text-left px-4 py-3.5 border-b border-orbit-border/50 hover:bg-orbit-surface transition-colors ${active?.id === note.id ? 'bg-orbit-accent/5 border-l-2 border-l-orbit-accent' : ''}`}
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <p className="text-sm font-medium text-orbit-text line-clamp-1">{note.title}</p>
                  <span className={`${tagColors[note.tag] || 'badge-gray'} shrink-0`}>{note.tag}</span>
                </div>
                <p className="text-xs text-orbit-muted line-clamp-2 leading-relaxed">{note.content}</p>
                <div className="flex items-center gap-1 mt-2 text-orbit-muted text-xs">
                  <Calendar size={10} />{note.date}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Note detail */}
        <div className="card lg:col-span-2 flex flex-col gap-4">
          {active ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-orbit-text">{active.title}</h2>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-orbit-muted">
                    <span className="flex items-center gap-1"><Calendar size={11} />{active.date}</span>
                    <span className="flex items-center gap-1"><Users size={11} />{active.attendees.join(', ')}</span>
                    <span className={tagColors[active.tag] || 'badge-gray'}>{active.tag}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-ghost py-1.5 px-2.5 text-xs" onClick={() => setEditing(!editing)}>
                    <Edit3 size={13} />{editing ? 'Cancel' : 'Edit'}
                  </button>
                  {editing && <button className="btn-primary py-1.5 px-3 text-xs" onClick={saveEdit}>Save</button>}
                </div>
              </div>

              <div className="h-px bg-orbit-border" />

              {editing ? (
                <textarea
                  className="input flex-1 resize-none text-sm leading-relaxed min-h-[220px]"
                  value={editContent}
                  onChange={e => setEditContent(e.target.value)}
                />
              ) : (
                <p className="text-orbit-subtext text-sm leading-relaxed flex-1">{active.content}</p>
              )}

              <div className="border-t border-orbit-border pt-4">
                <p className="text-xs font-semibold text-orbit-muted mb-2">Attendees</p>
                <div className="flex gap-2 flex-wrap">
                  {active.attendees.map(a => (
                    <span key={a} className="w-8 h-8 rounded-full bg-orbit-accent/20 border border-orbit-accent/30 flex items-center justify-center text-xs font-bold text-orbit-accent">{a}</span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-orbit-muted gap-3">
              <FileText size={36} className="opacity-30" />
              <p className="text-sm">Select a note to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
