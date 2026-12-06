import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { ACTIVITIES, CONTACT, IMG } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

export default function ImpactPage() {
  const [page, setPage] = useState<SitePage | null>(null);

  useEffect(() => {
    api.getPage('impact').then(setPage).catch(() => {});
  }, []);

  const eyebrow = page?.hero_eyebrow || 'Our impact';
  const title = page?.hero_title || 'Measured honestly. Reported openly.';
  const subtitle =
    page?.hero_subtitle ||
    'We approach impact measurement responsibly: figures are published only when they have been verified by the organisation.';
  const image = page?.hero_image || IMG('img(1).jpg');

  const verifiedTitle = page?.content?.verified_title || 'What we can show today.';
  const verifiedSubtitle =
    page?.content?.verified_subtitle ||
    "Rather than display unverified numbers, we present the foundation's documented activity — each record drawn from Manai's published field reports.";

  const stats = page?.content?.stats || [
    { value: '2', label: 'Communities where we work directly' },
    { value: '8', label: 'Documented field activities published' },
    { value: '4', label: 'Staff trained with ILO on child labour elimination' },
    { value: '1', label: 'International partner collaboration (ILO)' },
  ];

  return (
    <>
      <Seo
        title="Our Impact & Transparency"
        description="Verified community impact, ILO child labour elimination collaborations, climate action, and documented field activities of Manai Support and Empowerment Foundation in Nigeria."
        keywords={[
          'Manai Foundation impact',
          'Nigerian NGO transparency',
          'ILO elimination of child labour Nigeria',
          'climate action Nigeria',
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
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow="Verified activity" title={verifiedTitle}>
              {verifiedSubtitle}
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s: any, i: number) => (
              <Reveal key={s.label || i} delay={i * 80}>
                <div className="h-full rounded-sm border-t-2 border-gold bg-white-cool p-7">
                  <p className="font-display text-4xl font-extrabold text-primary">{s.value}</p>
                  <p className="mt-2 text-sm font-semibold text-ink-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white-cool">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Where we work" title="Two communities. One shared future.">
              Manai works directly in two communities, introduced through listening visits where
              the foundation shared its intentions and sought the communities' cooperation.
              Their names will be published with the organisation's approval.
            </SectionHeading>
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary">
              <MapPin size={16} className="text-gold-dark" /> Nigeria — precise locations to be
              confirmed
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-primary">
              <MessageCircle size={16} className="text-gold-dark" />
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="underline decoration-gold underline-offset-4">
                Ask us about our work on WhatsApp
              </a>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-sm bg-primary-navy p-8 text-white">
              <ShieldCheck className="text-gold-soft" size={30} />
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Transparency & accountability
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-light">
                Annual reports, financial summaries and governance documents will be published in
                this space once prepared and approved by the organisation. Accountability is a
                value we take seriously — and we would rather publish later than publish
                unverified claims.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-gold-soft">
                <FileText size={16} /> Reports section coming soon
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow="The story so far" title="Our documented activities.">
              Each of these records contributes to the foundation's growing public record.
            </SectionHeading>
          </Reveal>
          <ol className="mx-auto mt-12 max-w-3xl">
            {ACTIVITIES.map((a, i) => (
              <li key={a.slug} className="relative flex gap-5 pb-8 last:pb-0">
                {i < ACTIVITIES.length - 1 && (
                  <span className="absolute left-[15px] top-8 h-full w-px bg-gold-soft" aria-hidden="true" />
                )}
                <span className="relative mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-extrabold text-primary-navy">
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                    {a.category}
                  </p>
                  <Link to={`/stories/${a.slug}`} className="font-display text-lg font-bold hover:text-primary">
                    {a.title}
                  </Link>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{a.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
