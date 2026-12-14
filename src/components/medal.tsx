/** Bronze, Silver or Gold badge for a passed step; a grey outline until it is earned. */
const TONE = { bronze: ['#b0703c', '#8a5227'], silver: ['#a9b0b8', '#7c848d'], gold: ['#dba92c', '#a97c10'] } as const;
export const BADGE_NAMES = { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' } as const;

export function Medal({ badge, earned, size = 28 }: { badge: keyof typeof TONE; earned: boolean; size?: number }) {
  const [fill, edge] = earned ? TONE[badge] : ['var(--surface)', 'var(--rule-strong)'];
  const ribbon = earned ? 'var(--accent)' : edge;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" role="img" aria-label={`${BADGE_NAMES[badge]} badge${earned ? ', earned' : ', not earned yet'}`} style={{ flex: 'none' }}>
      <path d="M9 18 6 30l5-2 4 3 1-9 1 9 4-3 5 2-3-12" fill={earned ? ribbon : 'none'} stroke={ribbon} strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="16" cy="12" r="10.5" fill={fill} stroke={edge} strokeWidth="2" />
      {earned && <path d="m11.5 12.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
