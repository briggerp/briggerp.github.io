import { useEffect, useState } from 'react';
import { profile } from '../content';
import { useActiveSection } from '../hooks/useActiveSection';

const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
const sectionIds = sections.map((section) => section.id);

export function Header({ isHome }: { isHome: boolean }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds, isHome);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="site-header">
      <a className="wordmark" href="/">
        {profile.name}
      </a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'open' : undefined} aria-label="Main">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            // The contact section is in the footer, so every page has it.
            href={isHome || id === 'contact' ? `#${id}` : `/#${id}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="band contact">
      <h2>Contact</h2>
      <p>I welcome enquiries about roles and projects in robotics and AI.</p>
      <a className="contact-linkedin" href={profile.linkedin}>
        Connect on LinkedIn
      </a>
    </footer>
  );
}
