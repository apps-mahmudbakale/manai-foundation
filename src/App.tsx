import { Route, Routes, useLocation, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from '@/components/layout/SiteChrome';
import HomePage from '@/pages/home/HomePage';
import AboutPage from '@/pages/about/AboutPage';
import OurWorkPage from '@/pages/programs/OurWorkPage';
import ImpactPage from '@/pages/impact/ImpactPage';
import StoriesPage from '@/pages/stories/StoriesPage';
import StoryDetailPage from '@/pages/stories/StoryDetailPage';
import GetInvolvedPage from '@/pages/getInvolved/GetInvolvedPage';
import DonatePage from '@/pages/donate/DonatePage';
import ContactPage from '@/pages/contact/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Admin CMS Components
import { AdminAuthProvider } from '@/context/AdminAuthContext';
import AdminProtectedRoute from '@/components/admin/AdminProtectedRoute';
import AdminLayout from '@/components/admin/AdminLayout';
import AdminLoginPage from '@/pages/admin/AdminLoginPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminPagesPage from '@/pages/admin/AdminPagesPage';
import AdminProjectsPage from '@/pages/admin/AdminProjectsPage';
import AdminStoriesPage from '@/pages/admin/AdminStoriesPage';
import AdminTeamPage from '@/pages/admin/AdminTeamPage';
import AdminMessagesPage from '@/pages/admin/AdminMessagesPage';
import AdminVolunteersPage from '@/pages/admin/AdminVolunteersPage';
import AdminDonationsPage from '@/pages/admin/AdminDonationsPage';
import AdminSubscribersPage from '@/pages/admin/AdminSubscribersPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AdminAuthProvider>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/our-work" element={<OurWorkPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/stories/:slug" element={<StoryDetailPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin CMS Authentication */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected Admin CMS Workspace */}
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="pages" element={<AdminPagesPage />} />
            <Route path="projects" element={<AdminProjectsPage />} />
            <Route path="stories" element={<AdminStoriesPage />} />
            <Route path="team" element={<AdminTeamPage />} />
            <Route path="messages" element={<AdminMessagesPage />} />
            <Route path="volunteers" element={<AdminVolunteersPage />} />
            <Route path="donations" element={<AdminDonationsPage />} />
            <Route path="subscribers" element={<AdminSubscribersPage />} />
          </Route>
        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
