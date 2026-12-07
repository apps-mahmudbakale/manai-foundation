import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  Mail,
  Users,
  UserCheck,
  HeartHandshake,
  Newspaper,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Database,
  ShieldCheck,
  BookOpen,
} from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { api } from '@/services/api';
import Seo from '@/components/seo/Seo';

export default function AdminLayout() {
  const { user, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [neonStatus, setNeonStatus] = useState<boolean | null>(null);

  useEffect(() => {
    api
      .checkHealth()
      .then((res) => setNeonStatus(res.neonConnected))
      .catch(() => setNeonStatus(false));
  }, []);

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/pages', label: 'Pages & Content', icon: FileText },
    { to: '/admin/stories', label: 'Stories & Field News', icon: BookOpen },
    { to: '/admin/projects', label: 'Projects (Archived)', icon: FolderKanban },
    { to: '/admin/team', label: 'Team Members', icon: UserCheck },
    { to: '/admin/messages', label: 'Messages & Enquiries', icon: Mail },
    { to: '/admin/volunteers', label: 'Volunteers', icon: Users },
    { to: '/admin/donations', label: 'Donations & Pledges', icon: HeartHandshake },
    { to: '/admin/subscribers', label: 'Newsletter', icon: Newspaper },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      <Seo
        title="Admin CMS Portal"
        description="Internal management portal for Manai Support and Empowerment Foundation."
        noindex
      />
      {/* Mobile sidebar backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-slate-900 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-6">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold font-display text-lg">
              M
            </div>
            <div>
              <span className="font-display font-bold tracking-tight text-white block text-sm">
                Manai Foundation
              </span>
              <span className="text-[10px] tracking-wider font-semibold text-amber-400 uppercase block">
                Neon CMS Admin
              </span>
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="rounded p-1 text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Database Status Pill */}
        <div className="px-5 py-3 border-b border-slate-800/60 bg-slate-900/50">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Database className="h-3.5 w-3.5 text-slate-400" />
              Neon Engine
            </span>
            {neonStatus === true ? (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Connected
              </span>
            ) : neonStatus === false ? (
              <span className="inline-flex items-center gap-1 font-medium text-red-400" title="DATABASE_URL is not configured. Changes are temporary and will not persist across server restarts.">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                No DB (Temp)
              </span>
            ) : (
              <span className="text-slate-500">Checking...</span>
            )}
          </div>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer links / actions */}
        <div className="border-t border-slate-800 p-4 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="h-3.5 w-3.5" />
              View Public Website
            </span>
            <span className="text-[10px] text-slate-500 font-mono">↗</span>
          </Link>

          <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-amber-400 shrink-0">
                {user?.full_name?.charAt(0) || 'A'}
              </div>
              <div className="truncate">
                <p className="text-xs font-medium text-white truncate">{user?.full_name || 'Admin'}</p>
                <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign out"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900/80 px-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Management Portal
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-slate-800/80 border border-slate-700/60 px-3 py-1 text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Role: <span className="text-amber-400 font-semibold">{user?.role || 'admin'}</span>
            </div>
          </div>
        </header>

        {/* Dynamic page content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
