import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Eye,
  GraduationCap,
  HandHeart,
  Handshake,
  Heart,
  Scale,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import { AIMS_AND_OBJECTIVES, IMG, VALUES, Objective, TEAM_MEMBERS, TeamMember, sortTeamMembers } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

const VALUE_ICONS = [Heart, Scale, Users, Eye, Handshake];
const OBJECTIVE_ICONS = [GraduationCap, HandHeart, Scale, TrendingUp, BookOpen, Handshake];

export default function AboutPage() {
  const [page, setPage] = useState<SitePage | null>(null);
  const [apiTeam, setApiTeam] = useState<TeamMember[] | null>(null);

  useEffect(() => {
    api.getPage('about').then(setPage).catch(() => {});
    api.getPublicTeam().then(setApiTeam).catch(() => {});
  }, []);

  const eyebrow = page?.hero_eyebrow || 'Who we are';
  const title = page?.hero_title || 'Rooted in care. Built for change.';
  const subtitle =
    page?.hero_subtitle ||
    'Manai Support and Empowerment Foundation exists to support people as they shape healthier, more hopeful communities.';
  const image = page?.hero_image || IMG('img(3).jpg');
  const missionTitle = page?.content?.mission_title || 'We help people move from surviving to thriving.';
  const missionText =
    page?.content?.mission_text ||
    'Manai Foundation is a community-focused organisation committed to support, empowerment, climate action, and the elimination of child labour in partnership with the ILO. We listen first, respond with purpose and keep people at the centre of every initiative.';
  const beliefsTitle = page?.content?.beliefs_title || 'What we believe';
  const beliefsSubtitle = page?.content?.beliefs_subtitle || 'Change grows when people are seen, heard and supported.';
  const beliefs = page?.content?.beliefs || [
    'Communities hold deep knowledge about the futures they want.',
    'Empowerment is strongest when it is shared.',
    'Small, consistent action can create meaningful change.',
  ];
  const objectives: Objective[] = page?.content?.objectives || AIMS_AND_OBJECTIVES;
  const team: TeamMember[] = sortTeamMembers(apiTeam ?? page?.content?.team ?? TEAM_MEMBERS);

  return (
    <>
      <Seo
        title="About Us — Mission, Aims, Objectives & Team"
        description="Learn about Manai Support and Empowerment Foundation, our mission, ILO partnership to eliminate child labour, climate action work, core values, and leadership team in Nigeria."
        keywords={[
          'About Manai Support and Empowerment Foundation',
          'Manai Foundation team',
          'elimination of child labour ILO Nigeria',
          'climate action climate change Nigeria',
          'youth and women empowerment Nigeria',
          'girl child education tertiary support',
        ]}
        image={image}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Manai Support and Empowerment Foundation',
          mainEntity: {
            '@type': 'NGO',
            name: 'Manai Support and Empowerment Foundation',
            description: missionText,
            member: team.map((m) => ({
              '@type': 'Person',
              name: m.name,
              jobTitle: m.role,
              description: m.bio,
            })),
          },
        }}
      />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        image={image}
      >
        {subtitle}
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our mission" title={missionTitle}>
              {missionText}
            </SectionHeading>
            <p className="mt-4 leading-relaxed text-ink-muted">
              Our approach is practical and collaborative: bringing people together, sharing
              resources and creating opportunities that can continue long after a single event
              ends.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-sm bg-primary-light p-8">
              <h3 className="font-display text-lg font-bold text-primary-navy">{beliefsTitle}</h3>
              <p className="mt-2 font-display text-xl font-bold text-primary-dark">
                {beliefsSubtitle}
              </p>
              <ul className="mt-5 space-y-3 text-sm font-semibold text-ink">
                {beliefs.map((b: string, i: number) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Aims and Objectives Section */}
      <section className="section-pad bg-white-cool border-t border-slate-100">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Our Mandate"
              title="Aims & Objectives of the Association"
            >
              The constitutional mandate and core objectives guiding every initiative, humanitarian outreach, and community partnership of Manai Support and Empowerment Foundation.
            </SectionHeading>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((obj, i) => {
              const Icon = OBJECTIVE_ICONS[i % OBJECTIVE_ICONS.length];
              return (
                <Reveal key={obj.number} delay={i * 60}>
                  <div className="group relative flex h-full flex-col justify-between rounded-sm border border-slate-200/80 bg-white p-7 shadow-sm transition-all hover:border-gold/60 hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-pale text-gold-dark font-display font-extrabold text-sm ring-1 ring-gold/40">
                          0{obj.number}
                        </span>
                        <span className="rounded-full bg-slate-50 p-2 text-primary group-hover:bg-primary group-hover:text-gold transition-colors">
                          <Icon size={18} />
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-base font-bold text-primary-navy">
                        {obj.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {obj.text}
                      </p>
                    </div>
                    <div className="mt-5 h-0.5 w-10 bg-gold/40 group-hover:w-full group-hover:bg-gold transition-all duration-300" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-site">
          <Reveal>
            <SectionHeading center eyebrow="Our values" title="How we show up.">
              These commitments shape every decision, partnership and programme.
            </SectionHeading>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <Reveal key={v.name} delay={i * 80}>
                  <div className="h-full rounded-sm border border-slate-100 bg-white p-7 shadow-sm">
                    <span className="inline-flex rounded-full bg-gold-pale p-3 text-gold-dark">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{v.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-primary-dark">{v.quote}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Team Section */}
      <section className="section-pad bg-white-cool border-t border-slate-100">
        <div className="container-site">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Our Team"
              title="Leadership & Dedicated Team"
            >
              The committed individuals and field coordinators driving Manai Support and Empowerment Foundation's mission with integrity, accountability, and compassion.
            </SectionHeading>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <Reveal key={member.id || i} delay={(i % 4) * 80}>
                <div className="group h-full overflow-hidden rounded-sm border border-slate-200/80 bg-white shadow-sm transition-all hover:border-gold/60 hover:shadow-md flex flex-col justify-between">
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                      <img
                        src={member.image || IMG('img(1).jpg')}
                        alt={member.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <div className="p-6">
                      <span className="inline-block rounded-xs bg-gold-pale px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-dark">
                        {member.role}
                      </span>
                      <h3 className="mt-2.5 font-display text-lg font-bold text-primary-navy">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                  <div className="h-1 w-full bg-slate-100 group-hover:bg-gold transition-colors duration-300" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white border-t border-slate-100">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <img
              src={IMG('img(2).jpg')}
              alt="Community members gathered during a foundation activity"
              className="w-full rounded-sm object-cover shadow-lg"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading eyebrow="Our commitment" title="Accountable to the communities we serve.">
              We are a young institution building our public record carefully. Organisational
              details — leadership, registration, impact statistics and reports — will be
              published here as they are verified and approved for release.
            </SectionHeading>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/impact" className="btn-secondary">
                Our impact <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-primary">
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
