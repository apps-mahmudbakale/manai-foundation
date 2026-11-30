/*
# Create form submission tables for Manai Foundation website

1. New Tables
- `contact_enquiries`: general/partnership/volunteer/safeguarding enquiries from the contact page.
  - `id` (uuid, primary key), `name` (text), `email` (text), `phone` (text, optional),
    `enquiry_type` (text: general | partnership | volunteer | safeguarding), `subject` (text),
    `message` (text), `created_at` (timestamptz)
- `volunteer_applications`: volunteer sign-up submissions.
  - `id` (uuid), `full_name`, `email`, `phone`, `location`, `skills`, `interests`,
    `availability`, `motivation` (all text), `created_at`
- `newsletter_subscribers`: email sign-ups.
  - `id` (uuid), `email` (text, unique), `consent` (boolean), `created_at`
- `donation_pledges`: donation intents recorded until a payment provider is activated.
  - `id` (uuid), `donor_name`, `email`, `amount` (numeric), `currency` (text, default 'NGN'),
    `frequency` (text: one_time | monthly), `purpose` (text), `status` (text, default 'pledged'),
    `created_at`

2. Security
- RLS enabled on all four tables.
- Public visitors submit anonymously: INSERT policies exist for `anon` and `authenticated`.
- No public SELECT: submissions (including sensitive safeguarding reports) are confidential.
  Only `service_role` (server-side) may read them, via grant.
- Column-level INSERT grants limited to the fields the public may set.

3. Notes
- Submissions are read later by staff through a server-side (service role) admin tool.
- No destructive operations; tables are new and idempotent (IF NOT EXISTS).
*/

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  enquiry_type text NOT NULL DEFAULT 'general',
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS volunteer_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  location text NOT NULL,
  skills text,
  interests text NOT NULL,
  availability text NOT NULL,
  motivation text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  consent boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS donation_pledges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  email text NOT NULL,
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL DEFAULT 'NGN',
  frequency text NOT NULL DEFAULT 'one_time',
  purpose text,
  status text NOT NULL DEFAULT 'pledged',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteer_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE donation_pledges ENABLE ROW LEVEL SECURITY;

-- Public visitors submit anonymously; nobody can read submissions through the public API.
DROP POLICY IF EXISTS "public_insert_contact_enquiries" ON contact_enquiries;
CREATE POLICY "public_insert_contact_enquiries" ON contact_enquiries
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_volunteer_applications" ON volunteer_applications;
CREATE POLICY "public_insert_volunteer_applications" ON volunteer_applications
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_newsletter_subscribers" ON newsletter_subscribers;
CREATE POLICY "public_insert_newsletter_subscribers" ON newsletter_subscribers
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_insert_donation_pledges" ON donation_pledges;
CREATE POLICY "public_insert_donation_pledges" ON donation_pledges
FOR INSERT TO anon, authenticated WITH CHECK (true);

GRANT INSERT (name, email, phone, enquiry_type, subject, message) ON contact_enquiries TO anon, authenticated;
GRANT INSERT (full_name, email, phone, location, skills, interests, availability, motivation) ON volunteer_applications TO anon, authenticated;
GRANT INSERT (email, consent) ON newsletter_subscribers TO anon, authenticated;
GRANT INSERT (donor_name, email, amount, currency, frequency, purpose, status) ON donation_pledges TO anon, authenticated;

-- Server-side admin tooling reads submissions with the service role only.
GRANT SELECT ON contact_enquiries TO service_role;
GRANT SELECT ON volunteer_applications TO service_role;
GRANT SELECT ON newsletter_subscribers TO service_role;
GRANT SELECT ON donation_pledges TO service_role;
