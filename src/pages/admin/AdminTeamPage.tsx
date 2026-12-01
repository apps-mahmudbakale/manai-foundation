import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import {
  UserCheck,
  Plus,
  Edit,
  Trash2,
  Search,
  Loader2,
  X,
  Upload,
  Eye,
  EyeOff,
  ExternalLink,
  Database,
  AlertTriangle,
} from 'lucide-react';
import { api, TeamMemberItem } from '@/services/api';

function compressImageToDataUrl(file: File, maxDim = 500): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function AdminTeamPage() {
  const [members, setMembers] = useState<TeamMemberItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMemberItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [neonConnected, setNeonConnected] = useState<boolean | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [active, setActive] = useState(true);

  useEffect(() => {
    loadMembers();
    api
      .checkHealth()
      .then((res) => setNeonConnected(res.neonConnected))
      .catch(() => setNeonConnected(false));
  }, []);

  async function loadMembers() {
    setLoading(true);
    try {
      const data = await api.getAdminTeam();
      setMembers(data);
    } catch (err) {
      console.error('Failed to load team members:', err);
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingMember(null);
    setName('');
    setRole('');
    setBio('');
    setImage('');
    setDisplayOrder(members.length + 1);
    setActive(true);
    setIsModalOpen(true);
  }

  function openEditModal(member: TeamMemberItem) {
    setEditingMember(member);
    setName(member.name);
    setRole(member.role);
    setBio(member.bio);
    setImage(member.image || '');
    setDisplayOrder(member.display_order || 0);
    setActive(member.active !== false);
    setIsModalOpen(true);
  }

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImage(dataUrl);
    } catch (err: any) {
      alert('Could not process image: ' + err.message);
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        role: role.trim(),
        bio: bio.trim(),
        image: image.trim() || undefined,
        display_order: Number(displayOrder) || 0,
        active,
      };
      if (editingMember) {
        await api.updateAdminTeamMember(editingMember.id, payload);
      } else {
        await api.createAdminTeamMember(payload);
      }
      setIsModalOpen(false);
      await loadMembers();
    } catch (err: any) {
      alert('Error saving team member: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function toggleVisibility(member: TeamMemberItem) {
    try {
      const nextActive = !member.active;
      await api.updateAdminTeamMember(member.id, { active: nextActive });
      setMembers((prev) =>
        prev.map((m) => (m.id === member.id ? { ...m, active: nextActive } : m))
      );
    } catch (err: any) {
      alert('Failed to update visibility: ' + err.message);
    }
  }

  async function handleDelete(member: TeamMemberItem) {
    if (!window.confirm(`Remove "${member.name}" from the team?`)) return;
    try {
      await api.deleteAdminTeamMember(member.id);
      await loadMembers();
    } catch (err: any) {
      alert('Failed to delete team member: ' + err.message);
    }
  }

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase()) ||
      m.bio.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white tracking-tight">
            Leadership & Team Members
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Add, edit, upload portraits, and organize team profiles displayed on the About Us page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/about"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View on About Page
          </a>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add Team Member
          </button>
        </div>
      </div>

      {/* Database Connection Warning */}
      {neonConnected === false && (
        <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4 text-xs text-red-200 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-red-400" />
              Neon Database Not Connected (`DATABASE_URL` missing)
            </p>
            <p className="text-red-200/90 leading-relaxed">
              Your site is currently running without a live Neon PostgreSQL connection. On Cloudflare Pages, in-memory changes are temporary across server isolates — adding a 5th or 6th team member can reset or appear to replace previous uploads until you add <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">DATABASE_URL</code> in <strong>Cloudflare Pages → Settings → Environment variables</strong> (or <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">.env</code> locally).
            </p>
          </div>
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search team members by name, role, or qualifications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />
      </div>

      {/* Team Members Grid */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center text-slate-400">
          <UserCheck className="mx-auto h-12 w-12 text-slate-600 mb-3" />
          <p className="font-semibold text-white">No team members found</p>
          <p className="text-xs text-slate-500 mt-1">
            Click &ldquo;Add Team Member&rdquo; to publish a new team profile.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl border bg-slate-900 overflow-hidden flex flex-col justify-between transition-colors ${
                m.active
                  ? 'border-slate-800 hover:border-slate-700'
                  : 'border-slate-800/60 opacity-70'
              }`}
            >
              <div>
                <div className="relative aspect-square w-full bg-slate-800 overflow-hidden">
                  {m.image ? (
                    <img
                      src={m.image}
                      alt={m.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-slate-500 text-xs">
                      No Portrait
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-semibold text-amber-400 backdrop-blur">
                      #{m.display_order}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        m.active
                          ? 'bg-emerald-500/90 text-white'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {m.active ? 'Visible' : 'Hidden'}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <span className="inline-block rounded bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                    {m.role}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-base text-white">
                    {m.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    {m.bio}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/40 p-3">
                <button
                  onClick={() => toggleVisibility(m)}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white"
                  title={m.active ? 'Hide from website' : 'Show on website'}
                >
                  {m.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {m.active ? 'Hide' : 'Show'}
                </button>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(m)}
                    className="inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(m)}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-red-400 hover:bg-red-950/40 hover:text-red-300"
                    title="Delete member"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <h2 className="text-lg font-bold font-display text-white">
                {editingMember ? `Edit ${editingMember.name}` : 'Add Team Member'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Photo Upload + Preview */}
              <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
                <div className="h-20 w-20 shrink-0 rounded-lg overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center">
                  {image ? (
                    <img src={image} alt="Preview" className="h-full w-full object-cover object-top" />
                  ) : (
                    <UserCheck className="h-7 w-7 text-slate-500" />
                  )}
                </div>
                <div className="flex-1 space-y-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-amber-400 hover:bg-slate-700 transition-colors">
                    {uploadingPhoto ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    {uploadingPhoto ? 'Processing photo...' : 'Upload Portrait Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="Or paste image URL (https://... or /images/team/...)"
                    className="w-full rounded border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tabitha Joseph"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Role / Position *
                  </label>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Head of Account / Finance"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Qualifications & Bio *
                </label>
                <textarea
                  rows={3}
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Education, institution, and responsibilities at Manai Support and Empowerment Foundation..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-4">
                  <input
                    type="checkbox"
                    id="member-active"
                    checked={active}
                    onChange={(e) => setActive(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 text-amber-500 focus:ring-amber-400"
                  />
                  <label htmlFor="member-active" className="text-sm font-medium text-slate-300">
                    Visible on public About page
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg px-4 py-2 text-sm font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingMember ? 'Save Changes' : 'Add Team Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
