import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { sql, isDbConnected } from './db';
import { hashPassword, comparePassword, generateToken, verifyToken, AdminJwtPayload } from './auth';

export const app = express();

app.use(cors());
app.use(express.json());

// Extend express Request to include admin user
declare global {
  namespace Express {
    interface Request {
      admin?: AdminJwtPayload;
    }
  }
}

// In-memory fallback stores for local testing before DATABASE_URL is provided
const fallbackData = {
  projects: [
    {
      id: 'p1',
      title: 'Back-to-School Support for Vulnerable Children',
      slug: 'back-to-school-support',
      category: 'Education',
      summary: 'Providing school kits, uniforms, and learning essentials to children at risk of dropping out.',
      body: 'Education is a fundamental human right. Through our grassroots outreach in peri-urban communities, we identify children facing financial exclusion and ensure they have fees, books, and uniforms to remain enrolled.',
      target_amount: 3500000,
      raised_amount: 1850000,
      featured: true,
      status: 'published',
      image_url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
      created_at: new Date().toISOString(),
    },
    {
      id: 'p2',
      title: 'Women Livelihood & Vocational Empowerment',
      slug: 'women-livelihood-empowerment',
      category: 'Livelihoods',
      summary: 'Equipping female household heads with vocational skills, financial literacy, and micro-grants.',
      body: 'When you empower a woman, you empower an entire household. Our vocational cohorts provide hands-on tailoring, catering, and business management training.',
      target_amount: 5000000,
      raised_amount: 2400000,
      featured: true,
      status: 'published',
      image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
      created_at: new Date().toISOString(),
    },
  ],
  messages: [
    {
      id: 'm1',
      name: 'Amina Bello',
      email: 'amina.bello@example.org',
      phone: '+234 802 345 6789',
      enquiry_type: 'partnership',
      subject: 'Partnership inquiry for Q1 Education outreach',
      message: 'Greetings from Youth Action Initiative. We would love to collaborate with Manai Foundation on your next community school kit distribution.',
      status: 'new',
      admin_notes: '',
      created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
    {
      id: 'm2',
      name: 'Confidential Reporter',
      email: 'community.monitor@gmail.com',
      phone: '+234 810 000 1122',
      enquiry_type: 'safeguarding',
      subject: 'Child protection observation in outreach zone',
      message: 'Reporting a vulnerable household requiring direct welfare inspection in the Sabo community.',
      status: 'in_progress',
      admin_notes: 'Welfare officer notified for family assessment visit.',
      created_at: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    },
  ],
  volunteers: [
    {
      id: 'v1',
      full_name: 'David Okafor',
      email: 'david.okafor@example.com',
      phone: '+234 809 123 4567',
      location: 'Abuja, FCT',
      skills: 'Photography, Media Production, Social Media',
      interests: 'Community storytelling and field documentation',
      availability: 'Weekends (Saturday full day)',
      motivation: 'I want to lend my camera and storytelling skills to document grassroots beneficiary impact.',
      status: 'pending',
      admin_notes: '',
      created_at: new Date(Date.now() - 1000 * 60 * 500).toISOString(),
    },
  ],
  donations: [
    {
      id: 'd1',
      donor_name: 'Fatima Aliyu',
      email: 'fatima.aliyu@example.com',
      amount: 50000,
      currency: 'NGN',
      frequency: 'one_time',
      purpose: 'Household empowerment',
      status: 'completed',
      payment_reference: 'STANBIC-TRF-99238',
      admin_notes: 'Bank transfer confirmed on 22nd Nov.',
      created_at: new Date(Date.now() - 1000 * 60 * 1440).toISOString(),
    },
    {
      id: 'd2',
      donor_name: 'Dr. Michael Adeyemi',
      email: 'm.adeyemi@healthlink.ng',
      amount: 100000,
      currency: 'NGN',
      frequency: 'monthly',
      purpose: 'Where the need is greatest',
      status: 'pledged',
      payment_reference: null,
      admin_notes: 'Followed up with account details.',
      created_at: new Date(Date.now() - 1000 * 60 * 200).toISOString(),
    },
  ],
  subscribers: [
    {
      id: 's1',
      email: 'info@partnerorg.ng',
      consent: true,
      created_at: new Date().toISOString(),
    },
  ],
  pages: {
    home: {
      slug: 'home',
      title: 'Home Page',
      hero_eyebrow: 'Community is our common ground',
      hero_title: 'Support that becomes strength.',
      hero_subtitle: 'Manai Support and Empowerment Foundation walks with people and communities as they build brighter, more self-sustaining futures.',
      hero_image: 'https://manaiempowermentfoundation.org/img/img(1).jpg',
      content: {
        intro_eyebrow: 'Our Foundation',
        intro_title: 'We believe lasting change begins in the community.',
        intro_text: 'The challenges facing households and vulnerable groups require more than temporary relief. They require listening, practical solidarity and sustained investment in people.',
        cta_primary_text: 'Support our mission',
        cta_primary_link: '/donate',
        cta_secondary_text: 'Explore our work',
        cta_secondary_link: '/our-work',
      },
      updated_at: new Date().toISOString(),
    },
    about: {
      slug: 'about',
      title: 'About Us',
      hero_eyebrow: 'Who we are',
      hero_title: 'Rooted in care. Built for change.',
      hero_subtitle: 'Manai Support and Empowerment Foundation exists to support people as they shape healthier, more hopeful communities.',
      hero_image: 'https://manaiempowermentfoundation.org/img/img(3).jpg',
      content: {
        mission_eyebrow: 'Our mission',
        mission_title: 'We help people move from surviving to thriving.',
        mission_text: 'Manai Foundation is a community-focused organisation committed to support, empowerment and positive social change. We listen first, respond with purpose and keep people at the centre of every initiative.',
        beliefs_title: 'What we believe',
        beliefs_subtitle: 'Change grows when people are seen, heard and supported.',
        beliefs: [
          'Communities hold deep knowledge about the futures they want.',
          'Empowerment is strongest when it is shared.',
          'Small, consistent action can create meaningful change.',
        ],
        objectives: [
          {
            number: 1,
            title: 'Youth & Women Empowerment',
            text: 'To build self-reliant youths, women (orphans and widows) through empowerment, skills development and training opportunities.',
          },
          {
            number: 2,
            title: 'General Humanitarian Aid',
            text: 'To provide general humanitarian aid.',
          },
          {
            number: 3,
            title: 'Peace & Social Unity',
            text: 'To advocate for peace and unity amongst the people of the society.',
          },
          {
            number: 4,
            title: 'Poverty Alleviation & Social Welfare',
            text: 'Poverty alleviation, supporting human welfare and encouraging social responsibility.',
          },
          {
            number: 5,
            title: 'Girl Child Education',
            text: 'To reach out, support and encourage the girl child education through tertiary institution.',
          },
          {
            number: 6,
            title: 'Collaborative Partnerships',
            text: 'To partner and work with Individuals, Group, and public or private organizations committed to our cause and goals with similar aspirations.',
          },
        ],
        team: [
          {
            id: '1',
            name: 'Executive Leadership',
            role: 'Founder & Board of Trustees',
            bio: 'Guiding the foundation’s vision, governance, and strategic dedication to sustainable community empowerment and social inclusion.',
            image: 'https://manaiempowermentfoundation.org/img/img(1).jpg',
          },
          {
            id: '2',
            name: 'Program Manager',
            role: 'Head of Programs & Partnerships',
            bio: 'Oversees community initiatives, vocational training design, and development collaborations including International Labour Organization (ILO) workshops.',
            image: 'https://manaiempowermentfoundation.org/img/img(3).jpg',
          },
          {
            id: '3',
            name: 'Project Manager',
            role: 'Field Operations & Community Outreach',
            bio: 'Leads on-ground community listening visits, beneficiary enrollment, household support, and grassroots engagement.',
            image: 'https://manaiempowermentfoundation.org/img/img(2).jpg',
          },
          {
            id: '4',
            name: 'Finance & Admin Manager',
            role: 'Financial Governance & Administration',
            bio: 'Ensures strict financial accountability, donor transparency, regulatory compliance, and institutional integrity.',
            image: 'https://manaiempowermentfoundation.org/img/contact.jpg',
          },
        ],
      },
      updated_at: new Date().toISOString(),
    },
    'our-work': {
      slug: 'our-work',
      title: 'Our Work & Programs',
      hero_eyebrow: 'What we do',
      hero_title: 'Work that listens. Action that lasts.',
      hero_subtitle: 'Every initiative begins with the community — understanding their priorities, respecting their knowledge and building solutions that endure.',
      hero_image: 'https://manaiempowermentfoundation.org/img/img(2).jpg',
      content: {
        intro_title: 'Structured for impact. Driven by community.',
        intro_text: 'Our field activities span education assistance, household livelihoods, health screenings, and institutional capacity building.',
      },
      updated_at: new Date().toISOString(),
    },
    impact: {
      slug: 'impact',
      title: 'Our Impact',
      hero_eyebrow: 'Our impact',
      hero_title: 'Measured honestly. Reported openly.',
      hero_subtitle: 'We approach impact measurement responsibly: figures are published only when they have been verified by the organisation.',
      hero_image: 'https://manaiempowermentfoundation.org/img/img(1).jpg',
      content: {
        verified_title: 'What we can show today.',
        verified_subtitle: 'Rather than display unverified numbers, we present the foundation’s documented activity — each record drawn from Manai’s published field reports.',
        stats: [
          { value: '2', label: 'Communities where we work directly' },
          { value: '4', label: 'Documented field activities published' },
          { value: '4', label: 'Staff trained via ILO workshop, Abuja' },
          { value: '1', label: 'International partner collaboration (ILO)' },
        ],
      },
      updated_at: new Date().toISOString(),
    },
    contact: {
      slug: 'contact',
      title: 'Contact Information',
      hero_eyebrow: 'Contact',
      hero_title: "Let's make something matter.",
      hero_subtitle: 'Whether you want to partner with us, support our work or learn more, we would love to hear from you.',
      hero_image: 'https://manaiempowermentfoundation.org/img/contact.jpg',
      content: {
        email: 'contact@manaifoundation.org',
        phone: '+234 913 301 9228',
        whatsapp: '+234 901 512 5743',
        whatsapp_link: 'https://wa.me/2349015125743?text=Hello%20Manai%20Foundation%2C',
        office_address: 'Abuja Office, Federal Capital Territory, Nigeria (Official address coming soon)',
      },
      updated_at: new Date().toISOString(),
    },
    donate: {
      slug: 'donate',
      title: 'Donate & Support',
      hero_eyebrow: 'Support our mission',
      hero_title: 'Every contribution creates possibility.',
      hero_subtitle: 'Your support enables community outreach, back-to-school essentials, and household empowerment across our focus areas.',
      hero_image: 'https://manaiempowermentfoundation.org/img/img(1).jpg',
      content: {
        bank_name: 'Stanbic IBTC Bank',
        account_name: 'Manai Support and Empowerment Foundation',
        account_number: 'Contact foundation for direct wire instructions',
      },
      updated_at: new Date().toISOString(),
    },
  } as Record<string, any>,
};

// ----------------------------------------------------
// AUTH MIDDLEWARE
// ----------------------------------------------------
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized. Admin token missing.' });
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Unauthorized. Invalid or expired token.' });
  }

  req.admin = payload;
  next();
}

// ----------------------------------------------------
// PUBLIC ENDPOINTS
// ----------------------------------------------------

// Health check / DB status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    neonConnected: isDbConnected(),
    timestamp: new Date().toISOString(),
  });
});

// Contact enquiry form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, enquiry_type, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (isDbConnected()) {
      const result = await sql`
        INSERT INTO contact_enquiries (name, email, phone, enquiry_type, subject, message)
        VALUES (${name}, ${email.toLowerCase()}, ${phone || null}, ${enquiry_type || 'general'}, ${subject}, ${message})
        RETURNING id, created_at;
      `;
      return res.status(201).json({ success: true, enquiry: result[0] });
    }

    // In-memory fallback
    const newEnquiry = {
      id: 'm_' + Date.now(),
      name,
      email: email.toLowerCase(),
      phone: phone || null,
      enquiry_type: enquiry_type || 'general',
      subject,
      message,
      status: 'new',
      admin_notes: '',
      created_at: new Date().toISOString(),
    };
    fallbackData.messages.unshift(newEnquiry);
    res.status(201).json({ success: true, enquiry: newEnquiry });
  } catch (err: any) {
    console.error('Error submitting contact enquiry:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Volunteer application form submission
app.post('/api/volunteers', async (req, res) => {
  try {
    const { full_name, email, phone, location, skills, interests, availability, motivation } = req.body;
    if (!full_name || !email || !location || !interests || !availability || !motivation) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (isDbConnected()) {
      const result = await sql`
        INSERT INTO volunteer_applications (full_name, email, phone, location, skills, interests, availability, motivation)
        VALUES (${full_name}, ${email.toLowerCase()}, ${phone || null}, ${location}, ${skills || null}, ${interests}, ${availability}, ${motivation})
        RETURNING id, created_at;
      `;
      return res.status(201).json({ success: true, application: result[0] });
    }

    const newVolunteer = {
      id: 'v_' + Date.now(),
      full_name,
      email: email.toLowerCase(),
      phone: phone || null,
      location,
      skills: skills || null,
      interests,
      availability,
      motivation,
      status: 'pending',
      admin_notes: '',
      created_at: new Date().toISOString(),
    };
    fallbackData.volunteers.unshift(newVolunteer);
    res.status(201).json({ success: true, application: newVolunteer });
  } catch (err: any) {
    console.error('Error submitting volunteer application:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Newsletter subscription
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email, consent } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    if (isDbConnected()) {
      await sql`
        INSERT INTO newsletter_subscribers (email, consent)
        VALUES (${email.toLowerCase()}, ${consent !== false})
        ON CONFLICT (email) DO NOTHING;
      `;
      return res.status(201).json({ success: true });
    }

    if (!fallbackData.subscribers.some((s) => s.email === email.toLowerCase())) {
      fallbackData.subscribers.unshift({
        id: 's_' + Date.now(),
        email: email.toLowerCase(),
        consent: consent !== false,
        created_at: new Date().toISOString(),
      });
    }
    res.status(201).json({ success: true });
  } catch (err: any) {
    console.error('Error subscribing to newsletter:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Donation pledge submission
app.post('/api/donations/pledge', async (req, res) => {
  try {
    const { donor_name, email, amount, currency, frequency, purpose } = req.body;
    if (!donor_name || !email || !amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid name, email, and amount are required' });
    }

    if (isDbConnected()) {
      const result = await sql`
        INSERT INTO donation_pledges (donor_name, email, amount, currency, frequency, purpose, status)
        VALUES (${donor_name}, ${email.toLowerCase()}, ${amount}, ${currency || 'NGN'}, ${frequency || 'one_time'}, ${purpose || 'Where the need is greatest'}, 'pledged')
        RETURNING id, created_at;
      `;
      return res.status(201).json({ success: true, pledge: result[0] });
    }

    const newPledge = {
      id: 'd_' + Date.now(),
      donor_name,
      email: email.toLowerCase(),
      amount: Number(amount),
      currency: currency || 'NGN',
      frequency: frequency || 'one_time',
      purpose: purpose || 'Where the need is greatest',
      status: 'pledged',
      payment_reference: null,
      admin_notes: '',
      created_at: new Date().toISOString(),
    };
    fallbackData.donations.unshift(newPledge);
    res.status(201).json({ success: true, pledge: newPledge });
  } catch (err: any) {
    console.error('Error submitting donation pledge:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// Public projects list
app.get('/api/projects', async (req, res) => {
  try {
    if (isDbConnected()) {
      const projects = await sql`
        SELECT * FROM projects
        WHERE status = 'published'
        ORDER BY featured DESC, created_at DESC;
      `;
      return res.json(projects);
    }
    res.json(fallbackData.projects.filter((p) => p.status === 'published'));
  } catch (err: any) {
    console.error('Error fetching public projects:', err);
    res.status(500).json({ error: err.message });
  }
});

// Public Pages CMS Endpoints
app.get('/api/pages', async (req, res) => {
  try {
    if (isDbConnected()) {
      const pages = await sql`SELECT * FROM site_pages ORDER BY slug ASC;`;
      if (pages.length > 0) return res.json(pages);
    }
    res.json(Object.values(fallbackData.pages));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/pages/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    if (isDbConnected()) {
      const pages = await sql`SELECT * FROM site_pages WHERE slug = ${slug} LIMIT 1;`;
      if (pages.length > 0) return res.json(pages[0]);
    }
    const page = fallbackData.pages[slug];
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN AUTHENTICATION
// ----------------------------------------------------
app.post('/api/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const cleanEmail = email.toLowerCase().trim();

    if (isDbConnected()) {
      const users = await sql`
        SELECT * FROM admin_users WHERE email = ${cleanEmail} LIMIT 1;
      `;

      if (users.length > 0) {
        const user = users[0];
        const match = await comparePassword(password, user.password_hash);
        if (match) {
          const token = generateToken({
            id: user.id,
            email: user.email,
            full_name: user.full_name,
            role: user.role,
          });
          return res.json({
            token,
            user: {
              id: user.id,
              email: user.email,
              full_name: user.full_name,
              role: user.role,
            },
          });
        }
      }
    }

    // Default admin fallback for initialization / testing
    // Allows admin@manaifoundation.org / admin123456
    if (cleanEmail === 'admin@manaifoundation.org' && password === 'admin123456') {
      const token = generateToken({
        id: 'admin-root',
        email: 'admin@manaifoundation.org',
        full_name: 'Manai Foundation Admin',
        role: 'superadmin',
      });
      return res.json({
        token,
        user: {
          id: 'admin-root',
          email: 'admin@manaifoundation.org',
          full_name: 'Manai Foundation Admin',
          role: 'superadmin',
        },
      });
    }

    return res.status(401).json({ error: 'Invalid email or password' });
  } catch (err: any) {
    console.error('Admin login error:', err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ user: req.admin });
});

// ----------------------------------------------------
// ADMIN DASHBOARD STATS
// ----------------------------------------------------
app.get('/api/admin/stats', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const [donationStats] = await sql`
        SELECT
          COALESCE(SUM(amount), 0) AS total_pledged,
          COALESCE(SUM(CASE WHEN status = 'completed' THEN amount ELSE 0 END), 0) AS total_completed,
          COUNT(*) AS count_pledges,
          COUNT(CASE WHEN status = 'completed' THEN 1 END) AS count_completed
        FROM donation_pledges;
      `;

      const [enquiryStats] = await sql`
        SELECT
          COUNT(*) AS total_enquiries,
          COUNT(CASE WHEN status = 'new' THEN 1 END) AS new_enquiries,
          COUNT(CASE WHEN enquiry_type = 'safeguarding' THEN 1 END) AS safeguarding_enquiries
        FROM contact_enquiries;
      `;

      const [volunteerStats] = await sql`
        SELECT
          COUNT(*) AS total_volunteers,
          COUNT(CASE WHEN status = 'pending' THEN 1 END) AS pending_volunteers
        FROM volunteer_applications;
      `;

      const [projectStats] = await sql`
        SELECT
          COUNT(*) AS total_projects,
          COUNT(CASE WHEN status = 'published' THEN 1 END) AS published_projects
        FROM projects;
      `;

      return res.json({
        donations: donationStats,
        enquiries: enquiryStats,
        volunteers: volunteerStats,
        projects: projectStats,
      });
    }

    // Fallback stats
    const totalPledged = fallbackData.donations.reduce((sum, d) => sum + d.amount, 0);
    const totalCompleted = fallbackData.donations
      .filter((d) => d.status === 'completed')
      .reduce((sum, d) => sum + d.amount, 0);

    res.json({
      donations: {
        total_pledged: totalPledged,
        total_completed: totalCompleted,
        count_pledges: fallbackData.donations.length,
        count_completed: fallbackData.donations.filter((d) => d.status === 'completed').length,
      },
      enquiries: {
        total_enquiries: fallbackData.messages.length,
        new_enquiries: fallbackData.messages.filter((m) => m.status === 'new').length,
        safeguarding_enquiries: fallbackData.messages.filter((m) => m.enquiry_type === 'safeguarding').length,
      },
      volunteers: {
        total_volunteers: fallbackData.volunteers.length,
        pending_volunteers: fallbackData.volunteers.filter((v) => v.status === 'pending').length,
      },
      projects: {
        total_projects: fallbackData.projects.length,
        published_projects: fallbackData.projects.filter((p) => p.status === 'published').length,
      },
    });
  } catch (err: any) {
    console.error('Error fetching admin stats:', err);
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN PROJECTS CRUD
// ----------------------------------------------------
app.get('/api/admin/projects', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const projects = await sql`SELECT * FROM projects ORDER BY created_at DESC;`;
      return res.json(projects);
    }
    res.json(fallbackData.projects);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/projects', requireAdmin, async (req, res) => {
  try {
    const { title, slug, category, summary, body, target_amount, raised_amount, featured, status, image_url } = req.body;
    if (!title || !category || !summary || !body) {
      return res.status(400).json({ error: 'Title, category, summary, and body are required' });
    }

    const generatedSlug = (slug || title)
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (isDbConnected()) {
      const [newProject] = await sql`
        INSERT INTO projects (title, slug, category, summary, body, target_amount, raised_amount, featured, status, image_url)
        VALUES (${title}, ${generatedSlug}, ${category}, ${summary}, ${body}, ${target_amount || 0}, ${raised_amount || 0}, ${Boolean(featured)}, ${status || 'published'}, ${image_url || null})
        RETURNING *;
      `;
      return res.status(201).json(newProject);
    }

    const project = {
      id: 'p_' + Date.now(),
      title,
      slug: generatedSlug,
      category,
      summary,
      body,
      target_amount: Number(target_amount) || 0,
      raised_amount: Number(raised_amount) || 0,
      featured: Boolean(featured),
      status: status || 'published',
      image_url: image_url || null,
      created_at: new Date().toISOString(),
    };
    fallbackData.projects.unshift(project);
    res.status(201).json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, summary, body, target_amount, raised_amount, featured, status, image_url } = req.body;

    if (isDbConnected()) {
      const [updated] = await sql`
        UPDATE projects
        SET
          title = COALESCE(${title}, title),
          category = COALESCE(${category}, category),
          summary = COALESCE(${summary}, summary),
          body = COALESCE(${body}, body),
          target_amount = COALESCE(${target_amount}, target_amount),
          raised_amount = COALESCE(${raised_amount}, raised_amount),
          featured = COALESCE(${featured}, featured),
          status = COALESCE(${status}, status),
          image_url = COALESCE(${image_url}, image_url),
          updated_at = NOW()
        WHERE id = ${id}
        RETURNING *;
      `;
      return res.json(updated);
    }

    const index = fallbackData.projects.findIndex((p) => p.id === id);
    if (index === -1) return res.status(404).json({ error: 'Project not found' });

    fallbackData.projects[index] = {
      ...fallbackData.projects[index],
      ...req.body,
    };
    res.json(fallbackData.projects[index]);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      await sql`DELETE FROM projects WHERE id = ${id};`;
      return res.json({ success: true });
    }
    fallbackData.projects = fallbackData.projects.filter((p) => p.id !== id);
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN MESSAGES & ENQUIRIES
// ----------------------------------------------------
app.get('/api/admin/messages', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const messages = await sql`SELECT * FROM contact_enquiries ORDER BY created_at DESC;`;
      return res.json(messages);
    }
    res.json(fallbackData.messages);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/messages/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;

    if (isDbConnected()) {
      const [updated] = await sql`
        UPDATE contact_enquiries
        SET
          status = COALESCE(${status}, status),
          admin_notes = COALESCE(${admin_notes}, admin_notes),
          updated_at = NOW()
        WHERE id = ${id}
        RETURNING *;
      `;
      return res.json(updated);
    }

    const msg = fallbackData.messages.find((m) => m.id === id);
    if (!msg) return res.status(404).json({ error: 'Message not found' });
    if (status !== undefined) msg.status = status;
    if (admin_notes !== undefined) msg.admin_notes = admin_notes;
    res.json(msg);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN VOLUNTEERS
// ----------------------------------------------------
app.get('/api/admin/volunteers', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const volunteers = await sql`SELECT * FROM volunteer_applications ORDER BY created_at DESC;`;
      return res.json(volunteers);
    }
    res.json(fallbackData.volunteers);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/volunteers/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;

    if (isDbConnected()) {
      const [updated] = await sql`
        UPDATE volunteer_applications
        SET
          status = COALESCE(${status}, status),
          admin_notes = COALESCE(${admin_notes}, admin_notes),
          updated_at = NOW()
        WHERE id = ${id}
        RETURNING *;
      `;
      return res.json(updated);
    }

    const v = fallbackData.volunteers.find((item) => item.id === id);
    if (!v) return res.status(404).json({ error: 'Volunteer not found' });
    if (status !== undefined) v.status = status;
    if (admin_notes !== undefined) v.admin_notes = admin_notes;
    res.json(v);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN DONATIONS
// ----------------------------------------------------
app.get('/api/admin/donations', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const donations = await sql`SELECT * FROM donation_pledges ORDER BY created_at DESC;`;
      return res.json(donations);
    }
    res.json(fallbackData.donations);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/donations/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, payment_reference, admin_notes } = req.body;

    if (isDbConnected()) {
      const [updated] = await sql`
        UPDATE donation_pledges
        SET
          status = COALESCE(${status}, status),
          payment_reference = COALESCE(${payment_reference}, payment_reference),
          admin_notes = COALESCE(${admin_notes}, admin_notes),
          updated_at = NOW()
        WHERE id = ${id}
        RETURNING *;
      `;
      return res.json(updated);
    }

    const d = fallbackData.donations.find((item) => item.id === id);
    if (!d) return res.status(404).json({ error: 'Donation record not found' });
    if (status !== undefined) d.status = status;
    if (payment_reference !== undefined) d.payment_reference = payment_reference;
    if (admin_notes !== undefined) d.admin_notes = admin_notes;
    res.json(d);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN NEWSLETTER SUBSCRIBERS
// ----------------------------------------------------
app.get('/api/admin/subscribers', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const subs = await sql`SELECT * FROM newsletter_subscribers ORDER BY created_at DESC;`;
      return res.json(subs);
    }
    res.json(fallbackData.subscribers);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------
// ADMIN PAGES CMS
// ----------------------------------------------------
app.get('/api/admin/pages', requireAdmin, async (req, res) => {
  try {
    if (isDbConnected()) {
      const pages = await sql`SELECT * FROM site_pages ORDER BY slug ASC;`;
      if (pages.length > 0) return res.json(pages);
    }
    res.json(Object.values(fallbackData.pages));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/pages/:slug', requireAdmin, async (req, res) => {
  try {
    const { slug } = req.params;
    if (isDbConnected()) {
      const pages = await sql`SELECT * FROM site_pages WHERE slug = ${slug} LIMIT 1;`;
      if (pages.length > 0) return res.json(pages[0]);
    }
    const page = fallbackData.pages[slug];
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/pages/:slug', requireAdmin, async (req, res) => {
  try {
    const { slug } = req.params;
    const { title, hero_eyebrow, hero_title, hero_subtitle, hero_image, content } = req.body;

    if (isDbConnected()) {
      const [updated] = await sql`
        INSERT INTO site_pages (slug, title, hero_eyebrow, hero_title, hero_subtitle, hero_image, content, updated_at)
        VALUES (${slug}, ${title}, ${hero_eyebrow || null}, ${hero_title}, ${hero_subtitle || null}, ${hero_image || null}, ${JSON.stringify(content || {})}::jsonb, NOW())
        ON CONFLICT (slug) DO UPDATE
        SET
          title = EXCLUDED.title,
          hero_eyebrow = EXCLUDED.hero_eyebrow,
          hero_title = EXCLUDED.hero_title,
          hero_subtitle = EXCLUDED.hero_subtitle,
          hero_image = EXCLUDED.hero_image,
          content = EXCLUDED.content,
          updated_at = NOW()
        RETURNING *;
      `;
      return res.json(updated);
    }

    // In-memory fallback
    if (!fallbackData.pages[slug]) {
      fallbackData.pages[slug] = { slug };
    }
    fallbackData.pages[slug] = {
      ...fallbackData.pages[slug],
      title: title ?? fallbackData.pages[slug].title,
      hero_eyebrow: hero_eyebrow ?? fallbackData.pages[slug].hero_eyebrow,
      hero_title: hero_title ?? fallbackData.pages[slug].hero_title,
      hero_subtitle: hero_subtitle ?? fallbackData.pages[slug].hero_subtitle,
      hero_image: hero_image ?? fallbackData.pages[slug].hero_image,
      content: content ? { ...fallbackData.pages[slug].content, ...content } : fallbackData.pages[slug].content,
      updated_at: new Date().toISOString(),
    };
    res.json(fallbackData.pages[slug]);
  } catch (err: any) {
    console.error('Error updating page:', err);
    res.status(500).json({ error: err.message });
  }
});
