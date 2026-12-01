import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { IMG } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AMOUNTS = [5000, 10000, 25000, 50000];
const PURPOSES = [
  'Where the need is greatest',
  'Household empowerment',
  'Education support',
  'Community outreach',
];

export default function DonatePage() {
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState<SitePage | null>(null);
  const [frequency, setFrequency] = useState<'one_time' | 'monthly'>('one_time');

  const projectParam = searchParams.get('project') || searchParams.get('purpose');

  useEffect(() => {
    api.getPage('donate').then(setPage).catch(() => {});
  }, []);

  useEffect(() => {
    if (projectParam) {
      setPurpose(projectParam);
    }
  }, [projectParam]);

  const eyebrow = page?.hero_eyebrow || 'Donate';
  const title = page?.hero_title || 'Your support becomes strength.';
  const subtitle =
    page?.hero_subtitle ||
    'Every contribution helps Manai listen first, respond with purpose and keep communities at the centre of lasting change.';
  const image = page?.hero_image || IMG('img(1).jpg');
  const [amount, setAmount] = useState<number>(10000);
  const [custom, setCustom] = useState('');
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const effectiveAmount = custom ? Number(custom) : amount;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const donor_name = String(data.get('donor_name') || '').trim();
    const email = String(data.get('email') || '').trim().toLowerCase();

    if (!donor_name || !EMAIL_RE.test(email)) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 500) {
      setError('Please choose an amount of at least ₦500.');
      return;
    }

    setState('busy');
    try {
      await api.submitDonationPledge({
        donor_name,
        email,
        amount: effectiveAmount,
        currency: 'NGN',
        frequency,
        purpose,
      });
      setState('done');
    } catch {
      setError('Something went wrong while recording your pledge. Please try again.');
      setState('idle');
    }
  }

  return (
    <>
      <Seo
        title="Donate & Support Our Mission"
        description="Support youth and women empowerment, girl child education, and humanitarian aid in Nigeria with a one-time or monthly donation pledge to Manai Support and Empowerment Foundation."
        keywords={[
          'donate Manai Foundation',
          'support Nigerian nonprofit',
          'charity donation Nigeria',
          'girl child education donation',
        ]}
        image={image}
      />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        image={image}
      >
        {subtitle}
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-sm border border-slate-100 bg-white-cool p-8 shadow-md">
              {state === 'done' ? (
                <div role="status" className="py-10 text-center">
                  <CheckCircle2 className="mx-auto text-gold-dark" size={48} />
                  <h2 className="mt-4 font-display text-2xl font-extrabold text-primary-navy">
                    Thank you, from all of us.
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink">
                    Your pledge of ₦{effectiveAmount.toLocaleString()} ({frequency === 'monthly' ? 'monthly' : 'one-time'}) has been
                    recorded. Our team will contact you at your email address with payment
                    details and a confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <h2 className="font-display text-2xl font-bold">Make a donation</h2>

                  <div className="mt-6 grid grid-cols-2 gap-2 rounded-sm bg-primary-light p-1.5">
                    {(['one_time', 'monthly'] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFrequency(f)}
                        aria-pressed={frequency === f}
                        className={`rounded-sm py-2.5 text-sm font-bold transition ${
                          frequency === f ? 'bg-primary text-white shadow' : 'text-primary hover:bg-white'
                        }`}
                      >
                        {f === 'one_time' ? 'Give once' : 'Give monthly'}
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {AMOUNTS.map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => { setAmount(a); setCustom(''); }}
                        aria-pressed={!custom && amount === a}
                        className={`rounded-sm border py-3 text-sm font-bold transition ${
                          !custom && amount === a
                            ? 'border-gold bg-gold-pale text-primary-navy'
                            : 'border-slate-200 bg-white text-ink hover:border-gold/60'
                        }`}
                      >
                        ₦{a.toLocaleString()}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <label htmlFor="d-custom" className="field-label">Or enter a custom amount (₦)</label>
                    <input
                      id="d-custom"
                      type="number"
                      min={500}
                      value={custom}
                      onChange={(e) => setCustom(e.target.value)}
                      placeholder="e.g. 7500"
                      className="field"
                    />
                  </div>

                  <div className="mt-5">
                    <label htmlFor="d-purpose" className="field-label">Direct my gift to</label>
                    <select id="d-purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} className="field">
                      {purpose && !PURPOSES.includes(purpose) && (
                        <option value={purpose}>{purpose}</option>
                      )}
                      {PURPOSES.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="d-name" className="field-label">Your name *</label>
                      <input id="d-name" name="donor_name" required className="field" autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="d-email" className="field-label">Email *</label>
                      <input id="d-email" name="email" type="email" required className="field" autoComplete="email" />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="mt-5 rounded-sm bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={state === 'busy'} className="btn-gold mt-6 w-full disabled:opacity-60">
                    <Lock size={16} />
                    {state === 'busy' ? 'Recording pledge…' : `Pledge ₦${(Number.isFinite(effectiveAmount) ? effectiveAmount : 0).toLocaleString()} ${frequency === 'monthly' ? 'monthly' : 'today'}`}
                  </button>

                  <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold-dark" />
                    Secure online card payments (Paystack/Flutterwave) will be activated once the
                    foundation's payment account is configured. For now, your pledge is recorded
                    confidentially and our team will contact you with official payment details.
                    We never trust a browser message as proof of payment — every transaction is
                    verified.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <Reveal>
              <SectionHeading eyebrow="Why give" title="Small, consistent action creates meaningful change.">
                Manai works directly in communities — listening first and building opportunities
                that continue long after a single event ends.
              </SectionHeading>
              <ul className="mt-8 space-y-4 text-sm leading-relaxed text-ink">
                <li className="border-l-2 border-gold pl-4">
                  <strong className="text-primary-navy">Direct community work.</strong> We operate
                  in two communities, working with people rather than around them.
                </li>
                <li className="border-l-2 border-gold pl-4">
                  <strong className="text-primary-navy">Credible partnerships.</strong> Our staff
                  development and programmes are strengthened through collaboration with the
                  International Labour Organization.
                </li>
                <li className="border-l-2 border-gold pl-4">
                  <strong className="text-primary-navy">Accountability.</strong> Donors receive
                  confirmation and follow-up. Financial reports will be published as they are
                  prepared and approved.
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
