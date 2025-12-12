import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Tickets from './pages/Tickets'
import { getSession } from './lib/auth'
import Nav from './components/Nav'
import Footer from './components/Footer'

function Protected({ children }) {
  const session = getSession()
  if (!session) return <Navigate to="/auth/login" replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1 w-full mx-auto px-4" style={{ maxWidth: 1440 }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Protected><Dashboard/></Protected>} />
          <Route path="/tickets" element={<Protected><Tickets/></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
