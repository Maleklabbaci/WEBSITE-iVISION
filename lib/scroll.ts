export const getScrollBehavior = (): ScrollBehavior => {
  if (typeof window === 'undefined') return 'instant';
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
};
