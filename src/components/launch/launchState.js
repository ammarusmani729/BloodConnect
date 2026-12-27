// Controls presentation only. Server-side authentication must authorize protected data.
export const SPLASH_DURATION_MS = 3500;

export function getLaunchMode(pathname, storedDonor, initial = true) {
  if (pathname !== '/') return null;
  let donor;
  try { donor = JSON.parse(storedDonor); } catch { donor = null; }
  const hasSession = Boolean(donor && typeof donor === 'object' && donor.id);
  if (!hasSession) return 'welcome';
  return initial ? 'splash' : null;
}
