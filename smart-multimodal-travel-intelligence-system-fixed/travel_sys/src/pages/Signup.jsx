import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SectionGlow, FloatingParticles } from '../components/BackgroundDecor'
import { IconLogo, IconArrowRight, IconCheck } from '../components/Icons'
import { useApp } from '../context/AppContext'

export default function Signup() {
  const navigate = useNavigate()
  const { signup } = useApp()
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.username.trim() || form.username.length < 3) next.username = 'Username must be at least 3 characters.'
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters.'
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setApiError('')
    if (!validate()) return
    const result = signup(form.name.trim(), form.email.trim(), form.username.trim(), form.password)
    if (!result.ok) { setApiError(result.error); return }
    setSuccess(true)
    setTimeout(() => navigate('/login'), 1200)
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
        <h1 className="text-2xl font-extrabold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-slate-400">Sign up to track journeys and earn loyalty rewards.</p>

        {success && (
          <div className="alert-success mt-4">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Account created! Redirecting to login…</span>
          </div>
        )}
        {apiError && <p className="mt-4 text-sm text-rose-400">{apiError}</p>}

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {[
            { name: 'name', label: 'Full Name', placeholder: 'Your full name', type: 'text' },
            { name: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
            { name: 'username', label: 'Username', placeholder: 'Choose a username', type: 'text' },
            { name: 'password', label: 'Password', placeholder: 'Min 6 characters', type: 'password' },
            { name: 'confirmPassword', label: 'Confirm Password', placeholder: 'Re-enter your password', type: 'password' },
          ].map(({ name, label, placeholder, type }) => (
            <div key={name}>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">{label}</label>
              <input type={type} name={name} value={form[name]} onChange={handleChange} placeholder={placeholder} className="input-field" autoComplete={type === 'password' ? 'new-password' : name} />
              {errors[name] && <p className="mt-1 text-xs text-rose-400">{errors[name]}</p>}
            </div>
          ))}
          <button type="submit" className="btn-primary mt-2 w-full">
            Sign Up <IconArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-accent-cyan hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}
