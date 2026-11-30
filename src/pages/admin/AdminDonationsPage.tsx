import { useState, useEffect } from 'react';
import {
  HeartHandshake,
  Search,
  Filter,
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  Loader2,
  X,
  CreditCard,
  FileSpreadsheet,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminDonationsPage() {
  const [donations, setDonations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeDonation, setActiveDonation] = useState<any | null>(null);
  const [paymentRef, setPaymentRef] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadDonations();
  }, []);

  async function loadDonations() {
    setLoading(true);
    try {
      const data = await api.getAdminDonations();
      setDonations(data);
    } catch (err) {
      console.error('Failed to load donations:', err);
    } finally {
      setLoading(false);
    }
  }

  function openEdit(d: any) {
    setActiveDonation(d);
    setPaymentRef(d.payment_reference || '');
    setAdminNotes(d.admin_notes || '');
  }

  async function updateDonationStatus(newStatus: string) {
    if (!activeDonation) return;
    setSaving(true);
    try {
      await api.updateAdminDonation(activeDonation.id, {
        status: newStatus,
        payment_reference: paymentRef,
        admin_notes: adminNotes,
      });
      setDonations((prev) =>
        prev.map((d) =>
          d.id === activeDonation.id
            ? { ...d, status: newStatus, payment_reference: paymentRef, admin_notes: adminNotes }
            : d
        )
      );
      setActiveDonation((prev: any) => ({
        ...prev,
        status: newStatus,
        payment_reference: paymentRef,
        admin_notes: adminNotes,
      }));
    } catch (err: any) {
      alert('Failed to update record: ' + err.message);
    } finally {
      setSaving(false);
    }
  }

  // Export CSV
  function exportCSV() {
    const headers = [
      'Record ID',
      'Donor Name',
      'Email',
      'Amount',
      'Currency',
      'Frequency',
      'Designated Purpose',
      'Status',
      'Payment Reference',
      'Date Created',
    ];

    const rows = donations.map((d) => [
      d.id,
      `"${(d.donor_name || '').replace(/"/g, '""')}"`,
      d.email,
      d.amount,
      d.currency || 'NGN',
      d.frequency || 'one_time',
      `"${(d.purpose || '').replace(/"/g, '""')}"`,
      d.status,
      `"${(d.payment_reference || '').replace(/"/g, '""')}"`,
      new Date(d.created_at).toISOString(),
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `manai_donations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const totalPledged = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const totalCompleted = donations
    .filter((d) => d.status === 'completed')
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const totalPending = totalPledged - totalCompleted;

  const filtered = donations.filter((d) => {
    const matchesSearch =
      d.donor_name.toLowerCase().includes(search.toLowerCase()) ||
      d.email.toLowerCase().includes(search.toLowerCase()) ||
      (d.purpose && d.purpose.toLowerCase().includes(search.toLowerCase())) ||
      (d.payment_reference && d.payment_reference.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Title & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white tracking-tight">
            Donations & Pledges Ledger
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Track pledge fulfillment, verify offline bank transfers, and reconcile donor transactions.
          </p>
        </div>
        <button
          onClick={exportCSV}
          disabled={donations.length === 0}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors shadow-sm disabled:opacity-50"
        >
          <FileSpreadsheet className="h-4 w-4" />
          Export to CSV
        </button>
      </div>

      {/* KPI Metrics Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Total Pledges Recorded
          </p>
          <p className="mt-2 text-2xl font-bold font-display text-white">
            ₦{totalPledged.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-slate-400">{donations.length} total pledge records</p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5">
          <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
            Fulfilled / Confirmed Funds
          </p>
          <p className="mt-2 text-2xl font-bold font-display text-emerald-400">
            ₦{totalCompleted.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-emerald-300/80">
            {donations.filter((d) => d.status === 'completed').length} completed payments
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <p className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
            Pending Fulfillment
          </p>
          <p className="mt-2 text-2xl font-bold font-display text-amber-400">
            ₦{totalPending.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-amber-300/80">Awaiting donor bank transfer or card payment</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by donor name, email, purpose, or reference..."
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
          <option value="all">All Statuses</option>
          <option value="pledged">Pledged (Pending)</option>
          <option value="completed">Completed / Confirmed</option>
          <option value="failed">Failed / Disputed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Donations Table */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center text-slate-400">
          <HeartHandshake className="mx-auto h-12 w-12 text-slate-600 mb-3" />
          <p className="font-semibold text-white">No donations found</p>
          <p className="text-xs text-slate-500 mt-1">Donation pledges made from the Donate page will appear here.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Donor</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Frequency</th>
                  <th className="px-5 py-3.5">Purpose</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filtered.map((d) => (
                  <tr
                    key={d.id}
                    className="hover:bg-slate-800/50 cursor-pointer transition-colors"
                    onClick={() => openEdit(d)}
                  >
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="font-medium text-white">{d.donor_name}</div>
                      <div className="text-xs text-slate-400">{d.email}</div>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap font-bold text-white font-display">
                      ₦{Number(d.amount).toLocaleString()}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-400 capitalize">
                      {d.frequency?.replace('_', ' ') || 'One time'}
                    </td>
                    <td className="px-5 py-4 max-w-xs truncate text-xs text-amber-300">
                      {d.purpose || 'Where the need is greatest'}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold capitalize ${
                          d.status === 'completed'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : d.status === 'pledged'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}
                      >
                        {d.status === 'completed' ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {d.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-xs text-slate-400">
                      {new Date(d.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openEdit(d);
                        }}
                        className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Status / Reconcile Modal */}
      {activeDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl my-8">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4 mb-5">
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold">
                  Transaction #{activeDonation.id.slice(0, 8)}
                </span>
                <h2 className="text-xl font-bold font-display text-white">Reconcile Donation</h2>
              </div>
              <button
                onClick={() => setActiveDonation(null)}
                className="rounded p-1 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Donor & Amount Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400">Pledged Amount</span>
                <span className="text-xl font-bold font-display text-emerald-400">
                  ₦{Number(activeDonation.amount).toLocaleString()}
                </span>
              </div>
              <div className="text-xs text-slate-300 pt-2 border-t border-slate-800/80 space-y-1">
                <p>
                  <span className="text-slate-500">Donor:</span> {activeDonation.donor_name} (
                  <span className="text-amber-400">{activeDonation.email}</span>)
                </p>
                <p>
                  <span className="text-slate-500">Designated For:</span>{' '}
                  {activeDonation.purpose || 'Where the need is greatest'}
                </p>
                <p>
                  <span className="text-slate-500">Pledged On:</span>{' '}
                  {new Date(activeDonation.created_at).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Status Selector */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                  Update Payment Status
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => updateDonationStatus('completed')}
                    className={`rounded-lg p-2.5 text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                      activeDonation.status === 'completed'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-500/40'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    Completed / Received
                  </button>

                  <button
                    type="button"
                    onClick={() => updateDonationStatus('pledged')}
                    className={`rounded-lg p-2.5 text-xs font-semibold border flex items-center justify-center gap-1.5 transition-colors ${
                      activeDonation.status === 'pledged'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/40'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    Pledged (Pending)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Bank Reference / Gateway Transaction ID
                </label>
                <input
                  type="text"
                  value={paymentRef}
                  onChange={(e) => setPaymentRef(e.target.value)}
                  placeholder="e.g. STANBIC-TRF-90214 or FLW-184920"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                  Internal Administrative Notes
                </label>
                <textarea
                  rows={3}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Notes regarding donor phone call, receipt delivery, or bank reconciliation..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveDonation(null)}
                  className="rounded-lg px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => updateDonationStatus(activeDonation.status)}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
