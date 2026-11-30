import { useState, type FormEvent } from 'react';
import { api } from '@/services/api';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setState('busy');
    try {
      await api.submitNewsletter(email.trim().toLowerCase());
      setState('done');
      setEmail('');
    } catch {
      setError('Something went wrong. Please try again.');
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <p
        role="status"
        className={`mt-4 rounded-sm px-4 py-3 text-sm font-semibold ${
          variant === 'dark' ? 'bg-white/10 text-gold-soft' : 'bg-primary-light text-primary-dark'
        }`}
      >
        Thank you — you are subscribed to updates from the field.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-4" noValidate>
      <div className="flex gap-2">
        <label htmlFor={`newsletter-${variant}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-${variant}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`field !py-2 ${variant === 'dark' ? 'border-white/20 bg-white/10 text-white placeholder:text-white/50' : ''}`}
        />
        <button
          type="submit"
          disabled={state === 'busy'}
          className="btn-gold shrink-0 !px-4 !py-2 !text-xs disabled:opacity-60"
        >
          {state === 'busy' ? '…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs font-semibold text-red-300">
          {error}
        </p>
      )}
    </form>
  );
}
