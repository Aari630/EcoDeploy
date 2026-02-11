'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { addToWaitlist } from '@/app/actions'

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const result = await addToWaitlist(email)

    if (result.success) {
      setStatus('success')
      setMessage(result.message || 'Successfully joined!')
      setEmail('')
    } else {
      setStatus('error')
      setMessage(result.error || 'Something went wrong')
    }

    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus('idle')
      setMessage('')
    }, 5000)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === 'loading'}
          className="flex-1 h-12 text-base"
          required
        />
        <Button 
          type="submit" 
          disabled={status === 'loading'}
          className="h-12 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
        >
          {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
        </Button>
      </form>
      
      {message && (
        <p className={`mt-4 text-center text-sm ${
          status === 'success' ? 'text-emerald-400' : 'text-red-400'
        }`}>
          {message}
        </p>
      )}
    </div>
  )
}
