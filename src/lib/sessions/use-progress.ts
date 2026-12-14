'use client';
import { useCallback, useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import type { StepRecord } from './shared';

/** The student's saved steps. `done` is null while loading; `failed` is true when they could not be read. */
export function useSessionProgress() {
  const { user } = useUser();
  const [done, setDone] = useState<StepRecord[] | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    if (!user) return;
    setFailed(false);
    try {
      const r = await fetch('/api/sessions', { headers: { authorization: `Bearer ${await user.getIdToken()}` } });
      if (!r.ok) throw new Error();
      setDone((await r.json()).done);
    } catch { setFailed(true); }
  }, [user]);
  useEffect(() => { void load(); }, [load]);
  return { done, setDone, failed, retry: load };
}
