import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-8">
      <div className="mx-auto px-4 py-6 text-center text-sm text-gray-600" style={{ maxWidth: 1440 }}>
        © {new Date().getFullYear()} TicketApp — Built for Stage 2
      </div>
    </footer>
  )
}
