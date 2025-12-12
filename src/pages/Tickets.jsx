import React, { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import Toast from '../components/Toast'

const STORAGE = 'ticketapp_tickets'
const STATUS_OPTIONS = ['open','in_progress','closed']

function loadTickets(){ return JSON.parse(localStorage.getItem(STORAGE) || '[]') }
function saveTickets(t){ localStorage.setItem(STORAGE, JSON.stringify(t)) }

export default function Tickets(){
  const [tickets, setTickets] = useState(loadTickets())
  const [form, setForm] = useState({ title:'', status:'open', description:'', priority:'' })
  const [errors, setErrors] = useState({})
  const [editing, setEditing] = useState(null) // id when editing
  const [toast, setToast] = useState(null)

  useEffect(()=> saveTickets(tickets), [tickets])

  function validate(f){
    const e = {}
    if(!f.title || !f.title.trim()) e.title = 'Title is required'
    if(!STATUS_OPTIONS.includes(f.status)) e.status = 'Status must be open, in_progress or closed'
    if(f.description && f.description.length > 1000) e.description = 'Description too long'
    return e
  }

  function handleCreate(e){
    e.preventDefault()
    const v = validate(form)
    setErrors(v)
    if(Object.keys(v).length) return
    if(editing){
      setTickets(prev => prev.map(t => t.id === editing ? { ...t, ...form } : t))
      setEditing(null)
      setToast({ message: 'Ticket updated', type: 'success' })
    } else {
      const newT = { ...form, id: uuidv4(), createdAt: Date.now() }
      setTickets(prev => [newT, ...prev])
      setToast({ message: 'Ticket created', type: 'success' })
    }
    setForm({ title:'', status:'open', description:'', priority:'' })
  }

  function handleEdit(id){
    const t = tickets.find(x=>x.id===id)
    if(t) {
      setForm({ title:t.title, status:t.status, description:t.description||'', priority:t.priority||'' })
      setEditing(id)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleDelete(id){
    if(!confirm('Delete this ticket?')) return
    setTickets(prev => prev.filter(t=>t.id!==id))
    setToast({ message: 'Ticket deleted', type: 'info' })
  }

  function statusClass(status){
    if(status==='open') return 'bg-green-100 text-green-800'
    if(status==='in_progress') return 'bg-amber-100 text-amber-800'
    return 'bg-gray-100 text-gray-700'
  }

  return (
    <section className="py-8">
      <div className="mx-auto" style={{ maxWidth: 1000 }}>
        <h2 className="text-2xl font-bold mb-4">{editing ? 'Edit Ticket' : 'Create Ticket'}</h2>

        <form onSubmit={handleCreate} className="bg-white p-4 rounded shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <label className="block">
                <span className="text-sm">Title</span>
                <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2" />
                {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
              </label>
            </div>

            <div>
              <label className="block">
                <span className="text-sm">Status</span>
                <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2">
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.status && <p className="text-red-600 text-sm mt-1">{errors.status}</p>}
              </label>
            </div>
          </div>

          <label className="block mt-3">
            <span className="text-sm">Description (optional)</span>
            <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2" rows="4"></textarea>
            {errors.description && <p className="text-red-600 text-sm mt-1">{errors.description}</p>}
          </label>

          <div className="mt-3 flex gap-3">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">{editing ? 'Update' : 'Create'}</button>
            {editing && <button type="button" onClick={()=>{ setEditing(null); setForm({ title:'', status:'open', description:'', priority:'' }) }} className="px-3 py-2 border rounded">Cancel</button>}
          </div>
        </form>

        <h3 className="text-xl font-semibold mb-3">All Tickets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tickets.length === 0 && <div className="text-gray-500">No tickets yet.</div>}
          {tickets.map(t => (
            <article key={t.id} className="bg-white p-4 rounded shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold">{t.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{t.description}</p>
                </div>
                <div className="text-right">
                  <div className={`inline-block px-2 py-1 text-sm rounded ${statusClass(t.status)}`}>{t.status}</div>
                  <div className="mt-2 flex gap-2 justify-end">
                    <button onClick={()=>handleEdit(t.id)} className="px-2 py-1 border rounded">Edit</button>
                    <button onClick={()=>handleDelete(t.id)} className="px-2 py-1 bg-red-500 text-white rounded">Delete</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Toast message={toast?.message} type={toast?.type} onClose={()=>setToast(null)} />
    </section>
  )
}
