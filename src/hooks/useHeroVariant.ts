import { useEffect, useState } from "react";

/**
 * Hero A/B variant selector.
 *
 * Resolves which landing-hero variant to render. Precedence:
 *   1. `?variant=` query string  (?variant=b or ?variant=a)
 *   2. `localStorage["hero-variant"]` (sticky across visits once toggled)
 *   3. default -> "a"
 *
 * The query-string choice is persisted to localStorage so the variant
 * stays stable while the visitor navigates the SPA, which is what an
 * A/B experiment needs for a coherent per-session experience.
 */
export type HeroVariant = "a" | "b";

const STORAGE_KEY = "hero-variant";

function normalize(value: string | null | undefined): HeroVariant | null {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  return v === "a" || v === "b" ? (v as HeroVariant) : null;
}

export function resolveHeroVariant(): HeroVariant {
  if (typeof window === "undefined") return "a";

  const fromQuery = normalize(
    new URLSearchParams(window.location.search).get("variant")
  );
  if (fromQuery) {
    try {
      window.localStorage.setItem(STORAGE_KEY, fromQuery);
    } catch {
      /* storage may be unavailable (private mode) — ignore */
    }
    return fromQuery;
  }

  try {
    const stored = normalize(window.localStorage.getItem(STORAGE_KEY));
    if (stored) return stored;
  } catch {
    /* ignore */
  }

  return "a";
}

export function useHeroVariant(): HeroVariant {
  const [variant, setVariant] = useState<HeroVariant>(() =>
    resolveHeroVariant()
  );

  useEffect(() => {
    // Re-resolve on mount in case query params changed after hydration.
    setVariant(resolveHeroVariant());
  }, []);

  return variant;
}
