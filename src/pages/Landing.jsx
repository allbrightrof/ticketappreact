import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <section className="relative overflow-hidden">
      {/* container */}
      <div className="mx-auto px-4 py-20" style={{ maxWidth: 1440 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold">TicketApp</h1>
            <p className="mt-4 text-gray-700 max-w-xl">
              Simple, consistent ticket management across multiple frameworks. Manage, track and resolve tickets with ease.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/auth/login" className="px-5 py-3 bg-white border rounded shadow">Login</Link>
              <Link to="/auth/signup" className="px-5 py-3 bg-indigo-600 text-white rounded shadow">Get Started</Link>
            </div>
          </div>

          <div className="relative h-64 md:h-80">
            {/* Decorative circles */}
            <div className="absolute -top-6 -left-6 w-36 h-36 rounded-full bg-indigo-200 opacity-60"></div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-yellow-200 opacity-60"></div>

            {/* feature boxes */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="grid grid-cols-1 gap-3 w-full max-w-sm">
                <div className="bg-white shadow rounded-lg p-4">
                  <h3 className="font-semibold">Create Tickets</h3>
                  <p className="text-sm text-gray-600">Quickly add ticket with validation and status</p>
                </div>
                <div className="bg-white shadow rounded-lg p-4">
                  <h3 className="font-semibold">Track Status</h3>
                  <p className="text-sm text-gray-600">Open, In progress, Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wavy SVG at bottom */}
      <div className="mt-8">
        <svg viewBox="0 0 1440 120" className="w-full block" preserveAspectRatio="none">
          <path d="M0 20 C 360 120 1080 -40 1440 20 L1440 120 L0 120 Z" fill="#eef2ff"></path>
        </svg>
      </div>
    </section>
  )
}
