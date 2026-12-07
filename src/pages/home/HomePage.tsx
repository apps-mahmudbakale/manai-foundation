import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HandHeart, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import NewsletterForm from '@/components/forms/NewsletterForm';
import { ACTIVITIES, Activity, FOCUS_AREAS, IMG, UPLOAD, VALUES, CONTACT } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

  function Hero({ page }: { page?: SitePage | null }) {
    const eyebrow = page?.hero_eyebrow || 'Community is our common ground';
    const title = page?.hero_title || 'Support that becomes strength.';
    const subtitle =
      page?.hero_subtitle ||
      'Manai Support and Empowerment Foundation walks with people and communities as they build brighter, more self-sustaining futures.';
    const image = page?.hero_image || IMG('img(1).jpg');
    const ctaText = page?.content?.cta_primary_text || 'Support our mission';
    const ctaLink = page?.content?.cta_primary_link || '/donate';
    const ctaSecText = page?.content?.cta_secondary_text || 'Explore our work';
    const ctaSecLink = page?.content?.cta_secondary_link || '/our-work';

    return (
      <section className="relative isolate overflow-hidden bg-primary-navy">
        <img
          src={image}
          alt="Manai Foundation community"
          className="absolute inset-0 h-[170%] w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/85 to-primary-navy/30" />
        <div className="container-site relative flex min-h-[80vh] items-center py-24">
          <div className="max-w-2xl animate-fade-up">
            <p className="eyebrow !text-gold-soft">{eyebrow}</p>
            <h1 className="mt-5 font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-light">
              {subtitle}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
                <Link to={ctaLink} className="btn-gold">
                  <HeartHandshake size={18} /> {ctaText}
                </Link>
                  <Link to={ctaSecLink} className="btn !border !border-white/40 !bg-white/10 text-white backdrop-blur hover:!bg-white/20">
                    {ctaSecText} <ArrowRight size={16} />
                  </Link>
                </div>
            </div>
          </div>
      </section>
    );
  }

  function Intro() {
    return (
      <section className="section-pad bg-white">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src={IMG('img(3).jpg')}
                alt="Manai Foundation team at a community gathering"
                className="w-full rounded-sm object-cover shadow-xl"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-4 hidden rounded-sm bg-gold px-6 py-4 shadow-lg sm:block">
                <p className="font-display text-2xl font-extrabold text-primary-navy">Listening first.</p>
                <p className="text-xs font-bold uppercase tracking-widest2 text-primary-navy/80">
                  Every initiative begins here
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Our reason for being" title="Every person deserves the chance to thrive.">
              We believe lasting change begins with listening. Through practical support, shared
              knowledge and meaningful collaboration, we help turn potential into possibility —
              keeping people at the centre of every initiative.
            </SectionHeading>
            <ul className="mt-8 space-y-4">
              {[
                { icon: Users, text: 'Communities hold deep knowledge about the futures they want.' },
                { icon: Sparkles, text: 'Empowerment is strongest when it is shared.' },
                { icon: Compass, text: 'Small, consistent action can create meaningful change.' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm font-semibold text-ink">
                  <span className="mt-0.5 rounded-full bg-gold-pale p-1.5 text-gold-dark">
                    <Icon size={16} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn-secondary mt-9">
              More about who we are <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    );
  }

  function Values() {
    return (
      <section className="section-pad bg-white-cool">
        <div className="container-site">
          <Reveal>
            <SectionHeading center eyebrow="The Manai way" title="Values that guide us.">
              Five commitments shape how we show up — in the office, in the field and in every
              partnership.
            </SectionHeading>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map((v, i) => (
              <Reveal key={v.name} delay={i * 80}>
                <div className="group h-full rounded-sm border border-slate-100 bg-white p-6 transition hover:border-gold/60 hover:shadow-lg">
                  <span className="font-display text-3xl font-extrabold text-gold/50 transition group-hover:text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold">{v.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function FocusAreas() {
    return (
      <section className="section-pad bg-white">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading eyebrow="In the community" title="Real people. Practical action. Lasting hope.">
                From community outreach to empowerment initiatives, our work is grounded in the
                everyday realities of the people we serve.
              </SectionHeading>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/our-work" className="btn-secondary">
                Explore our work <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {FOCUS_AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 100}>
                <Link to="/our-work" className="group relative block overflow-hidden rounded-sm">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-xl font-bold text-white">{area.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-primary-light opacity-0 transition duration-300 group-hover:opacity-100">
                      {area.text}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function LatestActivities({ stories }: { stories: Activity[] }) {
    const latest = stories.filter((a) => a.featured);
    return (
      <section className="section-pad bg-primary-light">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading eyebrow="Latest activities" title="Recently in the field.">
                Verified updates from Manai's community and partnership work.
              </SectionHeading>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/stories" className="btn-primary">
                All stories & news <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {latest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 100}>
                <Link
                  to={`/stories/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm bg-white shadow-sm transition hover:shadow-xl"
                >
                  <div className="overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                      {a.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold group-hover:text-primary">
                      {a.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{a.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  function PartnerBand() {
    return (
      <section className="border-y border-slate-100 bg-white py-10">
        <div className="container-site flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-8">
          <p className="text-xs font-bold uppercase tracking-widest2 text-ink-muted">
            Working alongside
          </p>
          <p className="font-display text-xl font-extrabold text-primary-navy">
            International Labour Organization (ILO)
          </p>
          <span className="hidden h-6 w-px bg-slate-200 sm:block" aria-hidden="true" />
          <p className="text-sm text-ink-muted">
            Elimination of child labour in artisanal mining, cocoa farms &amp; child trafficking · Abuja &amp; partner communities
          </p>
        </div>
      </section>
    );
  }

  function DonateAppeal() {
    return (
      <section className="relative isolate overflow-hidden bg-primary">
        <img
          src={UPLOAD('527546e31815d0c6')}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="container-site relative section-pad text-center">
          <Reveal>
            <p className="eyebrow justify-center !text-gold-soft">There is more we can do, together</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-extrabold text-white sm:text-4xl">
              Let's make room for more possibility.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-light">
              Your support helps us listen first, respond with purpose and keep communities at the
              centre of lasting change.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/donate" className="btn-gold">
                <HeartHandshake size={18} /> Give today
              </Link>
              <Link to="/get-involved" className="btn !border !border-white/40 !bg-white/10 text-white hover:!bg-white/20">
                <HandHeart size={18} /> Volunteer with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  function SafeguardNote() {
    return (
      <section className="section-pad bg-white-soft">
        <div className="container-site grid gap-10 lg:grid-cols-3">
          <Reveal>
            <div className="rounded-sm bg-primary-navy p-8 text-white">
              <ShieldCheck className="text-gold-soft" size={32} />
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Safeguarding & confidentiality
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-light">
                Concerns about the wellbeing of a child or vulnerable person are handled
                confidentially through a dedicated, private reporting pathway.
              </p>
              <Link to="/contact?safeguarding" className="btn-gold mt-6 !py-2.5 !text-xs">
                Report a concern
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-sm border border-slate-100 bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-bold">Partner with Manai</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                We welcome enquiries from institutions, development partners and corporate
                organisations who share our belief that progress is shared work.
              </p>
              <Link to="/contact?s=partnership" className="btn-secondary mt-6 !py-2.5 !text-xs">
                Start a partnership conversation
              </Link>
              <p className="mt-6 text-sm text-ink-muted">
                Prefer WhatsApp?{' '}
                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-primary underline decoration-gold underline-offset-4">
                  Chat with us directly
                </a>
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="h-full rounded-sm border border-slate-100 bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-bold">Stay informed</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Occasional updates from the field — community visits, workshops and partnerships.
              </p>
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  export default function HomePage() {
    const [page, setPage] = useState<SitePage | null>(null);
    const [stories, setStories] = useState<Activity[]>(ACTIVITIES);

    useEffect(() => {
      api.getPage('home').then(setPage).catch(() => { });
      api
        .getPublicStories()
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) setStories(data);
        })
        .catch(() => {});
    }, []);

    return (
      <>
        <Seo
          title="Manai Support and Empowerment Foundation | Lifting people, Building Communities."
          description="Manai Support and Empowerment Foundation is a Nigerian nonprofit working with communities and the ILO to eliminate child labour in artisanal mining, cocoa farms, and child trafficking, advance climate action, and empower youth, women, and children."
          keywords={[
            'Manai Support and Empowerment Foundation',
            'Manai Foundation',
            'elimination of child labour Nigeria',
            'ILO child labour artisanal mining cocoa farms child trafficking',
            'climate action climate change Nigeria NGO',
            'youth and women empowerment',
            'girl child education Nigeria',
          ]}
          image={page?.hero_image || IMG('img(1).jpg')}
          structuredData={{
            '@context': 'https://schema.org',
            '@type': 'NGO',
            name: 'Manai Support and Empowerment Foundation',
            alternateName: 'Manai Foundation',
            url: 'https://manaisupportandempowermentfoundation.org/',
            logo: IMG('logo.jpg'),
            image: page?.hero_image || IMG('img(1).jpg'),
            description:
              'A Nigerian nonprofit organisation walking with people and communities as they build brighter, more self-sustaining futures.',
            email: CONTACT.email,
            telephone: CONTACT.phone,
            areaServed: 'Nigeria',
          }}
        />
        <Hero page={page} />
        <Intro />
        <Values />
        <FocusAreas />
        <LatestActivities stories={stories} />
        <PartnerBand />
        <DonateAppeal />
        <SafeguardNote />
      </>
    );
  }
