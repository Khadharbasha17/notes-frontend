
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')

async function toJSON(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return res.json()
}

export const api = {
  listNotes: () => fetch(`${API_BASE}/notes`).then(toJSON),
  createNote: (data) =>
    fetch(`${API_BASE}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(toJSON),
  updateNote: (id, data) =>
    fetch(`${API_BASE}/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(toJSON),
  deleteNote: (id) => fetch(`${API_BASE}/notes/${id}`, { method: 'DELETE' }),
  shareNote: (id) =>
    fetch(`${API_BASE}/notes/${id}/share`, { method: 'POST' }).then(toJSON),
  getPublic: (slug) => fetch(`${API_BASE}/public/${slug}`).then(toJSON),
}
