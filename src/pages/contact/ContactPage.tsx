import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '@/components/layout/SiteChrome';
import ContactForm from '@/components/forms/ContactForm';
import { CONTACT, IMG } from '@/content/organization';
import { api, SitePage } from '@/services/api';
import Seo from '@/components/seo/Seo';

export default function ContactPage() {
  const [params] = useSearchParams();
  const [initialType, setInitialType] = useState<'general' | 'partnership' | 'safeguarding'>('general');
  const [page, setPage] = useState<SitePage | null>(null);

  useEffect(() => {
    if (params.get('safeguarding') !== null) setInitialType('safeguarding');
    else if (params.get('s') === 'partnership') setInitialType('partnership');
    api.getPage('contact').then(setPage).catch(() => {});
  }, [params]);

  const eyebrow = page?.hero_eyebrow || 'Contact';
  const title = page?.hero_title || "Let's make something matter.";
  const subtitle =
    page?.hero_subtitle ||
    'Whether you want to partner with us, support our work or learn more, we would love to hear from you.';
  const image = page?.hero_image || IMG('contact.jpg');

  const email = page?.content?.email || CONTACT.email;
  const phone = page?.content?.phone || CONTACT.phone;
  const whatsappDisplay = page?.content?.whatsapp || CONTACT.whatsappDisplay;
  const whatsappLink = page?.content?.whatsapp_link || CONTACT.whatsapp;
  const officeAddress =
    page?.content?.office_address || 'Address details coming soon';

  return (
    <>
      <Seo
        title="Contact Us & Safeguarding Reporting"
        description="Reach Manai Support and Empowerment Foundation via email, phone, or WhatsApp for partnerships, volunteering, or confidential safeguarding reports."
        keywords={[
          'contact Manai Foundation',
          'Manai Support and Empowerment Foundation phone email',
          'safeguarding Nigeria NGO',
          'NGO partnership Nigeria',
        ]}
        image={image}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Manai Support and Empowerment Foundation',
          mainEntity: {
            '@type': 'NGO',
            name: 'Manai Support and Empowerment Foundation',
            email,
            telephone: phone,
          },
        }}
      />
      <PageHero
        eyebrow={eyebrow}
        title={title}
        image={image}
      >
        {subtitle}
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Find us here" title="We're ready to listen." />
            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3">
                <span className="rounded-full bg-gold-pale p-2.5 text-gold-dark"><Mail size={18} /></span>
                <div>
                  <p className="text-sm font-bold text-primary-navy">Email</p>
                  <a href={`mailto:${email}`} className="text-sm text-ink-muted underline decoration-gold underline-offset-4">
                    {email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="rounded-full bg-gold-pale p-2.5 text-gold-dark"><Phone size={18} /></span>
                <div>
                  <p className="text-sm font-bold text-primary-navy">Phone</p>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-sm text-ink-muted underline decoration-gold underline-offset-4">
                    {phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="rounded-full bg-gold-pale p-2.5 text-gold-dark"><MessageCircle size={18} /></span>
                <div>
                  <p className="text-sm font-bold text-primary-navy">WhatsApp</p>
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-sm text-ink-muted underline decoration-gold underline-offset-4">
                    {whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="rounded-full bg-gold-pale p-2.5 text-gold-dark"><MapPin size={18} /></span>
                <div>
                  <p className="text-sm font-bold text-primary-navy">Office</p>
                  <p className="text-sm text-ink-muted">{officeAddress}</p>
                </div>
              </li>
            </ul>

            <Reveal delay={100}>
              <div className="mt-10 rounded-sm bg-primary-navy p-7 text-white">
                <ShieldCheck className="text-gold-soft" size={26} />
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  Safeguarding concerns
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-light">
                  To raise a concern about the safety or wellbeing of a child or vulnerable
                  person, choose "Safeguarding concern" in the form. Submissions are confidential,
                  stored with restricted access and handled separately from general enquiries.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-sm border border-slate-100 bg-white-cool p-8 shadow-md">
              <h2 className="font-display text-2xl font-bold">Send a message</h2>
              <p className="mt-1 text-sm text-ink-muted">Fields marked * are required.</p>
              <div className="mt-6" key={initialType}>
                <ContactForm initialType={initialType} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
