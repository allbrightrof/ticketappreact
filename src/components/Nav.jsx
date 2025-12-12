import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getSession, clearSession } from '../lib/auth'

export default function Nav(){
  const session = getSession()
  const navigate = useNavigate()

  function handleLogout(){
    clearSession()
    navigate('/')
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto px-4 py-4 flex items-center justify-between" style={{ maxWidth: 1440 }}>
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">T</div>
          <span className="font-semibold text-lg">TicketApp</span>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/" className="hidden md:inline">Home</Link>
          <Link to="/tickets" className="hidden md:inline">Tickets</Link>
          <Link to="/dashboard" className="hidden md:inline">Dashboard</Link>

          {session ? (
            <>
              <button onClick={()=>navigate('/dashboard')} className="px-3 py-1 rounded-md border">Dashboard</button>
              <button onClick={handleLogout} className="px-3 py-1 rounded-md bg-red-500 text-white">Logout</button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="px-3 py-1 rounded-md border">Login</Link>
              <Link to="/auth/signup" className="px-3 py-1 rounded-md bg-indigo-600 text-white">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
