import { useState, useEffect } from 'react';
import {
  Mail,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  Archive,
  Phone,
  ExternalLink,
  MessageSquare,
  Loader2,
  X,
  Send,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeMessage, setActiveMessage] = useState<any | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  useEffect(() => {
    loadMessages();
  }, []);

  async function loadMessages() {
    setLoading(true);
    try {
      const data = await api.getAdminMessages();
      setMessages(data);
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      setLoading(false);
    }
  }

  function openDetails(msg: any) {
    setActiveMessage(msg);
    setAdminNotes(msg.admin_notes || '');
  }

  async function updateStatus(id: string, newStatus: string) {
    try {
      await api.updateAdminMessage(id, { status: newStatus });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
      );
      if (activeMessage && activeMessage.id === id) {
        setActiveMessage((prev: any) => ({ ...prev, status: newStatus }));
      }
    } catch (err: any) {
      alert('Failed to update status: ' + err.message);
    }
  }

  async function saveNotes() {
    if (!activeMessage) return;
    setSavingNotes(true);
    try {
      await api.updateAdminMessage(activeMessage.id, { admin_notes: adminNotes });
      setMessages((prev) =>
        prev.map((m) => (m.id === activeMessage.id ? { ...m, admin_notes: adminNotes } : m))
      );
      setActiveMessage((prev: any) => ({ ...prev, admin_notes: adminNotes }));
    } catch (err: any) {
      alert('Failed to save notes: ' + err.message);
    } finally {
      setSavingNotes(false);
    }
  }

  const filtered = messages.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || m.enquiry_type === typeFilter;
    const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold font-display text-white tracking-tight">
          Inquiries & Messages Inbox
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Review incoming contact requests, partnerships, and child protection safeguarding cases.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by sender, email, subject, or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-900 py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-300 focus:border-amber-400 focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="general">General</option>
          <option value="partnership">Partnership</option>
          <option value="volunteer">Volunteer</option>
          <option value="safeguarding">Safeguarding (Confidential)</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm text-slate-300 focus:border-amber-400 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="new">New</option>
          <option value="in_progress">In Progress</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Messages Table */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center text-slate-400">
          <Mail className="mx-auto h-12 w-12 text-slate-600 mb-3" />
          <p className="font-semibold text-white">No messages found</p>
          <p className="text-xs text-slate-500 mt-1">Try adjusting your filters or search keywords.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Sender</th>
                  <th className="px-5 py-3.5">Subject & Preview</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filtered.map((m) => {
                  const isSafeguarding = m.enquiry_type === 'safeguarding';
                  return (
                    <tr
                      key={m.id}
                      className={`hover:bg-slate-800/50 cursor-pointer transition-colors ${
                        isSafeguarding ? 'bg-red-950/10' : ''
                      }`}
                      onClick={() => openDetails(m)}
                    >
                      <td className="px-5 py-4 whitespace-nowrap">
                        {isSafeguarding ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-red-500/20 px-2 py-0.5 text-xs font-bold text-red-300 border border-red-500/30">
                            <AlertTriangle className="h-3 w-3" />
                            Safeguarding
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-md bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-300 capitalize">
                            {m.enquiry_type}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="font-medium text-white">{m.name}</div>
                        <div className="text-xs text-slate-400">{m.email}</div>
                      </td>
                      <td className="px-5 py-4 max-w-xs truncate">
                        <div className="font-medium text-slate-200 truncate">{m.subject}</div>
                        <div className="text-xs text-slate-400 truncate">{m.message}</div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-400">
                        {new Date(m.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={m.status}
                          onChange={(e) => updateStatus(m.id, e.target.value)}
                          className={`rounded px-2 py-1 text-xs font-semibold focus:outline-none ${
                            m.status === 'new'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                              : m.status === 'in_progress'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : m.status === 'replied'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="in_progress">In Progress</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openDetails(m);
                          }}
                          className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Message Details Drawer/Modal */}
      {activeMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl my-8">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {activeMessage.enquiry_type === 'safeguarding' ? (
                    <span className="inline-flex items-center gap-1 rounded bg-red-500/20 px-2 py-0.5 text-xs font-bold text-red-300 border border-red-500/30">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Confidential Safeguarding Report
                    </span>
                  ) : (
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-xs font-medium text-slate-300 capitalize">
                      {activeMessage.enquiry_type}
                    </span>
                  )}
                  <span className="text-xs text-slate-500">
                    {new Date(activeMessage.created_at).toLocaleString()}
                  </span>
                </div>
                <h2 className="text-lg font-bold font-display text-white">{activeMessage.subject}</h2>
              </div>
              <button
                onClick={() => setActiveMessage(null)}
                className="rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sender Info Bar */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 mb-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500 uppercase font-semibold">From</p>
                <p className="text-sm font-semibold text-white">{activeMessage.name}</p>
                <p className="text-xs text-amber-400">{activeMessage.email}</p>
                {activeMessage.phone && (
                  <p className="text-xs text-slate-400 mt-0.5">Phone: {activeMessage.phone}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject)}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400"
                >
                  <Send className="h-3.5 w-3.5" />
                  Email Reply
                </a>
                {activeMessage.phone && (
                  <a
                    href={`https://wa.me/${activeMessage.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(activeMessage.name)}`}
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

            {/* Message Body */}
            <div className="mb-6">
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">
                Full Message Text
              </label>
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {activeMessage.message}
              </div>
            </div>

            {/* Internal Staff Notes */}
            <div className="border-t border-slate-800 pt-5">
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">
                Internal Staff Notes & Follow-up Log
              </label>
              <textarea
                rows={3}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder="Document actions taken, welfare checks conducted, or dates contacted..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Status:</span>
                  <select
                    value={activeMessage.status}
                    onChange={(e) => updateStatus(activeMessage.id, e.target.value)}
                    className="rounded bg-slate-800 px-2 py-1 text-xs font-semibold text-white focus:outline-none"
                  >
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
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
