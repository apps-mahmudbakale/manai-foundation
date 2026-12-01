import { sql, isDbConnected } from './db';
import { hashPassword } from './auth';

async function seed() {
  if (!isDbConnected()) {
    console.error('❌ Cannot seed database: DATABASE_URL is not set.');
    process.exit(1);
  }

  console.log('🌱 Seeding Neon Database...');

  // 1. Create or update default Superadmin
  const adminEmail = process.env.INITIAL_ADMIN_EMAIL || 'admin@manaifoundation.org';
  const adminPassword = process.env.INITIAL_ADMIN_PASSWORD || 'admin123456';
  const hashedPassword = await hashPassword(adminPassword);

  await sql`
    INSERT INTO admin_users (email, password_hash, full_name, role)
    VALUES (${adminEmail.toLowerCase()}, ${hashedPassword}, 'Manai Executive Admin', 'superadmin')
    ON CONFLICT (email)
    DO UPDATE SET password_hash = ${hashedPassword};
  `;
  console.log(`✅ Admin account seeded: ${adminEmail}`);

  // 2. Seed Initial Projects
  const initialProjects = [
    {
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
    },
    {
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
    },
    {
      title: 'Primary Health & Maternal Nutrition Outreach',
      slug: 'primary-health-maternal-nutrition',
      category: 'Healthcare',
      summary: 'Delivering basic health screenings, nutritional supplements, and maternal hygiene kits.',
      body: 'Preventable illnesses disproportionately affect underserved mothers and infants. We partner with local healthcare volunteers to bring free wellness checkups and essential nutrition packs.',
      target_amount: 4000000,
      raised_amount: 1200000,
      featured: false,
      status: 'published',
      image_url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  for (const p of initialProjects) {
    await sql`
      INSERT INTO projects (title, slug, category, summary, body, target_amount, raised_amount, featured, status, image_url)
      VALUES (${p.title}, ${p.slug}, ${p.category}, ${p.summary}, ${p.body}, ${p.target_amount}, ${p.raised_amount}, ${p.featured}, ${p.status}, ${p.image_url})
      ON CONFLICT (slug) DO UPDATE
      SET title = ${p.title}, summary = ${p.summary}, body = ${p.body}, target_amount = ${p.target_amount}, raised_amount = ${p.raised_amount}, image_url = ${p.image_url};
    `;
  }
  console.log(`✅ Projects seeded (${initialProjects.length} projects).`);

  // 3. Seed Initial Pages
  const initialPages = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
  ];

  for (const page of initialPages) {
    await sql`
      INSERT INTO site_pages (slug, title, hero_eyebrow, hero_title, hero_subtitle, hero_image, content, updated_at)
      VALUES (${page.slug}, ${page.title}, ${page.hero_eyebrow}, ${page.hero_title}, ${page.hero_subtitle}, ${page.hero_image}, ${JSON.stringify(page.content)}::jsonb, NOW())
      ON CONFLICT (slug) DO UPDATE
      SET title = EXCLUDED.title, hero_eyebrow = EXCLUDED.hero_eyebrow, hero_title = EXCLUDED.hero_title, hero_subtitle = EXCLUDED.hero_subtitle, hero_image = EXCLUDED.hero_image, content = EXCLUDED.content;
    `;
  }
  console.log(`✅ Site pages seeded (${initialPages.length} pages).`);

  // 4. Seed Initial Team Members if empty
  const existingTeam = await sql`SELECT COUNT(*)::int AS count FROM team_members;`;
  if ((existingTeam[0]?.count || 0) === 0) {
    const initialTeam = [
      {
        name: 'Tabitha Joseph',
        role: 'Head of Account / Finance',
        bio: 'Bsc.Ed Business Education, M.Tech Entrepreneurship. Lecturer, Niger State College of Education, Minna, Nigeria.',
        image: '/images/team/tabitha-joseph.jpg',
        display_order: 1,
      },
      {
        name: 'Khadijah Saidu Jagaba',
        role: 'Admin Officer',
        bio: 'Bayero University, Kano; M.Sc. in view, Kaduna State University. Lecturer, Fati Lami Institute for Legal and Administrative Studies, Minna, Niger State, Nigeria.',
        image: '/images/team/khadijah-saidu-jagaba.jpg',
        display_order: 2,
      },
      {
        name: 'Ahmed Sarki',
        role: 'Public Relations Officer',
        bio: 'B.Sc. in view, International Relations and Diplomacy, Global Wealth University, Togo.',
        image: '/images/team/ahmed-sarki.jpg',
        display_order: 3,
      },
      {
        name: 'Nathaniel Garba',
        role: 'Cinematographer',
        bio: 'Film & TV Productions, Media & Technology Institute Ghana (MTIG).',
        image: '/images/team/nathaniel-garba.jpg',
        display_order: 4,
      },
    ];

    for (const m of initialTeam) {
      await sql`
        INSERT INTO team_members (name, role, bio, image, display_order, active)
        VALUES (${m.name}, ${m.role}, ${m.bio}, ${m.image}, ${m.display_order}, true);
      `;
    }
    console.log(`✅ Team members seeded (${initialTeam.length} members).`);
  } else {
    console.log('ℹ️ Team members already present, skipping seed.');
  }

  console.log('🎉 Seeding completed successfully!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
