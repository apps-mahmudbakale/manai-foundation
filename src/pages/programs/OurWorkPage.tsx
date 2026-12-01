import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, GraduationCap, HandHeart, Handshake } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { ACTIVITIES, FOCUS_AREAS, IMG } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import OngoingProjectsSection from '@/components/projects/OngoingProjectsSection';
import Seo from '@/components/seo/Seo';

const AREAS = [
  {
    icon: HandHeart,
    title: 'Community outreach & engagement',
    text: 'Manai begins every initiative by listening — introducing the foundation in the communities where we work, sharing the goodwill we intend to bring, and seeking cooperation so that progress is shared work.',
  },
  {
    icon: GraduationCap,
    title: 'Capacity building & financial education',
    text: 'Through workshops and staff development — including International Labour Organization (ILO) training on financial education in Abuja — we strengthen the knowledge that households and communities can build on.',
  },
  {
    icon: Compass,
    title: 'Household support & empowerment',
    text: 'Practical support for mothers, children, families and households — turning potential into possibility through resources and opportunities that outlast a single event.',
  },
  {
    icon: Handshake,
    title: 'Partnership & collaboration',
    text: 'We work with institutions and development partners who share our values. Our growing collaboration with the ILO includes workshops and screening exercises hosted at our office.',
  },
];

export default function OurWorkPage() {
  const [page, setPage] = useState<SitePage | null>(null);

  useEffect(() => {
    api.getPage('our-work').then(setPage).catch(() => {});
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
        title="Our Work & Ongoing Community Projects"
        description="Explore ongoing community projects, capacity building, financial education workshops, and household empowerment initiatives by Manai Support and Empowerment Foundation."
        keywords={[
          'Manai Foundation projects',
          'ongoing NGO projects Nigeria',
          'community outreach Nigeria',
          'ILO financial education workshop Abuja',
          'household empowerment',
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
            {ACTIVITIES.map((a, i) => (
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

      {/* Ongoing Community Projects Section */}
      <div id="projects">
        <OngoingProjectsSection
          eyebrow="Active Field Programs"
          title="Ongoing Projects & Field Interventions"
          subtitle="Explore the grassroots projects currently underway across our partner communities, with real-time funding progress and direct support pathways."
        />
      </div>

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
