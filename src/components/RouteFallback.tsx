/**
 * Lightweight fallback shown while a lazily-loaded route chunk is fetched.
 *
 * Announces loading state to assistive technology and respects
 * prefers-reduced-motion (the spinner animation is disabled globally in
 * index.css for users who request reduced motion).
 */
export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full items-center justify-center"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-muted border-t-primary" />
      <span className="sr-only">Loading page…</span>
    </div>
  );
}

export default RouteFallback;
