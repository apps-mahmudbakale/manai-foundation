import { useState, useEffect, FormEvent } from 'react';
import {
  FileText,
  Save,
  ExternalLink,
  CheckCircle2,
  Loader2,
  Layers,
  Plus,
  Trash2,
} from 'lucide-react';
import { api, SitePage } from '@/services/api';

const PAGE_TABS = [
  { slug: 'home', label: 'Home Page', path: '/' },
  { slug: 'about', label: 'About Us', path: '/about' },
  { slug: 'our-work', label: 'Our Work', path: '/our-work' },
  { slug: 'impact', label: 'Our Impact', path: '/impact' },
  { slug: 'contact', label: 'Contact Info', path: '/contact' },
  { slug: 'donate', label: 'Donate Page', path: '/donate' },
];

export default function AdminPagesPage() {
  const [selectedSlug, setSelectedSlug] = useState('home');
  const [pageData, setPageData] = useState<SitePage | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [heroTitle, setHeroTitle] = useState('');
  const [heroEyebrow, setHeroEyebrow] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroImage, setHeroImage] = useState('');
  const [content, setContent] = useState<Record<string, any>>({});

  useEffect(() => {
    loadPage(selectedSlug);
  }, [selectedSlug]);

  async function loadPage(slug: string) {
    setLoading(true);
    setSaveSuccess(false);
    try {
      const data = await api.getPage(slug);
      setPageData(data);
      setHeroTitle(data.hero_title || '');
      setHeroEyebrow(data.hero_eyebrow || '');
      setHeroSubtitle(data.hero_subtitle || '');
      setHeroImage(data.hero_image || '');
      setContent(data.content || {});
    } catch (err) {
      console.error('Failed to load page:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      await api.updateAdminPage(selectedSlug, {
        title: pageData?.title || selectedSlug,
        hero_title: heroTitle,
        hero_eyebrow: heroEyebrow,
        hero_subtitle: heroSubtitle,
        hero_image: heroImage,
        content,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err: any) {
      alert('Error saving page: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  const currentTab = PAGE_TABS.find((t) => t.slug === selectedSlug);

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white tracking-tight">
            Website Pages & Content CMS
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Customize hero headlines, banners, mission statements, team members, and impact metrics.
          </p>
        </div>

        {currentTab && (
          <a
            href={currentTab.path}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Preview Live {currentTab.label}
          </a>
        )}
      </div>

      {/* Page Selector Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        {PAGE_TABS.map((tab) => (
          <button
            key={tab.slug}
            type="button"
            onClick={() => setSelectedSlug(tab.slug)}
            className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold transition-all ${
              selectedSlug === tab.slug
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-8">
          {saveSuccess && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 text-xs font-semibold text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Page content updated successfully and published to the live site!
            </div>
          )}

          {/* Section 1: Hero Banner Section */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <Layers className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Hero Banner Section
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Eyebrow / Small Category Tag
                </label>
                <input
                  type="text"
                  value={heroEyebrow}
                  onChange={(e) => setHeroEyebrow(e.target.value)}
                  placeholder="e.g. Community is our common ground"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Background Cover Image URL
                </label>
                <input
                  type="url"
                  value={heroImage}
                  onChange={(e) => setHeroImage(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Main Hero Headline
              </label>
              <input
                type="text"
                required
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                placeholder="Primary page headline"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm font-medium text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                Hero Subtitle / Lead Paragraph
              </label>
              <textarea
                rows={3}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                placeholder="Supporting description..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            {/* Live Hero Banner Preview */}
            {heroImage && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 uppercase block mb-2">
                  Banner Image Preview
                </span>
                <div className="relative h-36 w-full rounded-lg overflow-hidden bg-slate-950 border border-slate-800">
                  <img src={heroImage} alt="Hero banner preview" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/60 flex items-center px-6">
                    <div>
                      <p className="text-xs text-amber-400 font-semibold">{heroEyebrow}</p>
                      <p className="text-lg font-bold text-white font-display mt-0.5">{heroTitle}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Page-Specific Content Customizer */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-amber-400" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                Page Content & Section Settings
              </h2>
            </div>

            {/* HOME PAGE SPECIFIC FIELDS */}
            {selectedSlug === 'home' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Primary CTA Button Label
                    </label>
                    <input
                      type="text"
                      value={content.cta_primary_text || ''}
                      onChange={(e) => setContent({ ...content, cta_primary_text: e.target.value })}
                      placeholder="e.g. Support our mission"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Primary CTA Link URL
                    </label>
                    <input
                      type="text"
                      value={content.cta_primary_link || ''}
                      onChange={(e) => setContent({ ...content, cta_primary_link: e.target.value })}
                      placeholder="/donate"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Introduction Section Title
                  </label>
                  <input
                    type="text"
                    value={content.intro_title || ''}
                    onChange={(e) => setContent({ ...content, intro_title: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Introduction Section Narrative
                  </label>
                  <textarea
                    rows={3}
                    value={content.intro_text || ''}
                    onChange={(e) => setContent({ ...content, intro_text: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* ABOUT US SPECIFIC FIELDS */}
            {selectedSlug === 'about' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Mission Headline
                  </label>
                  <input
                    type="text"
                    value={content.mission_title || ''}
                    onChange={(e) => setContent({ ...content, mission_title: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Mission Statement
                  </label>
                  <textarea
                    rows={3}
                    value={content.mission_text || ''}
                    onChange={(e) => setContent({ ...content, mission_text: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Beliefs Callout Title
                  </label>
                  <input
                    type="text"
                    value={content.beliefs_subtitle || ''}
                    onChange={(e) => setContent({ ...content, beliefs_subtitle: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                {/* 6 Aims & Objectives */}
                <div className="pt-4 border-t border-slate-800">
                  <label className="block text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                    Aims & Objectives of the Association (6 Core Mandates)
                  </label>
                  <div className="space-y-3">
                    {(content.objectives || []).map((obj: any, idx: number) => (
                      <div key={idx} className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-amber-400">Objective #{obj.number || idx + 1}</span>
                        </div>
                        <input
                          type="text"
                          value={obj.title || ''}
                          onChange={(e) => {
                            const newObjs = [...(content.objectives || [])];
                            newObjs[idx] = { ...newObjs[idx], title: e.target.value };
                            setContent({ ...content, objectives: newObjs });
                          }}
                          placeholder="Objective Title"
                          className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white focus:border-amber-400 focus:outline-none"
                        />
                        <textarea
                          rows={2}
                          value={obj.text || ''}
                          onChange={(e) => {
                            const newObjs = [...(content.objectives || [])];
                            newObjs[idx] = { ...newObjs[idx], text: e.target.value };
                            setContent({ ...content, objectives: newObjs });
                          }}
                          placeholder="Official constitutional objective statement..."
                          className="w-full rounded border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Members Management */}
                <div className="pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-xs font-semibold text-amber-400 uppercase tracking-wider">
                      Leadership & Team Members
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const newTeam = [
                          ...(content.team || []),
                          {
                            id: String(Date.now()),
                            name: '',
                            role: '',
                            bio: '',
                            image: '',
                          },
                        ];
                        setContent({ ...content, team: newTeam });
                      }}
                      className="inline-flex items-center gap-1 rounded bg-slate-800 px-2.5 py-1 text-xs font-semibold text-amber-400 hover:bg-slate-700"
                    >
                      <Plus className="h-3 w-3" /> Add Member
                    </button>
                  </div>

                  <div className="space-y-4">
                    {(content.team || []).map((m: any, idx: number) => (
                      <div key={m.id || idx} className="rounded-lg border border-slate-800 bg-slate-950 p-4 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                          <span className="text-xs font-bold text-white">
                            {m.name ? m.name : `Team Member #${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const newTeam = (content.team || []).filter((_: any, i: number) => i !== idx);
                              setContent({ ...content, team: newTeam });
                            }}
                            className="rounded p-1 text-red-400 hover:bg-red-950/40 hover:text-red-300"
                            title="Remove team member"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                              Full Name
                            </label>
                            <input
                              type="text"
                              value={m.name || ''}
                              onChange={(e) => {
                                const newTeam = [...(content.team || [])];
                                newTeam[idx] = { ...newTeam[idx], name: e.target.value };
                                setContent({ ...content, team: newTeam });
                              }}
                              placeholder="e.g. Dr. Amina Yusuf"
                              className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                              Role / Position
                            </label>
                            <input
                              type="text"
                              value={m.role || ''}
                              onChange={(e) => {
                                const newTeam = [...(content.team || [])];
                                newTeam[idx] = { ...newTeam[idx], role: e.target.value };
                                setContent({ ...content, team: newTeam });
                              }}
                              placeholder="e.g. Executive Director"
                              className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                            Photo Image URL
                          </label>
                          <input
                            type="text"
                            value={m.image || ''}
                            onChange={(e) => {
                              const newTeam = [...(content.team || [])];
                              newTeam[idx] = { ...newTeam[idx], image: e.target.value };
                              setContent({ ...content, team: newTeam });
                            }}
                            placeholder="https://images.unsplash.com/... or /img/..."
                            className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white focus:border-amber-400 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
                            Brief Bio
                          </label>
                          <textarea
                            rows={2}
                            value={m.bio || ''}
                            onChange={(e) => {
                              const newTeam = [...(content.team || [])];
                              newTeam[idx] = { ...newTeam[idx], bio: e.target.value };
                              setContent({ ...content, team: newTeam });
                            }}
                            placeholder="Brief biographical description..."
                            className="w-full rounded border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300 focus:border-amber-400 focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* IMPACT SPECIFIC FIELDS: EDITABLE STATS */}
            {selectedSlug === 'impact' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Verified Section Headline
                  </label>
                  <input
                    type="text"
                    value={content.verified_title || ''}
                    onChange={(e) => setContent({ ...content, verified_title: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                {/* 4 Stats Cards */}
                <div>
                  <label className="block text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
                    Verified Impact Statistics Cards
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(content.stats || []).map((stat: any, idx: number) => (
                      <div key={idx} className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-500">Card #{idx + 1}</span>
                        </div>
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) => {
                            const newStats = [...(content.stats || [])];
                            newStats[idx] = { ...newStats[idx], value: e.target.value };
                            setContent({ ...content, stats: newStats });
                          }}
                          placeholder="e.g. 2 or 1,500+"
                          className="w-full rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-sm font-bold text-amber-400 focus:border-amber-400 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => {
                            const newStats = [...(content.stats || [])];
                            newStats[idx] = { ...newStats[idx], label: e.target.value };
                            setContent({ ...content, stats: newStats });
                          }}
                          placeholder="Description label"
                          className="w-full rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300 focus:border-amber-400 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CONTACT SPECIFIC FIELDS */}
            {selectedSlug === 'contact' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={content.email || ''}
                      onChange={(e) => setContent({ ...content, email: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Official Phone Number
                    </label>
                    <input
                      type="text"
                      value={content.phone || ''}
                      onChange={(e) => setContent({ ...content, phone: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      WhatsApp Display Number
                    </label>
                    <input
                      type="text"
                      value={content.whatsapp || ''}
                      onChange={(e) => setContent({ ...content, whatsapp: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      WhatsApp Direct Link URL
                    </label>
                    <input
                      type="url"
                      value={content.whatsapp_link || ''}
                      onChange={(e) => setContent({ ...content, whatsapp_link: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={content.office_address || ''}
                    onChange={(e) => setContent({ ...content, office_address: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* DONATE SPECIFIC FIELDS */}
            {selectedSlug === 'donate' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Official Bank Name
                    </label>
                    <input
                      type="text"
                      value={content.bank_name || ''}
                      onChange={(e) => setContent({ ...content, bank_name: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Account Name
                    </label>
                    <input
                      type="text"
                      value={content.account_name || ''}
                      onChange={(e) => setContent({ ...content, account_name: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Wire / Account Instructions
                  </label>
                  <input
                    type="text"
                    value={content.account_number || ''}
                    onChange={(e) => setContent({ ...content, account_number: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* OUR WORK SPECIFIC FIELDS */}
            {selectedSlug === 'our-work' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Section Headline
                  </label>
                  <input
                    type="text"
                    value={content.intro_title || ''}
                    onChange={(e) => setContent({ ...content, intro_title: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Introductory Text
                  </label>
                  <textarea
                    rows={3}
                    value={content.intro_text || ''}
                    onChange={(e) => setContent({ ...content, intro_text: e.target.value })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20 disabled:opacity-50 transition-all"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save & Publish {currentTab?.label}
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
