'use client'

import { useState } from 'react'

interface NewsletterFormProps {
  source?: string
  variant?: 'inline' | 'stacked'
  type?: 'newsletter' | 'waitlist'
  buttonText?: string
}

export function NewsletterForm({
  source = 'unknown',
  variant = 'stacked',
  type = 'newsletter',
  buttonText,
}: NewsletterFormProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const defaultButton = type === 'waitlist' ? 'Join the Waitlist' : 'Subscribe'
  const label = buttonText || defaultButton

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type, source }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage(type === 'waitlist' ? "You're on the list. We'll be in touch." : "You're in. Check your inbox.")
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong. Try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700">
        {message}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={variant === 'inline' ? 'flex gap-2' : 'space-y-3'}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        required
        className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary whitespace-nowrap text-sm disabled:opacity-50"
      >
        {status === 'loading' ? 'Sending...' : label}
      </button>
      {status === 'error' && (
        <p className="text-sm text-red-600">{message}</p>
      )}
    </form>
  )
}
