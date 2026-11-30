import { useState, useEffect } from 'react';
import {
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  MapPin,
  Calendar,
  Briefcase,
  Mail,
  Phone,
  MessageSquare,
  Loader2,
  X,
  Send,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminVolunteersPage() {
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeVolunteer, setActiveVolunteer] = useState<any | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    loadVolunteers();
  }, []);

  async function loadVolunteers() {
    setLoading(true);
    try {
      const data = await api.getAdminVolunteers();
      setVolunteers(data);
    } catch (err) {
      console.error('Failed to load volunteers:', err);
    } finally {
      setLoading(false);
    }
  }

  function openDetails(v: any) {
    setActiveVolunteer(v);
    setAdminNotes(v.admin_notes || '');
  }

  async function updateStatus(id: string, newStatus: string) {
    try {
      await api.updateAdminVolunteer(id, { status: newStatus });
      setVolunteers((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
      );
      if (activeVolunteer && activeVolunteer.id === id) {
        setActiveVolunteer((prev: any) => ({ ...prev, status: newStatus }));
      }
    } catch (err: any) {
      alert('Failed to update status: ' + err.message);
    }
  }

  async function saveNotes() {
    if (!activeVolunteer) return;
    setSavingNotes(true);
    try {
      await api.updateAdminVolunteer(activeVolunteer.id, { admin_notes: adminNotes });
      setVolunteers((prev) =>
        prev.map((v) => (v.id === activeVolunteer.id ? { ...v, admin_notes: adminNotes } : v))
      );
      setActiveVolunteer((prev: any) => ({ ...prev, admin_notes: adminNotes }));
    } catch (err: any) {
      alert('Failed to save notes: ' + err.message);
    } finally {
      setSavingNotes(false);
    }
  }

  const filtered = volunteers.filter((v) => {
    const matchesSearch =
      v.full_name.toLowerCase().includes(search.toLowerCase()) ||
      v.email.toLowerCase().includes(search.toLowerCase()) ||
      v.location.toLowerCase().includes(search.toLowerCase()) ||
      (v.skills && v.skills.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || v.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-bold font-display text-white tracking-tight">
          Volunteer Applications
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Review, screen, and onboard community volunteers offering their time and expertise.
        </p>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search volunteers by name, email, location, or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-300 focus:border-amber-400 focus:outline-none"
        >
          <option value="all">All Application Statuses</option>
          <option value="pending">Pending</option>
          <option value="reviewing">Under Review</option>
          <option value="accepted">Accepted / Onboarded</option>
          <option value="declined">Declined</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center text-slate-400">
          <Users className="mx-auto h-12 w-12 text-slate-600 mb-3" />
          <p className="font-semibold text-white">No volunteer applications found</p>
          <p className="text-xs text-slate-500 mt-1">Submissions from the Get Involved page will appear here.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Applicant</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Interests & Skills</th>
                  <th className="px-5 py-3.5">Availability</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filtered.map((v) => (
                  <tr
                    key={v.id}
                    className="hover:bg-slate-800/50 cursor-pointer transition-colors"
                    onClick={() => openDetails(v)}
                  >
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="font-medium text-white">{v.full_name}</div>
                      <div className="text-xs text-slate-400">{v.email}</div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-300">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-slate-500" />
                        {v.location}
                      </span>
                    </td>
                    <td className="px-5 py-4 max-w-xs truncate text-xs">
                      <div className="font-medium text-amber-400 truncate">{v.interests}</div>
                      <div className="text-slate-400 truncate">{v.skills || 'No specific skills listed'}</div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-400">
                      {v.availability}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={v.status}
                        onChange={(e) => updateStatus(v.id, e.target.value)}
                        className={`rounded px-2 py-1 text-xs font-semibold focus:outline-none ${
                          v.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : v.status === 'reviewing'
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                            : v.status === 'accepted'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="accepted">Accepted</option>
                        <option value="declined">Declined</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetails(v);
                        }}
                        className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
                      >
                        Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Volunteer Details Modal */}
      {activeVolunteer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl my-8">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-5">
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold">
                  Applied on {new Date(activeVolunteer.created_at).toLocaleDateString()}
                </span>
                <h2 className="text-xl font-bold font-display text-white">{activeVolunteer.full_name}</h2>
              </div>
              <button
                onClick={() => setActiveVolunteer(null)}
                className="rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Contact & Info Bar */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-amber-400 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  {activeVolunteer.email}
                </p>
                {activeVolunteer.phone && (
                  <p className="text-xs text-slate-300 flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                    {activeVolunteer.phone}
                  </p>
                )}
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  Location: {activeVolunteer.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${activeVolunteer.email}?subject=Manai%20Foundation%20Volunteer%20Application`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  Email Candidate
                </a>
                {activeVolunteer.phone && (
                  <a
                    href={`https://wa.me/${activeVolunteer.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(activeVolunteer.full_name)}%2C%20from%20Manai%20Foundation`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>

            {/* Profile Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Interests</p>
                <p className="text-sm text-amber-300 font-medium">{activeVolunteer.interests}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Availability</p>
                <p className="text-sm text-slate-200 font-medium">{activeVolunteer.availability}</p>
              </div>
            </div>

            <div className="mb-5">
              <p className="text-xs font-semibold text-slate-400 uppercase mb-1.5">Relevant Skills</p>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs text-slate-200">
                {activeVolunteer.skills || 'No specific technical skills mentioned.'}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-400 uppercase mb-1.5">Motivation Statement</p>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                {activeVolunteer.motivation}
              </div>
            </div>

            {/* Staff Notes */}
            <div className="border-t border-slate-800 pt-5">
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">
                Internal Onboarding Notes & Interview Feedback
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Interview notes, assigned field coordinator, or onboarding status..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Status:</span>
                  <select
                    value={activeVolunteer.status}
                    onChange={(e) => updateStatus(activeVolunteer.id, e.target.value)}
                    className="rounded bg-slate-800 px-2 py-1 text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="accepted">Accepted</option>
                    <option value="declined">Declined</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={saveNotes}
                  disabled={savingNotes}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
                >
                  {savingNotes && <Loader2 className="h-3 w-3 animate-spin" />}
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
