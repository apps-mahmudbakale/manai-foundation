import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HandHeart, Handshake, Leaf, ShieldCheck } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { ACTIVITIES, Activity, FOCUS_AREAS, IMG } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

const AREAS = [
  {
    icon: ShieldCheck,
    title: 'Elimination of child labour (ILO partnership)',
    text: 'Working alongside the International Labour Organization (ILO) and Community Child Labour Monitoring Committees (CCLMC), we campaign to eliminate child labour in artisanal mining, cocoa farms, and child trafficking across our society.',
  },
  {
    icon: Leaf,
    title: 'Climate action & climate change resilience',
    text: 'We integrate climate action into our grassroots work — raising awareness on climate change, supporting sustainable household practices, and helping vulnerable communities build resilience against environmental shocks.',
  },
  {
    icon: HandHeart,
    title: 'Community outreach & engagement',
    text: 'Manai begins every initiative by listening — introducing the foundation in the communities where we work, supporting children’s education, and seeking cooperation so that progress is shared work.',
  },
  {
    icon: Compass,
    title: 'Household support, empowerment & partnership',
    text: 'Practical support for women, youth, orphans, widows, and families — working with local leaders, civil society, and international partners like the ILO to create lasting social change.',
  },
];

export default function OurWorkPage() {
  const [page, setPage] = useState<SitePage | null>(null);
  const [stories, setStories] = useState<Activity[]>(ACTIVITIES);

  useEffect(() => {
    api.getPage('our-work').then(setPage).catch(() => {});
    api
      .getPublicStories()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setStories(data);
      })
      .catch(() => {});
  }, []);

  const eyebrow = page?.hero_eyebrow || 'Our work';
  const title = page?.hero_title || 'Practical support. Shared knowledge. Lasting hope.';
  const subtitle =
    page?.hero_subtitle ||
    'Our work is grounded in the everyday realities of the people we serve — beginning with listening, and built through partnership.';
  const image = page?.hero_image || IMG('img(2).jpg');

  return (
    <>
      <Seo
        title="Our Work — Child Labour Elimination, Climate Action & Empowerment"
        description="Explore Manai Support and Empowerment Foundation’s work in eliminating child labour with the ILO (artisanal mining, cocoa farms, child trafficking), climate action, and community empowerment."
        keywords={[
          'Manai Foundation our work',
          'elimination of child labour Nigeria',
          'ILO artisanal mining cocoa farms child trafficking',
          'climate action climate change Nigeria NGO',
          'community empowerment Nigeria',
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
            <SectionHeading eyebrow="How we work" title="Where we focus our energy.">
              These focus areas reflect the foundation's verified activities and approach.
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 80}>
                <div className="h-full rounded-sm border border-slate-100 bg-white p-8 shadow-sm transition hover:border-gold/50 hover:shadow-lg">
                  <span className="inline-flex rounded-full bg-primary-light p-3 text-primary">
                    <area.icon size={22} />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold">{area.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{area.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-primary-light">
        <div className="container-site">
          <Reveal>
            <SectionHeading eyebrow="Recent activities" title="Our work in the field.">
              Verified updates from the communities and partnerships we are building.
            </SectionHeading>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link
                  to={`/stories/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm bg-white shadow-sm transition hover:shadow-xl"
                >
                  <img
                    src={a.image}
                    alt={a.title}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                      {a.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold group-hover:text-primary">
                      {a.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{a.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                      Read more <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading center eyebrow="Where we work" title="Grounded in community.">
            Manai works directly in two communities, introduced through listening visits, and
            engages nationally through workshops and partners in Abuja and beyond.
          </SectionHeading>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {FOCUS_AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 100}>
                <img
                  src={area.image}
                  alt={area.title}
                  className="h-56 w-full rounded-sm object-cover shadow"
                  loading="lazy"
                />
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink-muted">
            Detailed locations and programme documentation will be published as they are verified
            and approved by the organisation.
          </p>
        </div>
      </section>
    </>
  );
}
