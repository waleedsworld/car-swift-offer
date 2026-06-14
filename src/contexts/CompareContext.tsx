import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

/**
 * A lightweight snapshot of a car listing that is enough to render a
 * side-by-side comparison without re-fetching from the backend. We store the
 * whole snapshot (rather than just an id) so the comparison page keeps working
 * even if a listing later goes offline, and so it survives a page reload.
 */
export interface CompareCar {
  id: string;
  title?: string | null;
  make?: string | null;
  model?: string | null;
  year?: number | null;
  price?: number | null;
  mileage?: number | null;
  color?: string | null;
  transmission?: string | null;
  fuel_type?: string | null;
  body_type?: string | null;
  location?: string | null;
  images?: unknown;
  features?: unknown;
}

export const MAX_COMPARE = 4;
const STORAGE_KEY = "cso.compare.v1";

interface CompareContextValue {
  cars: CompareCar[];
  count: number;
  isFull: boolean;
  isInCompare: (id: string) => boolean;
  /** Adds the car; returns false if it was rejected (list already full). */
  add: (car: CompareCar) => boolean;
  remove: (id: string) => void;
  /** Adds if absent, removes if present. Returns the resulting membership. */
  toggle: (car: CompareCar) => boolean;
  clear: () => void;
}

const CompareContext = createContext<CompareContextValue | undefined>(undefined);

function normalise(car: CompareCar): CompareCar {
  // Keep only the fields we compare on to avoid bloating localStorage with
  // large description strings or duplicated image blobs.
  return {
    id: car.id,
    title: car.title ?? null,
    make: car.make ?? null,
    model: car.model ?? null,
    year: car.year ?? null,
    price: car.price ?? null,
    mileage: car.mileage ?? null,
    color: car.color ?? null,
    transmission: car.transmission ?? null,
    fuel_type: car.fuel_type ?? null,
    body_type: car.body_type ?? null,
    location: car.location ?? null,
    images: car.images ?? null,
    features: car.features ?? null,
  };
}

function readInitial(): CompareCar[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((c) => c && typeof c.id === "string")
      .slice(0, MAX_COMPARE)
      .map(normalise);
  } catch {
    return [];
  }
}

export const CompareProvider = ({ children }: { children: ReactNode }) => {
  const [cars, setCars] = useState<CompareCar[]>(readInitial);

  // Persist to localStorage whenever the list changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
    } catch {
      /* storage might be unavailable (private mode); ignore. */
    }
  }, [cars]);

  // Keep multiple open tabs in sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setCars(readInitial());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isInCompare = useCallback(
    (id: string) => cars.some((c) => c.id === id),
    [cars]
  );

  const add = useCallback((car: CompareCar): boolean => {
    let accepted = false;
    setCars((prev) => {
      if (prev.some((c) => c.id === car.id)) {
        accepted = true; // already there — treat as success
        return prev;
      }
      if (prev.length >= MAX_COMPARE) {
        accepted = false;
        return prev;
      }
      accepted = true;
      return [...prev, normalise(car)];
    });
    return accepted;
  }, []);

  const remove = useCallback((id: string) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggle = useCallback((car: CompareCar): boolean => {
    let nowIn = false;
    setCars((prev) => {
      if (prev.some((c) => c.id === car.id)) {
        nowIn = false;
        return prev.filter((c) => c.id !== car.id);
      }
      if (prev.length >= MAX_COMPARE) {
        nowIn = true; // couldn't add, but it's not being removed either
        return prev;
      }
      nowIn = true;
      return [...prev, normalise(car)];
    });
    return nowIn;
  }, []);

  const clear = useCallback(() => setCars([]), []);

  const value: CompareContextValue = {
    cars,
    count: cars.length,
    isFull: cars.length >= MAX_COMPARE,
    isInCompare,
    add,
    remove,
    toggle,
    clear,
  };

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
};

export function useCompare(): CompareContextValue {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return ctx;
}
