import { useState, type FormEvent } from 'react';
import { api } from '@/services/api';
import { CONTACT } from '@/content/organization';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TYPES = [
  { value: 'general', label: 'General enquiry' },
  { value: 'partnership', label: 'Partnership / institutional collaboration' },
  { value: 'volunteer', label: 'Volunteering' },
  { value: 'safeguarding', label: 'Safeguarding / child protection concern (confidential)' },
];

export default function ContactForm({ initialType = 'general' }: { initialType?: string }) {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [type, setType] = useState(initialType);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim().toLowerCase();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !EMAIL_RE.test(email) || !subject || message.length < 10) {
      setError('Please complete every required field (message needs at least 10 characters).');
      return;
    }

    setState('busy');
    try {
      await api.submitContact({
        name,
        email,
        phone: String(data.get('phone') || '').trim() || undefined,
        enquiry_type: type,
        subject,
        message,
      });
      setState('done');
      form.reset();
    } catch {
      setError('Something went wrong while sending. Please try again or use WhatsApp.');
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-sm border border-gold/50 bg-gold-pale p-8 text-center">
        <h3 className="font-display text-xl font-bold text-primary-navy">Message received.</h3>
        <p className="mt-2 text-sm text-ink">
          Thank you for reaching out — the Manai team will get back to you soon.
          {type === 'safeguarding' &&
            ' Safeguarding concerns are handled with strict confidentiality and restricted access.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor="c-name" className="field-label">Name *</label>
        <input id="c-name" name="name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="c-email" className="field-label">Email *</label>
        <input id="c-email" name="email" type="email" required className="field" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="c-phone" className="field-label">Phone</label>
        <input id="c-phone" name="phone" className="field" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="c-type" className="field-label">Enquiry type *</label>
        <select
          id="c-type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="field"
        >
          {TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-subject" className="field-label">Subject *</label>
        <input id="c-subject" name="subject" required className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className="field-label">Message *</label>
        <textarea id="c-message" name="message" required rows={5} className="field" />
      </div>
      {type === 'safeguarding' && (
        <p className="sm:col-span-2 rounded-sm bg-primary-light px-4 py-3 text-sm leading-relaxed text-primary-dark">
          This submission is confidential. It is stored with restricted access and is treated
          separately from general enquiries, in line with safeguarding practice.
        </p>
      )}
      {error && (
        <p role="alert" className="sm:col-span-2 rounded-sm bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'busy'} className="btn-primary disabled:opacity-60">
          {state === 'busy' ? 'Sending…' : 'Send message'}
        </button>
        <p className="mt-3 text-sm text-ink-muted">
          Prefer WhatsApp?{' '}
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-primary underline decoration-gold underline-offset-4">
            Chat with us directly
          </a>
        </p>
      </div>
    </form>
  );
}
