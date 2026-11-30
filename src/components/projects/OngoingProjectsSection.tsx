import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  ArrowRight,
  Target,
  Sparkles,
  CheckCircle2,
  X,
  Layers,
  FolderKanban,
} from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { api, ProjectItem } from '@/services/api';

const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Back-to-School Support for Vulnerable Children',
    slug: 'back-to-school-support',
    category: 'Education',
    summary: 'Providing school kits, uniforms, and learning essentials to children at risk of dropping out.',
    body: 'Education is a fundamental human right. Through our grassroots outreach in peri-urban communities, we identify children facing financial exclusion and ensure they have fees, books, and uniforms to remain enrolled in school.',
    target_amount: 3500000,
    raised_amount: 1850000,
    featured: true,
    status: 'published',
    image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    created_at: new Date().toISOString(),
  },
  {
    id: 'p2',
    title: 'Women Livelihood & Vocational Empowerment',
    slug: 'women-livelihood-empowerment',
    category: 'Livelihoods',
    summary: 'Equipping female household heads with vocational skills, financial literacy, and micro-grants.',
    body: 'When you empower a woman, you empower an entire household. Our vocational cohorts provide hands-on tailoring, catering, and business management training to enable self-sustaining household income.',
    target_amount: 5000000,
    raised_amount: 2400000,
    featured: true,
    status: 'published',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    created_at: new Date().toISOString(),
  },
  {
    id: 'p3',
    title: 'Primary Health & Maternal Nutrition Outreach',
    slug: 'primary-health-maternal-nutrition',
    category: 'Healthcare',
    summary: 'Delivering basic health screenings, nutritional supplements, and maternal hygiene kits.',
    body: 'Preventable illnesses disproportionately affect underserved mothers and infants. We partner with local healthcare volunteers to bring free wellness checkups and essential nutrition packs to vulnerable families.',
    target_amount: 4000000,
    raised_amount: 1200000,
    featured: false,
    status: 'published',
    image_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    created_at: new Date().toISOString(),
  },
];

export default function OngoingProjectsSection({
  title = 'Ongoing Community Projects',
  eyebrow = 'Active Field Initiatives',
  subtitle = 'Grassroots community initiatives currently underway, funded through donor solidarity and implemented directly with the communities we serve.',
  limit,
  showViewAll = false,
}: {
  title?: string;
  eyebrow?: string;
  subtitle?: string;
  limit?: number;
  showViewAll?: boolean;
}) {
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    api
      .getPublicProjects()
      .then((data) => {
        if (data && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Fallback to default verified projects
      });
  }, []);

  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <section className="section-pad bg-white-soft border-t border-slate-100">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <Reveal>
            <SectionHeading eyebrow={eyebrow} title={title}>
              {subtitle}
            </SectionHeading>
          </Reveal>

          {showViewAll && (
            <Reveal delay={100}>
              <Link
                to="/our-work#projects"
                className="inline-flex items-center gap-2 font-display text-sm font-bold text-primary hover:text-primary-navy"
              >
                View all initiatives <ArrowRight size={16} />
              </Link>
            </Reveal>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project, idx) => {
            const target = Number(project.target_amount) || 0;
            const raised = Number(project.raised_amount) || 0;
            const percent = target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0;

            return (
              <Reveal key={project.id || idx} delay={idx * 80}>
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-sm border border-slate-200/80 bg-white shadow-sm transition hover:border-gold/60 hover:shadow-xl">
                  <div>
                    {/* Cover image & badges */}
                    <div className="relative h-52 w-full overflow-hidden bg-primary-navy">
                      <img
                        src={project.image_url || 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80'}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/80 via-transparent to-transparent" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="rounded-xs bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-gold-soft backdrop-blur">
                          {project.category}
                        </span>
                      </div>

                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1.5 rounded-xs bg-emerald-500/90 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                          Ongoing
                        </span>
                      </div>

                      {/* Bottom Banner Info */}
                      {project.featured && (
                        <div className="absolute bottom-3 left-3">
                          <span className="inline-flex items-center gap-1 rounded-xs bg-gold px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-primary-navy">
                            <Sparkles size={11} /> Featured Priority
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="font-display text-xl font-bold text-primary-navy cursor-pointer hover:text-primary transition-colors line-clamp-2"
                      >
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-3">
                        {project.summary}
                      </p>

                      {/* Funding Progress Bar */}
                      {target > 0 && (
                        <div className="mt-6 pt-5 border-t border-slate-100">
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="font-bold text-primary-navy">
                              ₦{raised.toLocaleString()} <span className="text-ink-muted font-normal">raised</span>
                            </span>
                            <span className="font-bold text-gold-dark">{percent}% funded</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-gold to-gold-dark transition-all duration-500"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex justify-end text-[11px] text-ink-muted">
                            Goal: ₦{target.toLocaleString()}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="border-t border-slate-100 p-4 bg-slate-50/50 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-bold text-primary hover:text-primary-dark underline decoration-gold/60 underline-offset-4"
                    >
                      Read full story
                    </button>
                    <Link
                      to={`/donate?project=${encodeURIComponent(project.title)}`}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-primary-navy transition shadow-sm"
                    >
                      <HeartHandshake size={14} className="text-gold-soft" />
                      Support Project
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-sm border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-5">
              <div>
                <span className="inline-block rounded-xs bg-gold-pale px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark mb-2">
                  {selectedProject.category} · Ongoing Project
                </span>
                <h2 className="text-2xl font-bold font-display text-primary-navy">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded p-1 text-slate-400 hover:text-primary-navy"
                aria-label="Close modal"
              >
                <X size={22} />
              </button>
            </div>

            {selectedProject.image_url && (
              <div className="relative h-60 w-full overflow-hidden rounded-sm mb-6 bg-slate-100">
                <img
                  src={selectedProject.image_url}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-slate max-w-none text-sm text-ink-muted leading-relaxed whitespace-pre-wrap mb-6">
              <p className="font-semibold text-ink text-base">{selectedProject.summary}</p>
              <div className="mt-4">{selectedProject.body}</div>
            </div>

            {/* Modal Progress Info */}
            {Number(selectedProject.target_amount) > 0 && (
              <div className="rounded-sm bg-slate-50 p-4 border border-slate-100 mb-6">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-primary-navy text-sm">
                    ₦{Number(selectedProject.raised_amount).toLocaleString()} Raised
                  </span>
                  <span className="text-xs text-ink-muted">
                    Goal: ₦{Number(selectedProject.target_amount).toLocaleString()}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gold-dark"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (Number(selectedProject.raised_amount) /
                            Number(selectedProject.target_amount)) *
                            100
                        )
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-sm px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Close
              </button>
              <Link
                to={`/donate?project=${encodeURIComponent(selectedProject.title)}`}
                onClick={() => setSelectedProject(null)}
                className="btn-gold !py-2.5 !text-xs"
              >
                <HeartHandshake size={16} /> Donate to this Project
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
