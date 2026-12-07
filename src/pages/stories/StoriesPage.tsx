import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Newspaper } from 'lucide-react';
import { PageHero, Reveal } from '@/components/layout/SiteChrome';
import { ACTIVITIES, Activity, IMG } from '@/content/organization';
import { api } from '@/services/api';
import Seo from '@/components/seo/Seo';

function estimateReadTime(activity: Activity) {
  const words = [activity.title, activity.summary, ...activity.body].join(' ').trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 180))} min read`;
}

export default function StoriesPage() {
  const [stories, setStories] = useState<Activity[]>(ACTIVITIES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    api
      .getPublicStories()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setStories(data);
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(stories.map((a) => a.category)))],
    [stories],
  );

  const filtered = useMemo(
    () =>
      selectedCategory === 'All'
        ? stories
        : stories.filter((a) => a.category === selectedCategory),
    [selectedCategory, stories],
  );

  const leadStory = filtered[0];
  const remainingStories = filtered.slice(1);

  return (
    <>
      <Seo
        title="Stories & Field News"
        description="Field reports, community visits, ILO child labour elimination engagements, climate action, and partnership updates from Manai Support and Empowerment Foundation."
        keywords={[
          'Manai Foundation stories',
          'field reports Nigeria NGO',
          'ILO elimination of child labour Nigeria',
          'artisanal mining cocoa farms child trafficking',
          'climate action Nigeria',
        ]}
        image={IMG('contact.jpg')}
      />
      <PageHero
        eyebrow="Stories & Field News"
        title="Real people. Practical action. Lasting hope."
        image={IMG('contact.jpg')}
      >
        Field reports, community dialogues, and partnership dispatches — drawn directly from the
        foundation&apos;s verified work in the field.
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site">
          {/* Editorial masthead & category filter bar */}
          <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">
                <Newspaper size={14} className="inline-block" /> Field Dispatch
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-primary-navy sm:text-4xl">
                Latest News &amp; Articles
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter stories by category">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition ${
                      active
                        ? 'bg-primary-navy text-white shadow-sm'
                        : 'border border-slate-200 bg-white-cool text-ink-muted hover:border-primary/40 hover:text-primary-navy'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lead Story */}
          {leadStory && (
            <div className="mt-10">
              <Reveal>
                <Link
                to={`/stories/${leadStory.slug}`}
                className="group grid overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition hover:shadow-xl lg:grid-cols-12"
              >
                <div className="relative overflow-hidden lg:col-span-7">
                  <img
                    src={leadStory.image}
                    alt={leadStory.title}
                    className="aspect-[16/10] h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-primary-navy shadow">
                    Featured Report
                  </span>
                </div>
                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                      <span>{leadStory.category}</span>
                      <span className="text-slate-300">•</span>
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <Clock size={12} /> {estimateReadTime(leadStory)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug text-primary-navy transition group-hover:text-primary sm:text-3xl">
                      {leadStory.title}
                    </h3>
                    <p className="mt-4 text-justify text-base leading-relaxed text-ink-muted">
                      {leadStory.summary}
                    </p>
                    {leadStory.body[1] && (
                      <p className="mt-3 line-clamp-3 text-justify text-sm leading-relaxed text-ink-muted/90">
                        {leadStory.body[1]}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                      <BookOpen size={14} className="text-primary" /> Manai Field Desk
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                      Read full article <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
              </Reveal>
            </div>
          )}

          {/* Secondary Article Grid */}
          {remainingStories.length > 0 && (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {remainingStories.map((a, i) => (
                <Reveal key={a.slug} delay={i * 70}>
                  <Link
                    to={`/stories/${a.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-sm border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <div className="overflow-hidden bg-slate-100">
                      <img
                        src={a.image}
                        alt={a.title}
                        className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest2">
                        <span className="text-gold-dark">{a.category}</span>
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Clock size={11} /> {estimateReadTime(a)}
                        </span>
                      </div>
                      <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-primary-navy transition group-hover:text-primary">
                        {a.title}
                      </h3>
                      <p className="mt-3 flex-1 text-justify text-sm leading-relaxed text-ink-muted">
                        {a.summary}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                        <span className="text-xs font-medium text-ink-muted">
                          {a.gallery.length > 1 ? `${a.gallery.length} field photos` : 'Field report'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                          Read article <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* Editorial Ethics & Safeguarding Footer */}
          <div className="mx-auto mt-16 max-w-3xl rounded-sm border border-slate-200 bg-white-cool px-6 py-5 text-center">
            <p className="text-justify text-sm leading-relaxed text-ink-muted sm:text-center">
              More field reports, articles, and press updates will appear here as the foundation&apos;s
              work grows. Beneficiary identities and dignity are always protected, and stories are
              published only with appropriate consent.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
