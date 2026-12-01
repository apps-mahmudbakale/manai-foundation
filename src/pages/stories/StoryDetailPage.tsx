import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal } from '@/components/layout/SiteChrome';
import { ACTIVITIES, IMG } from '@/content/organization';
import Seo from '@/components/seo/Seo';

export default function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const activity = ACTIVITIES.find((a) => a.slug === slug);

  if (!activity) {
    return (
      <section className="section-pad bg-white">
        <Seo
          title="Story Not Found"
          description="The requested story could not be found on Manai Support and Empowerment Foundation."
          noindex
        />
        <div className="container-site text-center">
          <h1 className="font-display text-3xl font-extrabold">Story not found</h1>
          <p className="mt-3 text-ink-muted">The story you are looking for does not exist.</p>
          <Link to="/stories" className="btn-primary mt-8">
            <ArrowLeft size={16} /> Back to stories
          </Link>
        </div>
      </section>
    );
  }

  const others = ACTIVITIES.filter((a) => a.slug !== slug);

  return (
    <>
      <Seo
        title={activity.title}
        description={activity.summary}
        keywords={[activity.title, activity.category, 'Manai Foundation', 'Nigeria NGO']}
        image={activity.image}
        type="article"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: activity.title,
          description: activity.summary,
          image: [activity.image],
          articleSection: activity.category,
          publisher: {
            '@type': 'NGO',
            name: 'Manai Support and Empowerment Foundation',
            logo: {
              '@type': 'ImageObject',
              url: IMG('logo.jpg'),
            },
          },
        }}
      />
      <header className="relative isolate overflow-hidden bg-primary-navy">
        <img src={activity.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/85 to-primary-navy/40" />
        <div className="container-site relative py-20 sm:py-24">
          <Link to="/stories" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-soft hover:text-white">
            <ArrowLeft size={14} /> All stories
          </Link>
          <p className="eyebrow mt-6 !text-gold-soft">{activity.category}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-5xl">
            {activity.title}
          </h1>
        </div>
      </header>

      <article className="section-pad bg-white">
        <div className="container-site max-w-3xl">
          {activity.body.map((para) => (
            <p key={para.slice(0, 40)} className="mt-6 text-lg leading-relaxed text-ink first:mt-0">
              {para}
            </p>
          ))}
          {activity.gallery.length > 1 && (
            <>
              <h2 className="mt-12 font-display text-2xl font-bold">Photos</h2>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {activity.gallery.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt={activity.title}
                    className="aspect-square w-full rounded-sm object-cover shadow"
                    loading="lazy"
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </article>

      <section className="section-pad bg-white-cool">
        <div className="container-site">
          <h2 className="font-display text-2xl font-bold">Keep exploring</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((a) => (
              <Reveal key={a.slug}>
                <Link to={`/stories/${a.slug}`} className="group block overflow-hidden rounded-sm bg-white shadow-sm transition hover:shadow-lg">
                  <img src={a.image} alt={a.title} className="h-44 w-full object-cover" loading="lazy" />
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">{a.category}</p>
                    <h3 className="mt-1.5 font-display font-bold group-hover:text-primary">{a.title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
