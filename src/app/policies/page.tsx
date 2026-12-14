import type { Metadata } from 'next';
import './policies.css';
import { Wordmark } from '@/components/ui';
import { ON_DEVICE, SERVICES } from '@/lib/policy';

export const metadata: Metadata = {
  title: 'Terms and policies',
  description: 'Terms of Service, refund, privacy and cookie policies for the IELTS Studio website and mobile app.',
};

export default function PoliciesPage() {
  return (
    <main className="policies">
      <Wordmark href="/" />
      <h1>Terms and policies</h1>
      <p>These terms and policies cover the <b>IELTS Studio</b> website (ielts.smartlabs.lk) and the <b>IELTS Studio mobile app</b>. Both are run by Smart Labs, Sri Lanka.</p>
      <p className="muted">Last updated: 14 December 2026</p>
      <nav className="policies-nav" aria-label="On this page">
        <a href="#terms">Terms of Service</a>
        <a href="#refunds">Refunds</a>
        <a href="#privacy">Privacy</a>
        <a href="#cookies">Cookies</a>
        <a href="#contact">Contact</a>
      </nav>

      <section id="terms" className="panel">
        <h2>Terms of Service</h2>
        <p>By using the IELTS Studio website or app, you agree to these terms.</p>
        <h3>Your account</h3>
        <ul>
          <li>One account works for IELTS Studio and smartlabs.lk.</li>
          <li>Your account is for you only. Do not share your sign-in details, and keep your password safe.</li>
          <li>If you are under 18, use IELTS Studio and pay for it only with a parent or guardian’s permission.</li>
        </ul>
        <h3>Scores and AI feedback</h3>
        <ul>
          <li>IELTS Studio is for practice. Its bands and scores are estimates, not official IELTS results.</li>
          <li>AI marks Writing and Speaking and gives explanations. AI can make mistakes, so do not rely on it alone for important decisions.</li>
          <li>We do not promise that you will get a certain band in the real test.</li>
        </ul>
        <h3>Plans and mock test credits</h3>
        <ul>
          <li>Plus and Unlimited are monthly packages. Each payment gives 30 days of access. There are no automatic charges.</li>
          <li>If you do not pay for another month, your account goes back to the Free plan.</li>
          <li>One mock test credit gives one full mock test. Unused credits expire only if you do not sign in for more than 12 months in a row.</li>
          <li>Plans and credits are sold on the website, not in the mobile app. The price is shown before you pay.</li>
          <li>Daily limits may apply to AI marking.</li>
        </ul>
        <h3>Fair use</h3>
        <ul>
          <li>Tests, recordings and other materials are for your own study. Do not copy, sell or share them.</li>
          <li>Do not try to break, overload or misuse the website or app.</li>
          <li>We may suspend or close accounts that break these terms, without a refund.</li>
        </ul>
        <h3>Changes and availability</h3>
        <ul>
          <li>We may change, add or remove tests and features. We may also update these terms, and the date at the top will change.</li>
          <li>We are not responsible for problems caused by your device, your internet connection or other things we do not control.</li>
        </ul>
      </section>

      <section id="refunds" className="panel">
        <h2>Refund Policy</h2>
        <ul>
          <li>Payments for plans and mock test credits are non-refundable.</li>
          <li>They cannot be moved to another person, plan or course.</li>
          <li>Please check the plan or number of credits before you pay.</li>
          <li>If you paid but your plan or credits did not arrive, contact us and we will check it.</li>
          <li>Nothing here takes away rights that the law gives you.</li>
        </ul>
      </section>

      <section id="privacy" className="panel">
        <h2>Privacy Policy</h2>
        <h3>What we collect</h3>
        <ul>
          <li><b>Account details:</b> your name, email address, user ID, test type, target band and test date if you add one.</li>
          <li><b>Your practice:</b> test answers, essays, scores, feedback, badges and progress.</li>
          <li><b>Speaking recordings:</b> they are sent for AI marking and are not stored in your account. We keep the written transcript and feedback.</li>
          <li><b>Payments:</b> what you bought, when, and the payment reference. PayHere handles your card; we never see or store the full card number.</li>
        </ul>
        <h3>Why we use it</h3>
        <p>To run your account, mark your work, show your progress, give you what you paid for and answer your questions. We do not sell your data or use it for advertising.</p>
        <h3>Services that process data for us</h3>
        <ul>{SERVICES.map(([name, use]) => <li key={name}><b>{name}:</b> {use}</li>)}</ul>
        <h3>Microphone and notifications in the app</h3>
        <ul>
          <li>The app uses the microphone only when you record a Speaking answer.</li>
          <li>Study reminders are set on your phone. You can turn them off at any time.</li>
        </ul>
        <h3>How long we keep it, and deleting your account</h3>
        <ul>
          <li>We keep your account and results while your account is active.</li>
          <li>You can delete your account in the app (Me, then Delete account) or on the <a href="https://www.smartlabs.lk/delete-account">account deletion page</a>. This closes your account on smartlabs.lk too.</li>
          <li>We complete deletion requests within 30 days. Backup copies are removed within 90 days after that.</li>
          <li>We keep payment records for as long as accounting and tax law requires.</li>
        </ul>
        <h3>Your rights</h3>
        <p>You can ask to see, correct or delete the personal information we hold about you. We reply within 30 days.</p>
      </section>

      <section id="cookies" className="panel">
        <h2>Cookie Policy</h2>
        <p>We keep only what IELTS Studio needs to work. We do not use advertising or tracking cookies.</p>
        <ul>{ON_DEVICE.map(([what, why, kept]) => <li key={what}><b>{what}:</b> {why} <span className="muted">Kept: {kept.charAt(0).toLowerCase() + kept.slice(1)}.</span></li>)}</ul>
        <p>You can delete these in your browser settings. Deleting sign-in data signs you out.</p>
      </section>

      <section id="contact" className="panel">
        <h2>Contact us</h2>
        <p>Email <a href="mailto:info@smartlabs.lk">info@smartlabs.lk</a> or use the <a href="https://www.smartlabs.lk/contact">contact page</a>.</p>
      </section>
    </main>
  );
}
