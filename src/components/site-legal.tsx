'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Cookie, X } from 'lucide-react';
import { ON_DEVICE, POLICY, SERVICES } from '@/lib/policy';

const CONSENT_KEY = 'studio-cookie-consent';
const OPEN_EVENT = 'studio-cookie-details';

/** First-visit notice with the full list of what we store, and a way to reopen it from the footer. */
export function CookieNotice() {
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  const lists = useRef<HTMLDivElement>(null);

  // Every time the details open, all dropdowns start closed.
  useEffect(() => { if (!details) setAllOpen(false); }, [details]);

  function toggleAll() {
    const next = !allOpen;
    lists.current?.querySelectorAll('details').forEach(d => { d.open = next; });
    setAllOpen(next);
  }

  useEffect(() => {
    try { if (localStorage.getItem(CONSENT_KEY) !== '1') setOpen(true); } catch { setOpen(true); }
    const show = () => { setOpen(true); setDetails(true); };
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  function accept() {
    try { localStorage.setItem(CONSENT_KEY, '1'); } catch { /* private mode: notice shows again next visit */ }
    setOpen(false); setDetails(false);
  }

  if (!open) return null;
  return (
    <div className="cookie-notice" role="dialog" aria-labelledby="cookie-h" aria-live="polite">
      <div className="cookie-head">
        <Cookie size={20} aria-hidden="true" />
        <div>
          <p id="cookie-h"><b>Cookies and data on this site</b></p>
          <p>We only use what the site needs to work: keeping you signed in and saving your progress and settings on this device. No advertising or tracking cookies.</p>
        </div>
        {details && <button type="button" className="cookie-x" onClick={accept} aria-label="Close"><X size={18} /></button>}
      </div>
      {details && <div className="cookie-details" ref={lists}>
        <button type="button" className="cookie-all" onClick={toggleAll} aria-expanded={allOpen}>{allOpen ? 'Close all' : 'Open all'}</button>
        <h3>Stored on your device</h3>
        <div className="cookie-list">{ON_DEVICE.map(([w, y, h]) => (
          <details key={w}><summary>{w}</summary><p>{y}</p><p className="muted">Kept: {h}</p></details>
        ))}</div>
        <h3>Services we use</h3>
        <div className="cookie-list">{SERVICES.map(([n, d]) => (
          <details key={n}><summary>{n}</summary><p>{d}</p></details>
        ))}</div>
        <p className="muted">You can delete these in your browser settings at any time. Deleting sign-in data signs you out. Read the full <a href={POLICY.privacy} target="_blank" rel="noreferrer">Privacy Policy</a> and <a href={POLICY.cookies} target="_blank" rel="noreferrer">Cookie Policy</a>.</p>
      </div>}
      <div className="cookie-actions">
        <button type="button" className="btn secondary small" onClick={() => setDetails(d => !d)} aria-expanded={details}>{details ? 'Hide details' : 'See details'}</button>
        <a className="btn secondary small" href={POLICY.privacy} target="_blank" rel="noreferrer">Privacy Policy</a>
        <button type="button" className="btn accent small" onClick={accept}>OK, got it</button>
      </div>
    </div>
  );
}

/** Small site-wide footer with the policy links. */
export function SiteFooter() {
  // Sign-in pages have their own footer with the same links.
  if (['/login', '/signup', '/forgot-password'].includes(usePathname() ?? '')) return null;
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Smart Labs · IELTS Studio</span>
      <nav aria-label="Policies">
        <a href={POLICY.privacy} target="_blank" rel="noreferrer">Privacy</a>
        <a href={POLICY.cookies} target="_blank" rel="noreferrer">Cookies</a>
        <a href={POLICY.terms} target="_blank" rel="noreferrer">Terms</a>
        <a href={POLICY.refunds} target="_blank" rel="noreferrer">Refunds</a>
        <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Cookie settings</button>
      </nav>
    </footer>
  );
}
