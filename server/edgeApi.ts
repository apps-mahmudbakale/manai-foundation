import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { generateJwt, verifyJwt, AdminJwtPayload } from './webJwt';
import { ACTIVITIES } from '../src/content/organization';

export interface ApiEnv {
  DATABASE_URL?: string;
  JWT_SECRET?: string;
  INITIAL_ADMIN_EMAIL?: string;
  INITIAL_ADMIN_PASSWORD?: string;
}

// In-memory fallback stores for local testing or when DATABASE_URL is not configured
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
      image_url: '/images/field/childrens-day-books.jpg',
      created_at: new Date().toISOString(),
    },
    {
      id: 'p2',
      title: 'Women Livelihood & Vocational Empowerment',
      slug: 'women-livelihood-empowerment',
      category: 'Livelihoods',
      summary: 'Equipping female household heads with vocational skills, climate-resilient practices, and micro-grants.',
      body: 'When you empower a woman, you empower an entire household. Our vocational cohorts provide hands-on tailoring, catering, and business management training.',
      target_amount: 5000000,
      raised_amount: 2400000,
      featured: true,
      status: 'published',
      image_url: '/images/field/stakeholder-group.jpg',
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
  team: [
    {
      id: '5',
      name: 'Khadijah Saidu Jagaba',
      role: 'Admin Officer',
      bio: 'Bayero University, Kano; M.Sc. in view, Kaduna State University. Lecturer, Fati Lami Institute for Legal and Administrative Studies, Minna, Niger State, Nigeria.',
      image: '/images/team/khadijah-saidu-jagaba.jpg',
      display_order: 1,
      active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Tabitha Joseph',
      role: 'Head of Account / Finance',
      bio: 'Bsc.Ed Business Education, M.Tech Entrepreneurship. Lecturer, Niger State College of Education, Minna, Nigeria.',
      image: '/images/team/tabitha-joseph.jpg',
      display_order: 2,
      active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '6',
      name: 'Ahmed Sarki',
      role: 'Public Relations Officer',
      bio: 'B.Sc. in view, International Relations and Diplomacy, Global Wealth University, Togo.',
      image: '/images/team/ahmed-sarki.jpg',
      display_order: 3,
      active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '7',
      name: 'Nathaniel Garba',
      role: 'Cinematographer',
      bio: 'Film & TV Productions, Media & Technology Institute Ghana (MTIG).',
      image: '/images/team/nathaniel-garba.jpg',
      display_order: 4,
      active: true,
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
            id: '4',
            name: 'Tabitha Joseph',
            role: 'Head of Account / Finance',
            bio: 'Bsc.Ed Business Education, M.Tech Entrepreneurship. Lecturer, Niger State College of Education, Minna, Nigeria.',
            image: '/images/team/tabitha-joseph.jpg',
          },
          {
            id: '5',
            name: 'Khadijah Saidu Jagaba',
            role: 'Admin Officer',
            bio: 'Bayero University, Kano; M.Sc. in view, Kaduna State University. Lecturer, Fati Lami Institute for Legal and Administrative Studies, Minna, Niger State, Nigeria.',
            image: '/images/team/khadijah-saidu-jagaba.jpg',
          },
          {
            id: '6',
            name: 'Ahmed Sarki',
            role: 'Public Relations Officer',
            bio: 'B.Sc. in view, International Relations and Diplomacy, Global Wealth University, Togo.',
            image: '/images/team/ahmed-sarki.jpg',
          },
          {
            id: '7',
            name: 'Nathaniel Garba',
            role: 'Cinematographer',
            bio: 'Film & TV Productions, Media & Technology Institute Ghana (MTIG).',
            image: '/images/team/nathaniel-garba.jpg',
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
          { value: '8', label: 'Documented field activities published' },
          { value: '4', label: 'Staff trained with ILO on child labour elimination' },
          { value: '1', label: 'International partner collaboration (ILO — Child Labour Elimination)' },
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
  stories: ACTIVITIES.map((a, idx) => ({
    id: `story_${idx + 1}`,
    slug: a.slug,
    title: a.title,
    category: a.category,
    summary: a.summary,
    body: a.body,
    image: a.image,
    gallery: a.gallery,
    featured: Boolean(a.featured),
    published: true,
    display_order: idx + 1,
    created_at: new Date().toISOString(),
  })),
};

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data: any, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...CORS_HEADERS,
    },
  });
}

async function parseBody<T = Record<string, any>>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    return {} as T;
  }
}

async function requireAdmin(request: Request, env: ApiEnv): Promise<AdminJwtPayload | Response> {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return jsonResponse({ error: 'Unauthorized. Admin token missing.' }, 401);
  }
  const token = authHeader.split(' ')[1];
  const payload = await verifyJwt(token, env.JWT_SECRET);
  if (!payload) {
    return jsonResponse({ error: 'Unauthorized. Invalid or expired token.' }, 401);
  }
  return payload;
}

async function ensureTeamTable(sql: any) {
  await sql`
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
  `;
  const countRows = await sql`SELECT COUNT(*)::int AS count FROM team_members;`;
  if ((countRows[0]?.count || 0) === 0) {
    for (const m of fallbackData.team) {
      await sql`
        INSERT INTO team_members (name, role, bio, image, display_order, active)
        VALUES (${m.name}, ${m.role}, ${m.bio}, ${m.image}, ${m.display_order}, ${m.active});
      `;
    }
  }
}

function normalizeStoryRow(row: any) {
  return {
    ...row,
    body: Array.isArray(row.body)
      ? row.body
      : typeof row.body === 'string'
        ? JSON.parse(row.body)
        : [],
    gallery: Array.isArray(row.gallery)
      ? row.gallery
      : typeof row.gallery === 'string'
        ? JSON.parse(row.gallery)
        : [],
  };
}

async function ensureStoriesTable(sql: any) {
  await sql`
    CREATE TABLE IF NOT EXISTS stories (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      body JSONB NOT NULL DEFAULT '[]'::jsonb,
      image TEXT NOT NULL,
      gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      published BOOLEAN NOT NULL DEFAULT TRUE,
      display_order INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;
  const countRows = await sql`SELECT COUNT(*)::int AS count FROM stories;`;
  if ((countRows[0]?.count || 0) === 0) {
    for (const s of fallbackData.stories) {
      await sql`
        INSERT INTO stories (slug, title, category, summary, body, image, gallery, featured, published, display_order)
        VALUES (
          ${s.slug},
          ${s.title},
          ${s.category},
          ${s.summary},
          ${JSON.stringify(s.body)}::jsonb,
          ${s.image},
          ${JSON.stringify(s.gallery)}::jsonb,
          ${Boolean(s.featured)},
          ${s.published !== false},
          ${s.display_order || 0}
        )
        ON CONFLICT (slug) DO NOTHING;
      `;
    }
  }
}

export async function handleApiRequest(request: Request, env: ApiEnv = {}): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const method = request.method.toUpperCase();

  const databaseUrl = env.DATABASE_URL;
  const dbConnected = Boolean(databaseUrl);
  const sql = databaseUrl ? neon(databaseUrl) : null;

  try {
    // ----------------------------------------------------
    // PUBLIC ENDPOINTS
    // ----------------------------------------------------
    if (path === '/api/health' && method === 'GET') {
      return jsonResponse({
        status: 'ok',
        neonConnected: dbConnected,
        timestamp: new Date().toISOString(),
      });
    }

    if (path === '/api/contact' && method === 'POST') {
      const { name, email, phone, enquiry_type, subject, message } = await parseBody(request);
      if (!name || !email || !subject || !message) {
        return jsonResponse({ error: 'Missing required fields' }, 400);
      }

      if (sql) {
        const result = await sql`
          INSERT INTO contact_enquiries (name, email, phone, enquiry_type, subject, message)
          VALUES (${name}, ${email.toLowerCase()}, ${phone || null}, ${enquiry_type || 'general'}, ${subject}, ${message})
          RETURNING id, created_at;
        `;
        return jsonResponse({ success: true, enquiry: result[0] }, 201);
      }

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
      return jsonResponse({ success: true, enquiry: newEnquiry }, 201);
    }

    if (path === '/api/volunteers' && method === 'POST') {
      const { full_name, email, phone, location, skills, interests, availability, motivation } =
        await parseBody(request);
      if (!full_name || !email || !location || !interests || !availability || !motivation) {
        return jsonResponse({ error: 'Missing required fields' }, 400);
      }

      if (sql) {
        const result = await sql`
          INSERT INTO volunteer_applications (full_name, email, phone, location, skills, interests, availability, motivation)
          VALUES (${full_name}, ${email.toLowerCase()}, ${phone || null}, ${location}, ${skills || null}, ${interests}, ${availability}, ${motivation})
          RETURNING id, created_at;
        `;
        return jsonResponse({ success: true, application: result[0] }, 201);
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
      return jsonResponse({ success: true, application: newVolunteer }, 201);
    }

    if (path === '/api/newsletter' && method === 'POST') {
      const { email, consent } = await parseBody(request);
      if (!email) {
        return jsonResponse({ error: 'Email is required' }, 400);
      }

      if (sql) {
        await sql`
          INSERT INTO newsletter_subscribers (email, consent)
          VALUES (${email.toLowerCase()}, ${consent !== false})
          ON CONFLICT (email) DO NOTHING;
        `;
        return jsonResponse({ success: true }, 201);
      }

      if (!fallbackData.subscribers.some((s) => s.email === email.toLowerCase())) {
        fallbackData.subscribers.unshift({
          id: 's_' + Date.now(),
          email: email.toLowerCase(),
          consent: consent !== false,
          created_at: new Date().toISOString(),
        });
      }
      return jsonResponse({ success: true }, 201);
    }

    if (path === '/api/donations/pledge' && method === 'POST') {
      const { donor_name, email, amount, currency, frequency, purpose } = await parseBody(request);
      if (!donor_name || !email || !amount || amount <= 0) {
        return jsonResponse({ error: 'Valid name, email, and amount are required' }, 400);
      }

      if (sql) {
        const result = await sql`
          INSERT INTO donation_pledges (donor_name, email, amount, currency, frequency, purpose, status)
          VALUES (${donor_name}, ${email.toLowerCase()}, ${amount}, ${currency || 'NGN'}, ${frequency || 'one_time'}, ${purpose || 'Where the need is greatest'}, 'pledged')
          RETURNING id, created_at;
        `;
        return jsonResponse({ success: true, pledge: result[0] }, 201);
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
      return jsonResponse({ success: true, pledge: newPledge }, 201);
    }

    if (path === '/api/projects' && method === 'GET') {
      if (sql) {
        const projects = await sql`
          SELECT * FROM projects
          WHERE status = 'published'
          ORDER BY featured DESC, created_at DESC;
        `;
        return jsonResponse(projects);
      }
      return jsonResponse(fallbackData.projects.filter((p) => p.status === 'published'));
    }

    if (path === '/api/pages' && method === 'GET') {
      if (sql) {
        const pages = await sql`SELECT * FROM site_pages ORDER BY slug ASC;`;
        if (pages.length > 0) return jsonResponse(pages);
      }
      return jsonResponse(Object.values(fallbackData.pages));
    }

    if (path.startsWith('/api/pages/') && method === 'GET') {
      const slug = decodeURIComponent(path.slice('/api/pages/'.length));
      if (sql) {
        const pages = await sql`SELECT * FROM site_pages WHERE slug = ${slug} LIMIT 1;`;
        if (pages.length > 0) return jsonResponse(pages[0]);
      }
      const page = fallbackData.pages[slug];
      if (!page) return jsonResponse({ error: 'Page not found' }, 404);
      return jsonResponse(page);
    }

    if (path === '/api/team' && method === 'GET') {
      if (sql) {
        try {
          const members = await sql`
            SELECT * FROM team_members
            WHERE active = TRUE
            ORDER BY display_order ASC, created_at ASC;
          `;
          return jsonResponse(members);
        } catch (err: any) {
          if (err?.code === '42P01' || String(err?.message).includes('team_members')) {
            await ensureTeamTable(sql);
            const members = await sql`
              SELECT * FROM team_members
              WHERE active = TRUE
              ORDER BY display_order ASC, created_at ASC;
            `;
            return jsonResponse(members);
          }
          throw err;
        }
      }
      return jsonResponse(
        fallbackData.team
          .filter((m) => m.active)
          .sort((a, b) => a.display_order - b.display_order)
      );
    }

    if (path === '/api/stories' && method === 'GET') {
      if (sql) {
        try {
          const rows = await sql`
            SELECT * FROM stories
            WHERE published = TRUE
            ORDER BY display_order ASC, created_at DESC;
          `;
          return jsonResponse(rows.map(normalizeStoryRow));
        } catch (err: any) {
          if (err?.code === '42P01' || String(err?.message).includes('stories')) {
            await ensureStoriesTable(sql);
            const rows = await sql`
              SELECT * FROM stories
              WHERE published = TRUE
              ORDER BY display_order ASC, created_at DESC;
            `;
            return jsonResponse(rows.map(normalizeStoryRow));
          }
          throw err;
        }
      }
      return jsonResponse(
        fallbackData.stories
          .filter((s) => s.published !== false)
          .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
      );
    }

    if (path.startsWith('/api/stories/') && method === 'GET') {
      const slug = decodeURIComponent(path.slice('/api/stories/'.length));
      if (sql) {
        try {
          const rows = await sql`
            SELECT * FROM stories WHERE slug = ${slug} AND published = TRUE LIMIT 1;
          `;
          if (!rows[0]) return jsonResponse({ error: 'Story not found' }, 404);
          return jsonResponse(normalizeStoryRow(rows[0]));
        } catch (err: any) {
          if (err?.code === '42P01' || String(err?.message).includes('stories')) {
            await ensureStoriesTable(sql);
            const rows = await sql`
              SELECT * FROM stories WHERE slug = ${slug} AND published = TRUE LIMIT 1;
            `;
            if (!rows[0]) return jsonResponse({ error: 'Story not found' }, 404);
            return jsonResponse(normalizeStoryRow(rows[0]));
          }
          throw err;
        }
      }
      const found = fallbackData.stories.find((s) => s.slug === slug && s.published !== false);
      if (!found) return jsonResponse({ error: 'Story not found' }, 404);
      return jsonResponse(found);
    }

    // ----------------------------------------------------
    // ADMIN AUTHENTICATION
    // ----------------------------------------------------
    if (path === '/api/admin/login' && method === 'POST') {
      const { email, password } = await parseBody(request);
      if (!email || !password) {
        return jsonResponse({ error: 'Email and password are required' }, 400);
      }

      const cleanEmail = String(email).toLowerCase().trim();
      let dbUserFound = false;

      if (sql) {
        try {
          const users = await sql`
            SELECT * FROM admin_users WHERE email = ${cleanEmail} LIMIT 1;
          `;
          if (users.length > 0) {
            dbUserFound = true;
            const user = users[0];
            const match = await bcrypt.compare(password, user.password_hash);
            if (match) {
              const token = await generateJwt(
                {
                  id: user.id,
                  email: user.email,
                  full_name: user.full_name,
                  role: user.role,
                },
                env.JWT_SECRET
              );
              return jsonResponse({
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
        } catch (dbErr) {
          console.warn('Admin DB lookup skipped:', dbErr);
        }
      }

      // Default admin fallback for initialization / testing when no DB user record exists yet
      const defaultEmail = (env.INITIAL_ADMIN_EMAIL || 'admin@manaifoundation.org').toLowerCase().trim();
      const defaultPass = env.INITIAL_ADMIN_PASSWORD || 'admin123456';
      if (!dbUserFound && cleanEmail === defaultEmail && password === defaultPass) {
        const token = await generateJwt(
          {
            id: 'admin-root',
            email: defaultEmail,
            full_name: 'Manai Foundation Admin',
            role: 'superadmin',
          },
          env.JWT_SECRET
        );
        return jsonResponse({
          token,
          user: {
            id: 'admin-root',
            email: defaultEmail,
            full_name: 'Manai Foundation Admin',
            role: 'superadmin',
          },
        });
      }

      return jsonResponse({ error: 'Invalid email or password' }, 401);
    }

    // All routes below require admin auth
    if (path.startsWith('/api/admin/')) {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;

      if (path === '/api/admin/me' && method === 'GET') {
        return jsonResponse({ user: auth });
      }

      if (path === '/api/admin/stats' && method === 'GET') {
        if (sql) {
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
          let teamStats: Record<string, any> = { total_team: 0, active_team: 0 };
          try {
            const [ts] = await sql`
              SELECT
                COUNT(*) AS total_team,
                COUNT(CASE WHEN active = TRUE THEN 1 END) AS active_team
              FROM team_members;
            `;
            teamStats = ts;
          } catch {
            // Table may not exist yet before first team load
          }
          return jsonResponse({
            donations: donationStats,
            enquiries: enquiryStats,
            volunteers: volunteerStats,
            projects: projectStats,
            team: teamStats,
          });
        }

        const totalPledged = fallbackData.donations.reduce((sum, d) => sum + d.amount, 0);
        const totalCompleted = fallbackData.donations
          .filter((d) => d.status === 'completed')
          .reduce((sum, d) => sum + d.amount, 0);

        return jsonResponse({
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
          team: {
            total_team: fallbackData.team.length,
            active_team: fallbackData.team.filter((m) => m.active).length,
          },
        });
      }

      // ADMIN PROJECTS CRUD
      if (path === '/api/admin/projects' && method === 'GET') {
        if (sql) {
          const projects = await sql`SELECT * FROM projects ORDER BY created_at DESC;`;
          return jsonResponse(projects);
        }
        return jsonResponse(fallbackData.projects);
      }

      if (path === '/api/admin/projects' && method === 'POST') {
        const { title, slug, category, summary, body, target_amount, raised_amount, featured, status, image_url } =
          await parseBody(request);
        if (!title || !category || !summary || !body) {
          return jsonResponse({ error: 'Title, category, summary, and body are required' }, 400);
        }

        const generatedSlug = String(slug || title)
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');

        if (sql) {
          const [newProject] = await sql`
            INSERT INTO projects (title, slug, category, summary, body, target_amount, raised_amount, featured, status, image_url)
            VALUES (${title}, ${generatedSlug}, ${category}, ${summary}, ${body}, ${target_amount || 0}, ${raised_amount || 0}, ${Boolean(featured)}, ${status || 'published'}, ${image_url || null})
            RETURNING *;
          `;
          return jsonResponse(newProject, 201);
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
        return jsonResponse(project, 201);
      }

      if (path.startsWith('/api/admin/projects/')) {
        const id = decodeURIComponent(path.slice('/api/admin/projects/'.length));
        if (method === 'PUT') {
          const reqBody = await parseBody(request);
          const { title, category, summary, body, target_amount, raised_amount, featured, status, image_url } = reqBody;

          if (sql) {
            const [updated] = await sql`
              UPDATE projects
              SET
                title = COALESCE(${title ?? null}, title),
                category = COALESCE(${category ?? null}, category),
                summary = COALESCE(${summary ?? null}, summary),
                body = COALESCE(${body ?? null}, body),
                target_amount = COALESCE(${target_amount ?? null}, target_amount),
                raised_amount = COALESCE(${raised_amount ?? null}, raised_amount),
                featured = COALESCE(${featured ?? null}, featured),
                status = COALESCE(${status ?? null}, status),
                image_url = COALESCE(${image_url ?? null}, image_url),
                updated_at = NOW()
              WHERE id = ${id}
              RETURNING *;
            `;
            return jsonResponse(updated);
          }

          const index = fallbackData.projects.findIndex((p) => p.id === id);
          if (index === -1) return jsonResponse({ error: 'Project not found' }, 404);
          fallbackData.projects[index] = { ...fallbackData.projects[index], ...reqBody };
          return jsonResponse(fallbackData.projects[index]);
        }

        if (method === 'DELETE') {
          if (sql) {
            await sql`DELETE FROM projects WHERE id = ${id};`;
            return jsonResponse({ success: true });
          }
          fallbackData.projects = fallbackData.projects.filter((p) => p.id !== id);
          return jsonResponse({ success: true });
        }
      }

      // ADMIN MESSAGES
      if (path === '/api/admin/messages' && method === 'GET') {
        if (sql) {
          const messages = await sql`SELECT * FROM contact_enquiries ORDER BY created_at DESC;`;
          return jsonResponse(messages);
        }
        return jsonResponse(fallbackData.messages);
      }

      if (path.startsWith('/api/admin/messages/') && method === 'PATCH') {
        const id = decodeURIComponent(path.slice('/api/admin/messages/'.length));
        const { status, admin_notes } = await parseBody(request);

        if (sql) {
          const [updated] = await sql`
            UPDATE contact_enquiries
            SET
              status = COALESCE(${status ?? null}, status),
              admin_notes = COALESCE(${admin_notes ?? null}, admin_notes),
              updated_at = NOW()
            WHERE id = ${id}
            RETURNING *;
          `;
          return jsonResponse(updated);
        }

        const msg = fallbackData.messages.find((m) => m.id === id);
        if (!msg) return jsonResponse({ error: 'Message not found' }, 404);
        if (status !== undefined) msg.status = status;
        if (admin_notes !== undefined) msg.admin_notes = admin_notes;
        return jsonResponse(msg);
      }

      // ADMIN VOLUNTEERS
      if (path === '/api/admin/volunteers' && method === 'GET') {
        if (sql) {
          const volunteers = await sql`SELECT * FROM volunteer_applications ORDER BY created_at DESC;`;
          return jsonResponse(volunteers);
        }
        return jsonResponse(fallbackData.volunteers);
      }

      if (path.startsWith('/api/admin/volunteers/') && method === 'PATCH') {
        const id = decodeURIComponent(path.slice('/api/admin/volunteers/'.length));
        const { status, admin_notes } = await parseBody(request);

        if (sql) {
          const [updated] = await sql`
            UPDATE volunteer_applications
            SET
              status = COALESCE(${status ?? null}, status),
              admin_notes = COALESCE(${admin_notes ?? null}, admin_notes),
              updated_at = NOW()
            WHERE id = ${id}
            RETURNING *;
          `;
          return jsonResponse(updated);
        }

        const v = fallbackData.volunteers.find((item) => item.id === id);
        if (!v) return jsonResponse({ error: 'Volunteer not found' }, 404);
        if (status !== undefined) v.status = status;
        if (admin_notes !== undefined) v.admin_notes = admin_notes;
        return jsonResponse(v);
      }

      // ADMIN DONATIONS
      if (path === '/api/admin/donations' && method === 'GET') {
        if (sql) {
          const donations = await sql`SELECT * FROM donation_pledges ORDER BY created_at DESC;`;
          return jsonResponse(donations);
        }
        return jsonResponse(fallbackData.donations);
      }

      if (path.startsWith('/api/admin/donations/') && method === 'PATCH') {
        const id = decodeURIComponent(path.slice('/api/admin/donations/'.length));
        const { status, payment_reference, admin_notes } = await parseBody(request);

        if (sql) {
          const [updated] = await sql`
            UPDATE donation_pledges
            SET
              status = COALESCE(${status ?? null}, status),
              payment_reference = COALESCE(${payment_reference ?? null}, payment_reference),
              admin_notes = COALESCE(${admin_notes ?? null}, admin_notes),
              updated_at = NOW()
            WHERE id = ${id}
            RETURNING *;
          `;
          return jsonResponse(updated);
        }

        const d = fallbackData.donations.find((item) => item.id === id);
        if (!d) return jsonResponse({ error: 'Donation record not found' }, 404);
        if (status !== undefined) d.status = status;
        if (payment_reference !== undefined) d.payment_reference = payment_reference;
        if (admin_notes !== undefined) d.admin_notes = admin_notes;
        return jsonResponse(d);
      }

      // ADMIN SUBSCRIBERS
      if (path === '/api/admin/subscribers' && method === 'GET') {
        if (sql) {
          const subs = await sql`SELECT * FROM newsletter_subscribers ORDER BY created_at DESC;`;
          return jsonResponse(subs);
        }
        return jsonResponse(fallbackData.subscribers);
      }

      // ADMIN PAGES CMS
      if (path === '/api/admin/pages' && method === 'GET') {
        if (sql) {
          const pages = await sql`SELECT * FROM site_pages ORDER BY slug ASC;`;
          if (pages.length > 0) return jsonResponse(pages);
        }
        return jsonResponse(Object.values(fallbackData.pages));
      }

      if (path.startsWith('/api/admin/pages/')) {
        const slug = decodeURIComponent(path.slice('/api/admin/pages/'.length));
        if (method === 'GET') {
          if (sql) {
            const pages = await sql`SELECT * FROM site_pages WHERE slug = ${slug} LIMIT 1;`;
            if (pages.length > 0) return jsonResponse(pages[0]);
          }
          const page = fallbackData.pages[slug];
          if (!page) return jsonResponse({ error: 'Page not found' }, 404);
          return jsonResponse(page);
        }

        if (method === 'PUT') {
          const { title, hero_eyebrow, hero_title, hero_subtitle, hero_image, content } =
            await parseBody(request);

          if (sql) {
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
            return jsonResponse(updated);
          }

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
            content: content
              ? { ...fallbackData.pages[slug].content, ...content }
              : fallbackData.pages[slug].content,
            updated_at: new Date().toISOString(),
          };
          return jsonResponse(fallbackData.pages[slug]);
        }
      }

      // ADMIN TEAM MEMBERS CRUD
      if (path === '/api/admin/team' && method === 'GET') {
        if (sql) {
          try {
            const members = await sql`
              SELECT * FROM team_members ORDER BY display_order ASC, created_at ASC;
            `;
            return jsonResponse(members);
          } catch (err: any) {
            if (err?.code === '42P01' || String(err?.message).includes('team_members')) {
              await ensureTeamTable(sql);
              const members = await sql`
                SELECT * FROM team_members ORDER BY display_order ASC, created_at ASC;
              `;
              return jsonResponse(members);
            }
            throw err;
          }
        }
        return jsonResponse(
          [...fallbackData.team].sort((a, b) => a.display_order - b.display_order)
        );
      }

      if (path === '/api/admin/team' && method === 'POST') {
        const { name, role, bio, image, display_order, active } = await parseBody(request);
        if (!name || !role || !bio) {
          return jsonResponse({ error: 'Name, role, and bio are required' }, 400);
        }

        if (sql) {
          try {
            const [created] = await sql`
              INSERT INTO team_members (name, role, bio, image, display_order, active)
              VALUES (${name}, ${role}, ${bio}, ${image || null}, ${Number(display_order) || 0}, ${active !== false})
              RETURNING *;
            `;
            return jsonResponse(created, 201);
          } catch (err: any) {
            if (err?.code === '42P01' || String(err?.message).includes('team_members')) {
              await ensureTeamTable(sql);
              const [created] = await sql`
                INSERT INTO team_members (name, role, bio, image, display_order, active)
                VALUES (${name}, ${role}, ${bio}, ${image || null}, ${Number(display_order) || 0}, ${active !== false})
                RETURNING *;
              `;
              return jsonResponse(created, 201);
            }
            throw err;
          }
        }

        const member = {
          id: 't_' + crypto.randomUUID(),
          name,
          role,
          bio,
          image: image || null,
          display_order: Number(display_order) || fallbackData.team.length + 1,
          active: active !== false,
          created_at: new Date().toISOString(),
        };
        fallbackData.team.push(member);
        return jsonResponse(member, 201);
      }

      if (path.startsWith('/api/admin/team/')) {
        const id = decodeURIComponent(path.slice('/api/admin/team/'.length));
        if (method === 'PUT') {
          const reqBody = await parseBody(request);
          const { name, role, bio, image, display_order, active } = reqBody;

          if (sql) {
            const [updated] = await sql`
              UPDATE team_members
              SET
                name = COALESCE(${name ?? null}, name),
                role = COALESCE(${role ?? null}, role),
                bio = COALESCE(${bio ?? null}, bio),
                image = COALESCE(${image ?? null}, image),
                display_order = COALESCE(${display_order ?? null}, display_order),
                active = COALESCE(${active ?? null}, active),
                updated_at = NOW()
              WHERE id = ${id}
              RETURNING *;
            `;
            if (!updated) return jsonResponse({ error: 'Team member not found' }, 404);
            return jsonResponse(updated);
          }

          const index = fallbackData.team.findIndex((m) => m.id === id);
          if (index === -1) return jsonResponse({ error: 'Team member not found' }, 404);
          fallbackData.team[index] = { ...fallbackData.team[index], ...reqBody };
          return jsonResponse(fallbackData.team[index]);
        }

        if (method === 'DELETE') {
          if (sql) {
            await sql`DELETE FROM team_members WHERE id = ${id};`;
            return jsonResponse({ success: true });
          }
          fallbackData.team = fallbackData.team.filter((m) => m.id !== id);
          return jsonResponse({ success: true });
        }
      }

      // ADMIN STORIES & FIELD NEWS CRUD
      if (path === '/api/admin/stories' && method === 'GET') {
        if (sql) {
          try {
            const rows = await sql`
              SELECT * FROM stories ORDER BY display_order ASC, created_at DESC;
            `;
            return jsonResponse(rows.map(normalizeStoryRow));
          } catch (err: any) {
            if (err?.code === '42P01' || String(err?.message).includes('stories')) {
              await ensureStoriesTable(sql);
              const rows = await sql`
                SELECT * FROM stories ORDER BY display_order ASC, created_at DESC;
              `;
              return jsonResponse(rows.map(normalizeStoryRow));
            }
            throw err;
          }
        }
        return jsonResponse(
          [...fallbackData.stories].sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
        );
      }

      if (path === '/api/admin/stories' && method === 'POST') {
        const reqBody = await parseBody(request);
        const {
          title,
          slug,
          category,
          summary,
          body,
          image,
          gallery,
          featured,
          published,
          display_order,
        } = reqBody;

        if (!title || !category || !summary) {
          return jsonResponse({ error: 'Title, category, and summary are required' }, 400);
        }

        const safeSlug =
          (slug || title)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || `story-${Date.now()}`;
        const bodyArr = Array.isArray(body)
          ? body.filter((p: string) => Boolean(String(p).trim()))
          : String(body || '')
              .split(/\n\s*\n/)
              .map((p) => p.trim())
              .filter(Boolean);
        const coverImage = image || (Array.isArray(gallery) && gallery[0]) || '/images/field/childrens-day-books.jpg';
        const galleryArr = Array.isArray(gallery) && gallery.length > 0 ? gallery : [coverImage];

        if (sql) {
          try {
            const [created] = await sql`
              INSERT INTO stories (slug, title, category, summary, body, image, gallery, featured, published, display_order)
              VALUES (
                ${safeSlug},
                ${title},
                ${category},
                ${summary},
                ${JSON.stringify(bodyArr)}::jsonb,
                ${coverImage},
                ${JSON.stringify(galleryArr)}::jsonb,
                ${Boolean(featured)},
                ${published !== false},
                ${Number(display_order) || 1}
              )
              RETURNING *;
            `;
            return jsonResponse(normalizeStoryRow(created), 201);
          } catch (err: any) {
            if (err?.code === '42P01' || String(err?.message).includes('stories')) {
              await ensureStoriesTable(sql);
              const [created] = await sql`
                INSERT INTO stories (slug, title, category, summary, body, image, gallery, featured, published, display_order)
                VALUES (
                  ${safeSlug},
                  ${title},
                  ${category},
                  ${summary},
                  ${JSON.stringify(bodyArr)}::jsonb,
                  ${coverImage},
                  ${JSON.stringify(galleryArr)}::jsonb,
                  ${Boolean(featured)},
                  ${published !== false},
                  ${Number(display_order) || 1}
                )
                RETURNING *;
              `;
              return jsonResponse(normalizeStoryRow(created), 201);
            }
            throw err;
          }
        }

        const newStory = {
          id: 'story_' + crypto.randomUUID(),
          slug: safeSlug,
          title,
          category,
          summary,
          body: bodyArr,
          image: coverImage,
          gallery: galleryArr,
          featured: Boolean(featured),
          published: published !== false,
          display_order: Number(display_order) || 1,
          created_at: new Date().toISOString(),
        };
        fallbackData.stories.unshift(newStory);
        return jsonResponse(newStory, 201);
      }

      if (path.startsWith('/api/admin/stories/')) {
        const id = decodeURIComponent(path.slice('/api/admin/stories/'.length));
        if (method === 'PUT') {
          const reqBody = await parseBody(request);
          const {
            title,
            slug,
            category,
            summary,
            body,
            image,
            gallery,
            featured,
            published,
            display_order,
          } = reqBody;

          const bodyArr =
            body === undefined
              ? null
              : Array.isArray(body)
                ? body.filter((p: string) => Boolean(String(p).trim()))
                : String(body)
                    .split(/\n\s*\n/)
                    .map((p) => p.trim())
                    .filter(Boolean);
          const galleryArr =
            gallery === undefined
              ? null
              : Array.isArray(gallery)
                ? gallery.filter(Boolean)
                : [];

          if (sql) {
            const [updated] = await sql`
              UPDATE stories
              SET
                slug = COALESCE(${slug ?? null}, slug),
                title = COALESCE(${title ?? null}, title),
                category = COALESCE(${category ?? null}, category),
                summary = COALESCE(${summary ?? null}, summary),
                body = COALESCE(${bodyArr ? JSON.stringify(bodyArr) : null}::jsonb, body),
                image = COALESCE(${image ?? null}, image),
                gallery = COALESCE(${galleryArr ? JSON.stringify(galleryArr) : null}::jsonb, gallery),
                featured = COALESCE(${featured ?? null}, featured),
                published = COALESCE(${published ?? null}, published),
                display_order = COALESCE(${display_order ?? null}, display_order),
                updated_at = NOW()
              WHERE id = ${id}
              RETURNING *;
            `;
            if (!updated) return jsonResponse({ error: 'Story not found' }, 404);
            return jsonResponse(normalizeStoryRow(updated));
          }

          const index = fallbackData.stories.findIndex((s) => s.id === id || s.slug === id);
          if (index === -1) return jsonResponse({ error: 'Story not found' }, 404);
          fallbackData.stories[index] = {
            ...fallbackData.stories[index],
            ...reqBody,
            ...(bodyArr ? { body: bodyArr } : {}),
            ...(galleryArr ? { gallery: galleryArr } : {}),
          };
          return jsonResponse(fallbackData.stories[index]);
        }

        if (method === 'DELETE') {
          if (sql) {
            await sql`DELETE FROM stories WHERE id = ${id};`;
            return jsonResponse({ success: true });
          }
          fallbackData.stories = fallbackData.stories.filter((s) => s.id !== id && s.slug !== id);
          return jsonResponse({ success: true });
        }
      }
    }

    return jsonResponse({ error: `Not found: ${method} ${path}` }, 404);
  } catch (err: any) {
    console.error('API Error:', err);
    return jsonResponse({ error: err?.message || 'Internal server error' }, 500);
  }
}
