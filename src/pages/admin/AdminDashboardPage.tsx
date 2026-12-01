import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Mail,
  Users,
  UserCheck,
  FolderKanban,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Database,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { api } from '@/services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [neonStatus, setNeonStatus] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [statsData, healthData] = await Promise.all([
          api.getAdminStats(),
          api.checkHealth(),
        ]);
        setStats(statsData);
        setNeonStatus(healthData.neonConnected);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalPledged = Number(stats?.donations?.total_pledged || 0);
  const totalCompleted = Number(stats?.donations?.total_completed || 0);

  return (
    <div className="space-y-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white tracking-tight">
            Foundation Operations Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time status of community projects, incoming messages, and donor pledges.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/admin/team"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <UserCheck className="h-3.5 w-3.5 text-amber-400" />
            + Add Team Member
          </Link>
          <Link
            to="/admin/projects"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors shadow-sm"
          >
            <FolderKanban className="h-3.5 w-3.5" />
            + New Project
          </Link>
        </div>
      </div>

      {/* Neon DB Notice Banner (if not yet connected with live DB url) */}
      {neonStatus === false && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-5 text-amber-200">
          <div className="flex items-start gap-3">
            <Database className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">Neon PostgreSQL Connection Ready</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                The CMS API and all workflows are running in local dev-ready mode. To sync with your live Neon PostgreSQL database, paste your Neon connection string into <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">.env</code> as <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">DATABASE_URL=postgres://...</code> and execute <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">neon/schema.sql</code> in your Neon SQL console.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Donations Pledged */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Pledged
            </span>
            <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400 border border-emerald-500/20">
              <HeartHandshake className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-bold font-display text-white">
              ₦{totalPledged.toLocaleString()}
            </h2>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>Fulfilled: ₦{totalCompleted.toLocaleString()}</span>
              <Link to="/admin/donations" className="text-amber-400 hover:underline flex items-center gap-0.5">
                Ledger <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Incoming Inquiries */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Inquiries & Messages
            </span>
            <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400 border border-blue-500/20">
              <Mail className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-bold font-display text-white">
              {stats?.enquiries?.total_enquiries || 0}
            </h2>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                {stats?.enquiries?.new_enquiries || 0} New
              </span>
              <Link to="/admin/messages" className="text-amber-400 hover:underline flex items-center gap-0.5">
                Inbox <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Safeguarding Alerts */}
        <div className="rounded-xl border border-red-500/30 bg-red-950/20 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-red-300 uppercase tracking-wider">
              Safeguarding Reports
            </span>
            <div className="rounded-lg bg-red-500/20 p-2 text-red-400 border border-red-500/30">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-bold font-display text-red-200">
              {stats?.enquiries?.safeguarding_enquiries || 0}
            </h2>
            <div className="mt-2 flex items-center justify-between text-xs text-red-300/80">
              <span>Confidential welfare cases</span>
              <Link to="/admin/messages?type=safeguarding" className="text-red-300 font-semibold hover:underline flex items-center gap-0.5">
                Review <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Volunteers */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Volunteer Applications
            </span>
            <div className="rounded-lg bg-purple-500/10 p-2 text-purple-400 border border-purple-500/20">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-bold font-display text-white">
              {stats?.volunteers?.total_volunteers || 0}
            </h2>
            <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
              <span>{stats?.volunteers?.pending_volunteers || 0} Pending screening</span>
              <Link to="/admin/volunteers" className="text-amber-400 hover:underline flex items-center gap-0.5">
                Review <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Hubs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Hub 1: Projects Management */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-400 mb-2">
              <FolderKanban className="h-5 w-5" />
              <h3 className="font-semibold text-white">Projects & Field Programs</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Publish new field interventions, update funding progress, and add high-resolution photos for the public website.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {stats?.projects?.published_projects || 0} Published
            </span>
            <Link
              to="/admin/projects"
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              Open Manager ➔
            </Link>
          </div>
        </div>

        {/* Hub 2: Communications & Inquiries */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <Mail className="h-5 w-5" />
              <h3 className="font-semibold text-white">Messages & Outreach</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Track partnership proposals, volunteer queries, and community contact submissions with one-click email and WhatsApp follow-up.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {stats?.enquiries?.new_enquiries || 0} unaddressed
            </span>
            <Link
              to="/admin/messages"
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              Open Inbox ➔
            </Link>
          </div>
        </div>

        {/* Hub 3: Donations & Financial Tracker */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <HeartHandshake className="h-5 w-5" />
              <h3 className="font-semibold text-white">Donations & Pledges</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Manage donor commitments, reconcile bank transfer receipts, and export transaction audit spreadsheets for reporting.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              {stats?.donations?.count_pledges || 0} total records
            </span>
            <Link
              to="/admin/donations"
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              Open Tracker ➔
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
