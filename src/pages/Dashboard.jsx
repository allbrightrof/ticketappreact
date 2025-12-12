import React from 'react'
import { Link } from 'react-router-dom'

function getCounts(tickets){
  const total = tickets.length
  const open = tickets.filter(t => t.status === 'open').length
  const inProgress = tickets.filter(t => t.status === 'in_progress').length
  const closed = tickets.filter(t => t.status === 'closed').length
  return { total, open, inProgress, closed }
}

export default function Dashboard(){
  const tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]')
  const { total, open, inProgress, closed } = getCounts(tickets)

  return (
    <section className="py-8">
      <div className="mx-auto" style={{ maxWidth: 1200 }}>
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Total tickets</div>
            <div className="text-2xl font-bold">{total}</div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Open</div>
            <div className="text-2xl font-bold text-green-600">{open}</div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">In progress</div>
            <div className="text-2xl font-bold text-amber-500">{inProgress}</div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Closed</div>
            <div className="text-2xl font-bold text-gray-600">{closed}</div>
          </div>
        </div>

        <div className="mt-6">
          <Link to="/tickets" className="px-4 py-2 bg-indigo-600 text-white rounded">Manage Tickets</Link>
        </div>
      </div>
    </section>
  )
}
