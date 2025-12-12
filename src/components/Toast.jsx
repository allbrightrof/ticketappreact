import React, { useEffect } from 'react'

export default function Toast({ message, type='info', onClose }) {
  useEffect(()=> {
    if(!message) return
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [message])

  if(!message) return null
  const base = 'fixed right-6 bottom-6 px-4 py-2 rounded shadow-lg text-white'
  const colors = {
    info: 'bg-blue-600',
    success: 'bg-green-600',
    error: 'bg-red-600'
  }
  return (
    <div className={`${base} ${colors[type]}`}>
      {message}
    </div>
  )
}
