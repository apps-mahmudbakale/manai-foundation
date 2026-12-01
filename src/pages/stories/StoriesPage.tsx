import { Link } from 'react-router-dom';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { ACTIVITIES, IMG } from '@/content/organization';
import Seo from '@/components/seo/Seo';

export default function StoriesPage() {
  return (
    <>
      <Seo
        title="Stories & Field News"
        description="Field reports, community visits, ILO capacity building workshops, and partnership updates from Manai Support and Empowerment Foundation."
        keywords={[
          'Manai Foundation stories',
          'field reports Nigeria NGO',
          'financial education workshop Abuja',
          'community outreach news',
        ]}
        image={IMG('contact.jpg')}
      />
      <PageHero
        eyebrow="Stories & news"
        title="Real people. Practical action. Lasting hope."
        image={IMG('contact.jpg')}
      >
        Field reports, community visits and partnership updates — drawn directly from the
        foundation's published activities.
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site">
          <SectionHeading eyebrow="Latest" title="Recently in the field." />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {ACTIVITIES.map((a, i) => (
              <Reveal key={a.slug} delay={i * 80}>
                <Link
                  to={`/stories/${a.slug}`}
                  className="group grid h-full overflow-hidden rounded-sm bg-white-cool shadow-sm transition hover:shadow-xl sm:grid-cols-2"
                >
                  <div className="overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="h-full min-h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                      {a.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold group-hover:text-primary">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{a.summary}</p>
                    <span className="mt-4 inline-block text-sm font-bold text-primary underline decoration-gold underline-offset-4">
                      Read the story
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-14 max-w-2xl text-center text-sm text-ink-muted">
            More stories, publications and press releases will appear here as the foundation's
            work grows. Beneficiary identities are always protected, and stories are published
            only with appropriate consent.
          </p>
        </div>
      </section>
    </>
  );
}
