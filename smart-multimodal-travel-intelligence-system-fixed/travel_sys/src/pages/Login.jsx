import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SectionGlow, FloatingParticles } from '../components/BackgroundDecor'
import { IconLogo, IconArrowRight, IconCheck, IconShield } from '../components/Icons'
import { useApp } from '../context/AppContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    const next = {}
    if (!form.username.trim()) next.username = 'Username is required.'
    if (!form.password.trim()) next.password = 'Password is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    const result = login(form.username.trim(), form.password.trim())
    if (!result.ok) { setApiError(result.error); return }
    setSuccess(true)
    setTimeout(() => {
      navigate(result.role === 'admin' ? '/admin' : '/')
    }, 900)
  }

  return (
    <div className="section-pad relative mx-auto flex min-h-[80vh] max-w-md flex-col items-center justify-center py-16">
      <SectionGlow />
      <FloatingParticles />
      <Link to="/" className="mb-6 flex items-center gap-2.5">
        <IconLogo className="h-10 w-10" />
        <span className="text-lg font-bold text-white">RouteSense</span>
      </Link>

      <div className="glass-card w-full p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-white">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-400">Log in to access your journeys and loyalty rewards.</p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-accent-blue/30 bg-accent-blue/5 p-3 text-xs text-slate-400">
          <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan" />
          <span>
            <strong className="text-white">Admin:</strong> username <code className="text-accent-cyan">admin</code> / password <code className="text-accent-cyan">admin123</code>
            <br /><strong className="text-white mt-1 block">Users:</strong> sign up or use demo: <code className="text-accent-cyan">priya.sharma</code> / <code className="text-accent-cyan">demo</code>
          </span>
        </div>

        {success && (
          <div className="alert-success mt-4">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Login successful. Redirecting…</span>
          </div>
        )}
        {apiError && <p className="mt-4 text-sm text-rose-400">{apiError}</p>}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Username</label>
            <input name="username" value={form.username} onChange={handleChange} placeholder="Enter your username" className="input-field" autoComplete="username" />
            {errors.username && <p className="mt-1 text-xs text-rose-400">{errors.username}</p>}
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" className="input-field" autoComplete="current-password" />
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password}</p>}
          </div>
          <button type="submit" className="btn-primary mt-2 w-full">
            Login <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <Link to="/signup" className="font-semibold text-accent-cyan hover:underline">Create account</Link>
        </p>
      </div>
    </div>
  )
}
