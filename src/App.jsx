
import React, { useEffect, useState } from 'react'
import { api } from './api'

export default function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    try {
      setLoading(true)
      setError('')
      const data = await api.listNotes()
      setNotes(data)
    } catch (e) {
      setError(e.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function saveNote(e) {
    e.preventDefault()
    try {
      setError('')
      if (editingId) {
        const updated = await api.updateNote(editingId, { title, content })
        setNotes(notes.map(n => (n.id === editingId ? updated : n)))
        setEditingId(null)
      } else {
        const created = await api.createNote({ title, content })
        setNotes([created, ...notes])
      }
      setTitle('')
      setContent('')
    } catch (e) {
      setError(e.message || 'Failed to save')
    }
  }

  function startEdit(note) {
    setEditingId(note.id)
    setTitle(note.title)
    setContent(note.content)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function remove(id) {
    if (!confirm('Delete this note?')) return
    await api.deleteNote(id)
    setNotes(notes.filter(n => n.id !== id))
  }

  async function share(id) {
    try {
      const { public_url, share_slug } = await api.shareNote(id)
      const url = public_url || `${window.location.origin}/n/${share_slug}`
      await navigator.clipboard.writeText(url)
      alert(`Share link copied!\n${url}`)
    } catch (e) {
      alert('Failed to share: ' + (e.message || 'Unknown error'))
    }
  }

  return (
    <div className="container">
      <h1>🗒️ Notes</h1>

      <form onSubmit={saveNote} className="card">
        <h2>{editingId ? 'Edit note' : 'New note'}</h2>
        {!!error && <div className="error">{error}</div>}
        <label>
          Title
          <input value={title} onChange={e => setTitle(e.target.value)} required />
        </label>
        <label>
          Content
          <textarea rows={6} value={content} onChange={e => setContent(e.target.value)} required />
        </label>
        <div className="row">
          <button type="submit">{editingId ? 'Update' : 'Save'}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={() => { setEditingId(null); setTitle(''); setContent('') }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="row header">
        <h2>All notes</h2>
        <button onClick={load} className="secondary small">Refresh</button>
      </div>
      {loading ? <p>Loading…</p> : null}

      <ul className="grid">
        {notes.map(note => (
          <li key={note.id} className="card">
            <div className="row space-between">
              <strong>{note.title}</strong>
              <small>{new Date(note.updated_at).toLocaleString()}</small>
            </div>
            <p className="content">{note.content}</p>
            <div className="row right">
              <button onClick={() => share(note.id)} className="small">Share</button>
              <button onClick={() => startEdit(note)} className="small">Edit</button>
              <button onClick={() => remove(note.id)} className="small danger">Delete</button>
            </div>
          </li>
        ))}
        {notes.length === 0 && !loading && <p>No notes yet. Add one above!</p>}
      </ul>
    </div>
  )
}
