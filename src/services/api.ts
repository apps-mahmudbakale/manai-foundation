// API Client for Manai Empowerment Foundation

const API_BASE = '/api';

function getAuthHeader(): Record<string, string> {
  const token = localStorage.getItem('manai_admin_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

// ----------------------------------------------------
// PUBLIC API
// ----------------------------------------------------
export interface ContactEnquiryInput {
  name: string;
  email: string;
  phone?: string;
  enquiry_type: string;
  subject: string;
  message: string;
}

export interface VolunteerApplicationInput {
  full_name: string;
  email: string;
  phone?: string;
  location: string;
  skills?: string;
  interests: string;
  availability: string;
  motivation: string;
}

export interface DonationPledgeInput {
  donor_name: string;
  email: string;
  amount: number;
  currency?: string;
  frequency: 'one_time' | 'monthly';
  purpose?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  body: string;
  target_amount: number;
  raised_amount: number;
  featured: boolean;
  status: 'draft' | 'published' | 'archived';
  image_url?: string;
  created_at: string;
}

export interface SitePage {
  slug: string;
  title: string;
  hero_eyebrow?: string;
  hero_title: string;
  hero_subtitle?: string;
  hero_image?: string;
  content: Record<string, any>;
  updated_at?: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  display_order: number;
  active: boolean;
  created_at?: string;
}

export interface StoryItem {
  id?: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  image: string;
  gallery: string[];
  featured?: boolean;
  published?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export const api = {
  // Health
  checkHealth: async () => {
    const res = await fetch(`${API_BASE}/health`);
    return handleResponse<{ status: string; neonConnected: boolean }>(res);
  },

  // Public form submissions
  submitContact: async (input: ContactEnquiryInput) => {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    return handleResponse<{ success: boolean; enquiry: any }>(res);
  },

  submitVolunteer: async (input: VolunteerApplicationInput) => {
    const res = await fetch(`${API_BASE}/volunteers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    return handleResponse<{ success: boolean; application: any }>(res);
  },

  submitNewsletter: async (email: string) => {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, consent: true }),
    });
    return handleResponse<{ success: boolean }>(res);
  },

  submitDonationPledge: async (input: DonationPledgeInput) => {
    const res = await fetch(`${API_BASE}/donations/pledge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    return handleResponse<{ success: boolean; pledge: any }>(res);
  },

  getPublicProjects: async () => {
    const res = await fetch(`${API_BASE}/projects`);
    return handleResponse<ProjectItem[]>(res);
  },

  getPublicTeam: async () => {
    const res = await fetch(`${API_BASE}/team`);
    return handleResponse<TeamMemberItem[]>(res);
  },

  getPublicStories: async () => {
    const res = await fetch(`${API_BASE}/stories`);
    return handleResponse<StoryItem[]>(res);
  },

  getPublicStory: async (slug: string) => {
    const res = await fetch(`${API_BASE}/stories/${encodeURIComponent(slug)}`);
    return handleResponse<StoryItem>(res);
  },

  // ----------------------------------------------------
  // ADMIN CMS API
  // ----------------------------------------------------
  adminLogin: async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse<{ token: string; user: any }>(res);
  },

  getAdminMe: async () => {
    const res = await fetch(`${API_BASE}/admin/me`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<{ user: any }>(res);
  },

  getAdminStats: async () => {
    const res = await fetch(`${API_BASE}/admin/stats`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<{
      donations: {
        total_pledged: number;
        total_completed: number;
        count_pledges: number;
        count_completed: number;
      };
      enquiries: {
        total_enquiries: number;
        new_enquiries: number;
        safeguarding_enquiries: number;
      };
      volunteers: {
        total_volunteers: number;
        pending_volunteers: number;
      };
      projects: {
        total_projects: number;
        published_projects: number;
      };
    }>(res);
  },

  getAdminProjects: async () => {
    const res = await fetch(`${API_BASE}/admin/projects`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<ProjectItem[]>(res);
  },

  createAdminProject: async (project: Partial<ProjectItem>) => {
    const res = await fetch(`${API_BASE}/admin/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(project),
    });
    return handleResponse<ProjectItem>(res);
  },

  updateAdminProject: async (id: string, project: Partial<ProjectItem>) => {
    const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(project),
    });
    return handleResponse<ProjectItem>(res);
  },

  deleteAdminProject: async (id: string) => {
    const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    return handleResponse<{ success: boolean }>(res);
  },

  getAdminMessages: async () => {
    const res = await fetch(`${API_BASE}/admin/messages`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<any[]>(res);
  },

  updateAdminMessage: async (id: string, update: { status?: string; admin_notes?: string }) => {
    const res = await fetch(`${API_BASE}/admin/messages/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(update),
    });
    return handleResponse<any>(res);
  },

  getAdminVolunteers: async () => {
    const res = await fetch(`${API_BASE}/admin/volunteers`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<any[]>(res);
  },

  updateAdminVolunteer: async (id: string, update: { status?: string; admin_notes?: string }) => {
    const res = await fetch(`${API_BASE}/admin/volunteers/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(update),
    });
    return handleResponse<any>(res);
  },

  getAdminDonations: async () => {
    const res = await fetch(`${API_BASE}/admin/donations`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<any[]>(res);
  },

  updateAdminDonation: async (
    id: string,
    update: { status?: string; payment_reference?: string; admin_notes?: string }
  ) => {
    const res = await fetch(`${API_BASE}/admin/donations/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(update),
    });
    return handleResponse<any>(res);
  },

  getAdminSubscribers: async () => {
    const res = await fetch(`${API_BASE}/admin/subscribers`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<any[]>(res);
  },

  // Pages CMS API
  getPage: async (slug: string) => {
    const res = await fetch(`${API_BASE}/pages/${slug}`);
    return handleResponse<SitePage>(res);
  },

  getAllPages: async () => {
    const res = await fetch(`${API_BASE}/pages`);
    return handleResponse<SitePage[]>(res);
  },

  updateAdminPage: async (slug: string, pageData: Partial<SitePage>) => {
    const res = await fetch(`${API_BASE}/admin/pages/${slug}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(pageData),
    });
    return handleResponse<SitePage>(res);
  },

  // Team Members CMS API
  getAdminTeam: async () => {
    const res = await fetch(`${API_BASE}/admin/team`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<TeamMemberItem[]>(res);
  },

  createAdminTeamMember: async (member: Partial<TeamMemberItem>) => {
    const res = await fetch(`${API_BASE}/admin/team`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(member),
    });
    return handleResponse<TeamMemberItem>(res);
  },

  updateAdminTeamMember: async (id: string, member: Partial<TeamMemberItem>) => {
    const res = await fetch(`${API_BASE}/admin/team/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(member),
    });
    return handleResponse<TeamMemberItem>(res);
  },

  deleteAdminTeamMember: async (id: string) => {
    const res = await fetch(`${API_BASE}/admin/team/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    return handleResponse<{ success: boolean }>(res);
  },

  // Stories & Field News CMS API
  getAdminStories: async () => {
    const res = await fetch(`${API_BASE}/admin/stories`, {
      headers: { ...getAuthHeader() },
    });
    return handleResponse<StoryItem[]>(res);
  },

  createAdminStory: async (story: Partial<StoryItem>) => {
    const res = await fetch(`${API_BASE}/admin/stories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(story),
    });
    return handleResponse<StoryItem>(res);
  },

  updateAdminStory: async (id: string, story: Partial<StoryItem>) => {
    const res = await fetch(`${API_BASE}/admin/stories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
      },
      body: JSON.stringify(story),
    });
    return handleResponse<StoryItem>(res);
  },

  deleteAdminStory: async (id: string) => {
    const res = await fetch(`${API_BASE}/admin/stories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    return handleResponse<{ success: boolean }>(res);
  },
};
