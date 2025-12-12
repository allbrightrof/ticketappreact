import React, { useState } from 'react'
import { setSession } from '../lib/auth'
import { useNavigate } from 'react-router-dom'
import Toast from '../components/Toast'

export default function Signup(){
  const [form, setForm] = useState({name:'', email:'', password:''})
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  function validate(){
    const e = {}
    if(!form.name) e.name = 'Name required'
    if(!form.email) e.email = 'Email required'
    if(!form.password || form.password.length < 6) e.password = 'Password min 6 chars'
    return e
  }

  function handleSubmit(e){
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if(Object.keys(v).length) return
    // mock signup by creating session
    setSession({ token:'mock-signup', user:{ name: form.name, email: form.email }})
    setToast({ message: 'Signup successful', type: 'success' })
    setTimeout(()=> navigate('/dashboard'), 800)
  }

  return (
    <section className="py-12">
      <div className="mx-auto" style={{ maxWidth: 720 }}>
        <h2 className="text-2xl font-bold mb-4">Sign up</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-md p-6">
          <label className="block mb-3">
            <span className="text-sm">Full name</span>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2" />
            {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
          </label>

          <label className="block mb-3">
            <span className="text-sm">Email</span>
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2" />
            {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
          </label>

          <label className="block mb-3">
            <span className="text-sm">Password</span>
            <input type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="mt-1 block w-full border rounded px-3 py-2" />
            {errors.password && <p className="text-red-600 text-sm">{errors.password}</p>}
          </label>

          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Create account</button>
        </form>
      </div>

      <Toast message={toast?.message} type={toast?.type} onClose={()=>setToast(null)} />
    </section>
  )
}
  