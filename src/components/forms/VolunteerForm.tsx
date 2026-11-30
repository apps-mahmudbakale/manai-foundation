import { useState, type FormEvent } from 'react';
import { api } from '@/services/api';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INTERESTS = [
  'Community outreach',
  'Education support',
  'Household empowerment',
  'Fundraising',
  'Communications & media',
  'Administration',
];

const AVAILABILITY = ['Weekdays', 'Weekends', 'Evenings', 'Flexible'];

export default function VolunteerForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);

    const full_name = String(data.get('full_name') || '').trim();
    const email = String(data.get('email') || '').trim().toLowerCase();
    const location = String(data.get('location') || '').trim();
    const interests = String(data.get('interests') || '').trim();
    const availability = String(data.get('availability') || '').trim();
    const motivation = String(data.get('motivation') || '').trim();

    if (!full_name || !EMAIL_RE.test(email) || !location || !interests || !availability || motivation.length < 10) {
      setError('Please complete every required field (motivation needs at least 10 characters).');
      return;
    }

    setState('busy');
    try {
      await api.submitVolunteer({
        full_name,
        email,
        phone: String(data.get('phone') || '').trim() || undefined,
        location,
        skills: String(data.get('skills') || '').trim() || undefined,
        interests,
        availability,
        motivation,
      });
      setState('done');
      form.reset();
    } catch {
      setError('Something went wrong while submitting. Please try again.');
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-sm border border-gold/50 bg-gold-pale p-8 text-center">
        <h3 className="font-display text-xl font-bold text-primary-navy">Thank you for applying.</h3>
        <p className="mt-2 text-sm text-ink">
          Your volunteer application has been received. The Manai team reviews every application
          and will reach out when opportunities match your interests.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor="v-name" className="field-label">Full name *</label>
        <input id="v-name" name="full_name" required className="field" autoComplete="name" />
      </div>
      <div>
        <label htmlFor="v-email" className="field-label">Email *</label>
        <input id="v-email" name="email" type="email" required className="field" autoComplete="email" />
      </div>
      <div>
        <label htmlFor="v-phone" className="field-label">Phone</label>
        <input id="v-phone" name="phone" className="field" autoComplete="tel" />
      </div>
      <div>
        <label htmlFor="v-location" className="field-label">Location *</label>
        <input id="v-location" name="location" required className="field" placeholder="City / State" />
      </div>
      <div>
        <label htmlFor="v-interests" className="field-label">Area of interest *</label>
        <select id="v-interests" name="interests" required className="field" defaultValue="">
          <option value="" disabled>Select an area</option>
          {INTERESTS.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="v-availability" className="field-label">Availability *</label>
        <select id="v-availability" name="availability" required className="field" defaultValue="">
          <option value="" disabled>Select availability</option>
          {AVAILABILITY.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-skills" className="field-label">Skills you can share</label>
        <input id="v-skills" name="skills" className="field" placeholder="e.g. teaching, bookkeeping, logistics" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="v-motivation" className="field-label">Why do you want to volunteer with Manai? *</label>
        <textarea id="v-motivation" name="motivation" required rows={4} className="field" />
      </div>
      {error && (
        <p role="alert" className="sm:col-span-2 rounded-sm bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={state === 'busy'} className="btn-primary disabled:opacity-60">
          {state === 'busy' ? 'Submitting…' : 'Submit application'}
        </button>
      </div>
    </form>
  );
}
