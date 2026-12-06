import { Link } from 'react-router-dom';
import { Building2, HandHeart, HeartHandshake, Megaphone, ShieldCheck, Sparkles } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import VolunteerForm from '@/components/forms/VolunteerForm';
import { IMG } from '@/content/organization';
import Seo from '@/components/seo/Seo';

const PATHWAYS = [
  {
    icon: HeartHandshake,
    title: 'Make a donation',
    text: 'Give once or monthly to support households, children and communities.',
    cta: { label: 'Donate now', to: '/donate' },
  },
  {
    icon: HandHeart,
    title: 'Become a volunteer',
    text: 'Share your time and skills in outreach, education, communications or administration.',
    cta: { label: 'Apply below', to: '#volunteer' },
  },
  {
    icon: Building2,
    title: 'Corporate & institutional partnership',
    text: 'Collaborate with us on empowerment initiatives, employee engagement or programme funding.',
    cta: { label: 'Contact our team', to: '/contact?s=partnership' },
  },
  {
    icon: Megaphone,
    title: 'Become an advocate',
    text: 'Amplify our mission by sharing our work with your network and community.',
    cta: { label: 'Start a conversation', to: '/contact' },
  },
  {
    icon: Sparkles,
    title: 'Sponsor a project',
    text: 'Fund a specific community initiative end-to-end, with reporting to your organisation.',
    cta: { label: 'Discuss a sponsorship', to: '/contact?s=partnership' },
  },
  {
    icon: ShieldCheck,
    title: 'Development partnership',
    text: 'We welcome collaboration with NGOs, government and international agencies — including our ILO partnership to eliminate child labour in artisanal mining, cocoa farms, and child trafficking, as well as community climate action.',
    cta: { label: 'Reach out', to: '/contact?s=partnership' },
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <Seo
        title="Get Involved — Volunteer & Partner With Us"
        description="Volunteer your skills, sponsor a community project, or build an institutional partnership with Manai Support and Empowerment Foundation in Nigeria."
        keywords={[
          'volunteer Nigeria NGO',
          'partner with Manai Foundation',
          'sponsor community project Nigeria',
          'NGO volunteering Nigeria',
        ]}
        image={IMG('img(2).jpg')}
      />
      <PageHero
        eyebrow="Get involved"
        title="There is more we can do, together."
        image={IMG('img(2).jpg')}
      >
        Whether you give, volunteer, partner or advocate — you help turn potential into
        possibility.
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Ways to participate" title="Choose your pathway." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PATHWAYS.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className="flex h-full flex-col rounded-sm border border-slate-100 bg-white p-7 shadow-sm transition hover:border-gold/50 hover:shadow-lg">
                  <span className="inline-flex w-fit rounded-full bg-gold-pale p-3 text-gold-dark">
                    <p.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{p.text}</p>
                  <Link to={p.cta.to} className="mt-5 text-sm font-bold text-primary underline decoration-gold underline-offset-4">
                    {p.cta.label}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="volunteer" className="section-pad bg-white-cool">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Volunteer" title="Bring your skills to the field.">
              Volunteers extend what our small team can do. Tell us who you are and where you can
              help — we review every application personally.
            </SectionHeading>
            <ul className="mt-8 space-y-4 text-sm font-semibold text-ink">
              <li>Community outreach and event support</li>
              <li>Education and financial-literacy assistance</li>
              <li>Communications, photography and storytelling</li>
              <li>Administration, logistics and fundraising</li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <div className="rounded-sm bg-white p-8 shadow-md">
              <h3 className="font-display text-xl font-bold">Volunteer application</h3>
              <p className="mt-1 text-sm text-ink-muted">
                Fields marked * are required. Your details are used only to process your
                application.
              </p>
              <div className="mt-6">
                <VolunteerForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
