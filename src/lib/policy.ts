// Shared by the cookie notice and the /policies page.
export const POLICY = { privacy: '/policies#privacy', cookies: '/policies#cookies', terms: '/policies#terms', refunds: '/policies#refunds' };

/** Everything this site keeps on the device. Keep in step with the code when adding storage. */
export const ON_DEVICE: [string, string, string][] = [
  ['Sign-in (Firebase Authentication, by Google)', 'Keeps you signed in to your IELTS Studio / Smart Labs account.', 'Until you sign out'],
  ['Test progress (ielts-reading…, ielts-listening…)', 'Saves your answers, timer and part in a practice test so you can come back to it.', 'Until you clear it or retake the test'],
  ['Writing drafts (studio-writing…)', 'Saves the essay you are writing so it is not lost.', 'Until you submit it'],
  ['Theme (studio-theme)', 'Remembers light or dark theme.', 'Until you change it'],
  ['Study robot (studio-robot-off)', 'Remembers if you hid the robot helper.', 'Until you show it again'],
  ['This notice (studio-cookie-consent)', 'Remembers that you have seen this notice.', 'Until you clear your browser data'],
];

/** Services that receive data when you use a feature. None of them track you for advertising. */
export const SERVICES: [string, string][] = [
  ['Google Firebase', 'Your account, plan and results are stored in the same database as smartlabs.lk.'],
  ['Google Gemini (AI)', 'Your Writing, Speaking recordings and answers you ask about are sent to it for marking and feedback.'],
  ['Smart Labs (smartlabs.lk)', 'Mock tests and mock credits are run and marked there.'],
  ['PayHere', 'Handles payment on its own page. It may set its own cookies there.'],
  ['Google sign-in', 'If you choose “Continue with Google”, Google may set its own cookies.'],
  ['Google Fonts', 'Loads the fonts this site uses. Google receives your IP address.'],
  ['Vercel', 'Hosts this site and keeps short-term server logs (such as IP address).'],
];
