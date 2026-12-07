import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Share2,
  X,
} from 'lucide-react';
import { Reveal } from '@/components/layout/SiteChrome';
import { ACTIVITIES, Activity, IMG } from '@/content/organization';
import { api } from '@/services/api';
import Seo from '@/components/seo/Seo';

function estimateReadTime(activity: Activity) {
  const words = [activity.title, activity.summary, ...activity.body].join(' ').trim().split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 180))} min read`;
}

export default function StoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [stories, setStories] = useState<Activity[]>(ACTIVITIES);
  const [loadedFromApi, setLoadedFromApi] = useState(false);
  const activity = stories.find((a) => a.slug === slug);
  const [copied, setCopied] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    api
      .getPublicStories()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setStories(data);
      })
      .catch(() => {})
      .finally(() => setLoadedFromApi(true));
  }, []);

  useEffect(() => {
    setLightboxIdx(null);
    setCopied(false);
  }, [slug]);

  useEffect(() => {
    if (lightboxIdx === null || !activity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % activity.gallery.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + activity.gallery.length) % activity.gallery.length,
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, activity]);

  if (!activity && !loadedFromApi) {
    return (
      <section className="section-pad bg-white">
        <div className="container-site text-center text-ink-muted">Loading story...</div>
      </section>
    );
  }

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

  const others = stories.filter((a) => a.slug !== slug).slice(0, 3);
  const readTime = estimateReadTime(activity);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: activity.title, text: activity.summary, url });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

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

      {/* Editorial Article Header */}
      <header className="border-b border-slate-200 bg-white-cool pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="container-site max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-muted">
            <Link to="/stories" className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline">
              <ArrowLeft size={13} /> Stories &amp; Field News
            </Link>
            <span>/</span>
            <span className="uppercase tracking-wider text-gold-dark">{activity.category}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-primary-navy sm:text-5xl">
            {activity.title}
          </h1>

          <p className="mt-5 text-justify text-lg leading-relaxed text-ink-muted sm:text-xl">
            {activity.summary}
          </p>

          {/* Byline & Share Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-muted">
              <span className="inline-flex items-center gap-2 text-primary-navy">
                <BookOpen size={14} className="text-primary" />
                Manai Support and Empowerment Foundation
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} /> {readTime}
              </span>
              <span className="text-slate-300">•</span>
              <span className="rounded-full bg-primary-light px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                {activity.category}
              </span>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 rounded-sm border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-primary-navy shadow-sm transition hover:border-primary/40 hover:text-primary"
            >
              {copied ? <Check size={14} className="text-primary" /> : <Share2 size={14} />}
              {copied ? 'Link copied' : 'Share article'}
            </button>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <article className="bg-white py-12 sm:py-16">
        <div className="container-site max-w-4xl">
          {/* Lead Feature Image */}
          <figure className="overflow-hidden rounded-sm border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={activity.image}
              alt={activity.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <figcaption className="border-t border-slate-100 bg-white-cool px-4 py-2.5 text-xs font-medium text-ink-muted">
              Field documentation: {activity.title} — Manai Support and Empowerment Foundation.
            </figcaption>
          </figure>

          {/* Justified Editorial Prose */}
          <div className="mx-auto mt-10 max-w-3xl">
            {activity.body.map((para, index) => (
              <p
                key={para.slice(0, 40)}
                className={`mt-6 text-justify text-[17px] leading-[1.85] text-ink hyphens-auto sm:text-lg ${
                  index === 0
                    ? 'mt-0 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-extrabold first-letter:leading-none first-letter:text-primary'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}

            {/* Inline Callout */}
            <aside className="mt-12 rounded-sm border-l-4 border-gold bg-white-cool p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest2 text-gold-dark">
                Support Our Mission
              </p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-primary-navy">
                Help sustain grassroots action in our communities
              </h2>
              <p className="mt-2 text-justify text-sm leading-relaxed text-ink-muted">
                Your partnership and support enable Manai Support and Empowerment Foundation to
                work alongside the ILO to eliminate child labour in artisanal mining, cocoa farms,
                and child trafficking, advance climate action, and empower vulnerable households.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/donate" className="btn-primary !py-2.5 !text-sm">
                  <HeartHandshake size={16} /> Support our work
                </Link>
                <Link to="/get-involved" className="btn-secondary !py-2.5 !text-sm">
                  Partner with us
                </Link>
              </div>
            </aside>
          </div>

          {/* Photo Gallery with Lightbox */}
          {activity.gallery.length > 1 && (
            <div className="mx-auto mt-14 max-w-4xl border-t border-slate-200 pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-2xl font-bold text-primary-navy">
                  Field Photo Gallery
                </h2>
                <span className="text-xs font-semibold text-ink-muted">
                  Click any photo to enlarge ({activity.gallery.length} photos)
                </span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {activity.gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="group overflow-hidden rounded-sm border border-slate-200 bg-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <img
                      src={src}
                      alt={`${activity.title} — photo ${idx + 1}`}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Related Articles */}
      <section className="section-pad border-t border-slate-200 bg-white-cool">
        <div className="container-site">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep reading</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-primary-navy sm:text-3xl">
                More Field Reports &amp; News
              </h2>
            </div>
            <Link
              to="/stories"
              className="hidden items-center gap-1.5 text-sm font-bold text-primary hover:underline sm:inline-flex"
            >
              View all articles <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((a) => (
              <Reveal key={a.slug}>
                <Link
                  to={`/stories/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div className="overflow-hidden bg-slate-100">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest2 text-gold-dark">
                      {a.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-primary-navy group-hover:text-primary">
                      {a.title}
                    </h3>
                    <p className="mt-2 flex-1 line-clamp-3 text-justify text-sm leading-relaxed text-ink-muted">
                      {a.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                      Read article <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Field photo viewer"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            aria-label="Close photo viewer"
          >
            <X size={20} />
          </button>

          {activity.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + activity.gallery.length) % activity.gallery.length);
                }}
                className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % activity.gallery.length);
                }}
                className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div className="max-h-[85vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={activity.gallery[lightboxIdx]}
              alt={`${activity.title} — photo ${lightboxIdx + 1}`}
              className="max-h-[80vh] w-auto rounded-sm object-contain shadow-2xl"
            />
            <p className="mt-3 text-center text-xs font-medium text-white/80">
              Photo {lightboxIdx + 1} of {activity.gallery.length} — {activity.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
