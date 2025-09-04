
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../api'

export default function PublicNote() {
  const { slug } = useParams()
  const [note, setNote] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        setError('')
        const data = await api.getPublic(slug)
        setNote(data)
      } catch (e) {
        setError(e.message || 'Not found')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [slug])

  if (loading) return <div className="container"><p>Loading…</p></div>
  if (error) return <div className="container"><p className="error">{error}</p><p><Link to="/">← Back to app</Link></p></div>

  return (
    <div className="container">
      <h1>Public Note</h1>
      <div className="card">
        <h2>{note.title}</h2>
        <p className="content">{note.content}</p>
        <p><small>Last updated: {new Date(note.updated_at).toLocaleString()}</small></p>
      </div>
      <p><Link to="/">← Back to app</Link></p>
    </div>
  )
}
