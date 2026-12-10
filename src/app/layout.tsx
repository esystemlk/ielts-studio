import type { Metadata } from 'next';
import './globals.css';
import './motion.css';
import { Robot } from '@/components/robot';
import { SpotlightFx } from '@/components/motion';
import { THEME_SCRIPT } from '@/components/theme-toggle';
import { CookieNotice, SiteFooter } from '@/components/site-legal';

// The Android app opens /dashboard?app=android (or arrives with an android-app:// referrer).
// sessionStorage, not localStorage: the app shares Chrome's storage, and the browser must keep its purchase options.
const APP_SCRIPT = `try{var q=new URLSearchParams(location.search);if(q.get('app')==='android'||document.referrer.indexOf('android-app://')===0)sessionStorage.setItem('studio-app','android');if(sessionStorage.getItem('studio-app')==='android')document.documentElement.setAttribute('data-app','android')}catch(e){}`;

export const metadata: Metadata = {
  title: { default: 'IELTS Studio', template: '%s · IELTS Studio' },
  description: 'Free IELTS Listening and Reading practice with instant results. AI feedback, Speaking and Writing on Plus and Unlimited.',
  icons: { icon: '/studio/logo.png' },
  // Not indexed until launch.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: APP_SCRIPT }} />
        {/* Fonts load in the browser (no next/font): build-time Google Fonts downloads broke deploys. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" />
      </head>
      <body>{children}<SiteFooter /><Robot /><SpotlightFx /><CookieNotice /></body>
    </html>
  );
}
