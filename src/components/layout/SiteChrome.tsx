import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, HeartHandshake, ChevronDown, Mail, Phone, MessageCircle } from 'lucide-react';
import { CONTACT, IMG } from '@/content/organization';
import NewsletterForm from '@/components/forms/NewsletterForm';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/our-work', label: 'Our Work' },
  { to: '/impact', label: 'Our Impact' },
  { to: '/stories', label: 'Stories & News' },
  { to: '/get-involved', label: 'Get Involved' },
  { to: '/contact', label: 'Contact' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Manai Support and Empowerment Foundation home">
      <img
        src={IMG('logo.jpg')}
        alt="Manai Support and Empowerment Foundation logo"
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-gold/70"
      />
      <span className={`leading-tight ${light ? 'text-white' : 'text-primary-navy'}`}>
        <span className="block font-display text-xs font-extrabold sm:text-sm md:text-base">
          Manai Support and Empowerment Foundation
        </span>
        <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest2 text-gold">
          Lifting people, Building Communities.
        </span>
      </span>
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-display text-3xl font-extrabold sm:text-4xl ${
          light ? 'text-white' : ''
        }`}
      >
        {title}
      </h2>
      {children && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-primary-light' : 'text-ink-muted'}`}>
          {children}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  image: string;
}) {
  return (
    <header className="relative isolate overflow-hidden bg-primary-navy">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/80 to-primary/40" />
      <div className="container-site relative py-20 sm:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-5xl">
          {title}
        </h1>
        {children && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-light">{children}</p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-gold via-gold-soft to-transparent" />
    </header>
  );
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ref || shown) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShown(true)),
      { threshold: 0.05 }
    );
    obs.observe(ref);
    return () => obs.disconnect();
  }, [ref, shown]);

  return (
    <div
      ref={setRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

function TopBar() {
  return (
    <div className="hidden bg-primary-navy text-white lg:block">
      <div className="container-site flex items-center justify-between py-2 text-xs">
        <p className="font-semibold text-primary-light">
          Community is our common ground — support that becomes strength.
        </p>
        <div className="flex items-center gap-5">
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 hover:text-gold-soft">
            <Mail size={13} /> {CONTACT.email}
          </a>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 hover:text-gold-soft">
            <Phone size={13} /> {CONTACT.phone}
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-gold-soft">
            <MessageCircle size={13} /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <TopBar />
      <header
        className={`border-b transition-shadow ${
          scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white'
        } border-slate-100`}
      >
        <div className="container-site flex items-center justify-between py-3">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'text-primary underline decoration-gold decoration-2 underline-offset-8' : 'text-ink hover:text-primary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/donate" className="btn-gold ml-3 !py-2.5">
              <HeartHandshake size={16} /> Donate
            </Link>
          </nav>
          <div className="flex items-center gap-2 lg:hidden">
            <Link to="/donate" className="btn-gold !px-4 !py-2 !text-xs">
              Donate
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="rounded-sm border border-slate-200 p-2 text-primary-navy"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="border-t border-slate-100 bg-white lg:hidden" aria-label="Mobile">
            <div className="container-site flex flex-col py-3">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-slate-50 py-3 text-sm font-semibold ${
                      isActive ? 'text-primary' : 'text-ink'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown size={14} className="-rotate-90 text-ink-muted" />
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary-navy text-primary-light">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Manai Support and Empowerment Foundation walks with people and communities as they
            build brighter, more self-sustaining futures.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold-soft">
              <MessageCircle size={16} />
            </a>
            <a href={`mailto:${CONTACT.email}`} aria-label="Email us" className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold-soft">
              <Mail size={16} />
            </a>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} aria-label="Call us" className="rounded-full border border-white/20 p-2 hover:border-gold hover:text-gold-soft">
              <Phone size={16} />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <h3 className="font-display text-sm font-extrabold uppercase tracking-widest2 text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-gold-soft">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-widest2 text-white">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>{CONTACT.email}</li>
            <li>{CONTACT.phone}</li>
            <li>WhatsApp: {CONTACT.whatsappDisplay}</li>
            <li className="text-primary-light/70">Office address: details coming soon</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-widest2 text-white">Stay informed</h3>
          <p className="mt-4 text-sm">Occasional updates from the field. No spam, ever.</p>
          <NewsletterForm variant="dark" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-primary-light/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Manai Support and Empowerment Foundation.</p>
          <p>
            A Nigerian nonprofit working with communities — and with partners such as the
            International Labour Organization — for lasting empowerment.
          </p>
        </div>
      </div>
    </footer>
  );
}
