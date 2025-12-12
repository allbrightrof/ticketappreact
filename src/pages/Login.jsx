import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginMock } from '../lib/auth'
import Toast from '../components/Toast'

export default function Login(){
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)

  function validate(){
    const e = {}
    if(!form.email) e.email = 'Email is required'
    if(!form.password) e.password = 'Password is required'
    return e
  }

  function handleSubmit(e){
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if(Object.keys(v).length) return
    const res = loginMock(form.email.trim(), form.password)
    if(!res.ok) {
      setToast({ message: res.message, type: 'error' })
      return
    }
    setToast({ message: 'Login successful', type: 'success' })
    setTimeout(()=> navigate('/dashboard'), 700)
  }

  return (
    <section className="py-12">
      <div className="mx-auto" style={{ maxWidth: 720 }}>
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-md p-6">
          <label className="block mb-3">
            <span className="text-sm">Email</span>
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
              className="mt-1 block w-full border rounded px-3 py-2 focus:outline-indigo-500" />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
          </label>

          <label className="block mb-3">
            <span className="text-sm">Password</span>
            <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}
              className="mt-1 block w-full border rounded px-3 py-2 focus:outline-indigo-500" />
            {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
          </label>

          <div className="flex items-center gap-3">
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Login</button>
            <button type="button" onClick={()=>{ setForm({ email:'test@ticketapp.com', password:'Password123!' }); setToast({message:'Filled example creds', type:'info'}) }} className="px-3 py-2 border rounded">Use test creds</button>
          </div>
        </form>
      </div>

      <Toast message={toast?.message} type={toast?.type} onClose={()=>setToast(null)} />
    </section>
  )
}
