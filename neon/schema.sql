-- Neon PostgreSQL Schema for Manai Empowerment Foundation CMS
-- Run this in your Neon SQL Console to initialize all required tables.

-- 1. Admin Users (for CMS authentication)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin', -- 'superadmin', 'admin', 'editor'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Projects & Community Programs (Dynamic CMS)
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL, -- 'Education', 'Livelihoods', 'Healthcare', 'Community Outreach'
  summary TEXT NOT NULL,
  body TEXT NOT NULL,
  target_amount NUMERIC(12, 2) DEFAULT 0,
  raised_amount NUMERIC(12, 2) DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'published', -- 'draft', 'published', 'archived'
  image_url TEXT,
  gallery TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Contact Enquiries & Feedback (with Status Workflow)
CREATE TABLE IF NOT EXISTS contact_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  enquiry_type TEXT NOT NULL DEFAULT 'general', -- 'general', 'partnership', 'volunteer', 'safeguarding'
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new', -- 'new', 'in_progress', 'replied', 'archived'
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Volunteer Applications (with Applicant Screening Workflow)
CREATE TABLE IF NOT EXISTS volunteer_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  location TEXT NOT NULL,
  skills TEXT,
  interests TEXT NOT NULL,
  availability TEXT NOT NULL,
  motivation TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'reviewing', 'accepted', 'declined'
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Donation Pledges & Transactions Ledger
CREATE TABLE IF NOT EXISTS donation_pledges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name TEXT NOT NULL,
  email TEXT NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'NGN',
  frequency TEXT NOT NULL DEFAULT 'one_time', -- 'one_time', 'monthly'
  purpose TEXT,
  status TEXT NOT NULL DEFAULT 'pledged', -- 'pledged', 'completed', 'failed', 'cancelled'
  payment_reference TEXT,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Site Pages CMS (Manage website pages, hero sections, and content blocks)
CREATE TABLE IF NOT EXISTS site_pages (
  slug TEXT PRIMARY KEY, -- 'home', 'about', 'our-work', 'impact', 'contact', 'donate'
  title TEXT NOT NULL,
  hero_eyebrow TEXT,
  hero_title TEXT NOT NULL,
  hero_subtitle TEXT,
  hero_image TEXT,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Leadership & Team Members
CREATE TABLE IF NOT EXISTS team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT NOT NULL,
  image TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices for performance
CREATE INDEX IF NOT EXISTS idx_contact_enquiries_status ON contact_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_enquiries_type ON contact_enquiries(enquiry_type);
CREATE INDEX IF NOT EXISTS idx_volunteer_status ON volunteer_applications(status);
CREATE INDEX IF NOT EXISTS idx_donations_status ON donation_pledges(status);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_team_members_order ON team_members(display_order, created_at);
