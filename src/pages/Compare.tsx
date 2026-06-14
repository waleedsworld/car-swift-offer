import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GitCompare, X, Plus, Check, Minus, Trophy } from "lucide-react";
import TrustedBanner from "@/components/TrustedBanner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  useCompare,
  MAX_COMPARE,
  type CompareCar,
} from "@/contexts/CompareContext";

function firstImage(images: unknown): string | null {
  if (!images) return null;
  if (Array.isArray(images)) {
    const first = images[0];
    return typeof first === "string" ? first : null;
  }
  if (typeof images === "string") return images;
  return null;
}

function carLabel(car: CompareCar): string {
  if (car.title) return car.title;
  const parts = [car.year, car.make, car.model].filter(Boolean);
  return parts.length ? parts.join(" ") : "Vehicle";
}

function formatPrice(price?: number | null): string {
  if (price == null) return "—";
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(price);
}

/** Flattens the features JSON (object of category -> string[]) into a flat set. */
function featureSet(features: unknown): Set<string> {
  const out = new Set<string>();
  if (!features || typeof features !== "object") return out;
  for (const value of Object.values(features as Record<string, unknown>)) {
    if (Array.isArray(value)) {
      for (const f of value) {
        if (typeof f === "string" && f.trim()) out.add(f.trim());
      }
    }
  }
  return out;
}

type SpecRow = {
  label: string;
  value: (c: CompareCar) => string;
  /** Index of the "best" car for this row, or null if not applicable. */
  best?: (cars: CompareCar[]) => number | null;
};

const bestByMin =
  (pick: (c: CompareCar) => number | null | undefined) =>
  (cars: CompareCar[]): number | null => {
    let bestIdx: number | null = null;
    let bestVal = Infinity;
    cars.forEach((c, i) => {
      const v = pick(c);
      if (typeof v === "number" && v < bestVal) {
        bestVal = v;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

const bestByMax =
  (pick: (c: CompareCar) => number | null | undefined) =>
  (cars: CompareCar[]): number | null => {
    let bestIdx: number | null = null;
    let bestVal = -Infinity;
    cars.forEach((c, i) => {
      const v = pick(c);
      if (typeof v === "number" && v > bestVal) {
        bestVal = v;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

// Only highlight a "best" when at least two cars actually have the value AND
// they are not all identical (otherwise the highlight is meaningless).
function distinctBest(
  cars: CompareCar[],
  pick: (c: CompareCar) => number | null | undefined,
  bestFn: (cars: CompareCar[]) => number | null
): number | null {
  const values = cars
    .map(pick)
    .filter((v): v is number => typeof v === "number");
  if (values.length < 2) return null;
  if (new Set(values).size === 1) return null;
  return bestFn(cars);
}

const specRows: SpecRow[] = [
  {
    label: "Price",
    value: (c) => formatPrice(c.price),
    best: (cars) => distinctBest(cars, (c) => c.price, bestByMin((c) => c.price)),
  },
  {
    label: "Year",
    value: (c) => (c.year != null ? String(c.year) : "—"),
    best: (cars) => distinctBest(cars, (c) => c.year, bestByMax((c) => c.year)),
  },
  {
    label: "Mileage",
    value: (c) =>
      c.mileage != null ? `${c.mileage.toLocaleString()} km` : "—",
    best: (cars) =>
      distinctBest(cars, (c) => c.mileage, bestByMin((c) => c.mileage)),
  },
  { label: "Body type", value: (c) => c.body_type || "—" },
  { label: "Fuel type", value: (c) => c.fuel_type || "—" },
  { label: "Transmission", value: (c) => c.transmission || "—" },
  { label: "Colour", value: (c) => c.color || "—" },
  { label: "Location", value: (c) => c.location || "—" },
];

const Compare = () => {
  const { cars, remove, clear } = useCompare();
  const navigate = useNavigate();

  // Union of every feature across the compared cars, alphabetically sorted.
  const { allFeatures, perCarFeatures } = useMemo(() => {
    const perCar = cars.map((c) => featureSet(c.features));
    const union = new Set<string>();
    perCar.forEach((s) => s.forEach((f) => union.add(f)));
    return {
      allFeatures: Array.from(union).sort((a, b) => a.localeCompare(b)),
      perCarFeatures: perCar,
    };
  }, [cars]);

  const gridCols = {
    gridTemplateColumns: `minmax(120px, 200px) repeat(${cars.length}, minmax(160px, 1fr))`,
  };

  if (cars.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <TrustedBanner />
        <Navbar />
        <main className="container mx-auto flex flex-grow flex-col items-center justify-center px-4 py-20 text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#E5F1FA] text-[#007ac8]">
            <GitCompare className="h-8 w-8" />
          </div>
          <h1 className="mb-2 text-2xl font-bold">Compare cars side by side</h1>
          <p className="mb-6 max-w-md text-gray-600">
            You haven't added any cars to compare yet. Browse the marketplace and
            tap the compare icon on any car to line them up here — price, specs
            and features, all in one view.
          </p>
          <Button
            onClick={() => navigate("/search")}
            className="bg-[#007ac8] text-white hover:bg-[#0069b4]"
          >
            Browse cars
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <TrustedBanner />
      <Navbar />

      <main className="container mx-auto flex-grow px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold">
              <GitCompare className="h-6 w-6 text-[#007ac8]" />
              Compare cars
            </h1>
            <p className="mt-1 text-gray-600">
              Comparing {cars.length} of up to {MAX_COMPARE} vehicles.
            </p>
          </div>
          <Button
            variant="outline"
            onClick={clear}
            className="border-gray-300"
          >
            Clear all
          </Button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="min-w-max">
            {/* Header row: car cards */}
            <div className="grid border-b border-gray-200" style={gridCols}>
              <div className="sticky left-0 z-10 bg-gray-50 p-4" />
              {cars.map((car) => {
                const img = firstImage(car.images);
                return (
                  <div key={car.id} className="border-l border-gray-200 p-4">
                    <div className="relative mb-3 aspect-video overflow-hidden rounded-md bg-gray-100">
                      {img ? (
                        <img
                          src={img}
                          alt={carLabel(car)}
                          className="h-full w-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "/placeholder.svg";
                          }}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">
                          No image
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => remove(car.id)}
                        aria-label={`Remove ${carLabel(car)}`}
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <Link
                      to={`/listing/${car.id}`}
                      className="line-clamp-2 font-semibold leading-snug text-gray-900 hover:text-[#007ac8]"
                    >
                      {carLabel(car)}
                    </Link>
                    <p className="mt-1 text-lg font-bold text-[#007ac8]">
                      {formatPrice(car.price)}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Spec rows */}
            {specRows.map((row, rowIdx) => {
              const bestIdx = row.best ? row.best(cars) : null;
              return (
                <div
                  key={row.label}
                  className={cn(
                    "grid border-b border-gray-100",
                    rowIdx % 2 === 1 && "bg-gray-50/50"
                  )}
                  style={gridCols}
                >
                  <div
                    className={cn(
                      "sticky left-0 z-10 p-4 text-sm font-medium text-gray-500",
                      rowIdx % 2 === 1 ? "bg-gray-50" : "bg-white"
                    )}
                  >
                    {row.label}
                  </div>
                  {cars.map((car, i) => (
                    <div
                      key={car.id}
                      className={cn(
                        "border-l border-gray-200 p-4 text-sm",
                        bestIdx === i
                          ? "font-semibold text-green-700"
                          : "text-gray-800"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {row.value(car)}
                        {bestIdx === i && (
                          <Trophy className="h-3.5 w-3.5 text-green-600" />
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}

            {/* Features section */}
            {allFeatures.length > 0 && (
              <>
                <div className="grid" style={gridCols}>
                  <div className="sticky left-0 z-10 bg-white p-4 pt-6 text-sm font-bold uppercase tracking-wide text-gray-700">
                    Features
                  </div>
                  {cars.map((car) => (
                    <div
                      key={car.id}
                      className="border-l border-gray-200 p-4 pt-6"
                    />
                  ))}
                </div>
                {allFeatures.map((feature, rowIdx) => (
                  <div
                    key={feature}
                    className={cn(
                      "grid border-b border-gray-100",
                      rowIdx % 2 === 1 && "bg-gray-50/50"
                    )}
                    style={gridCols}
                  >
                    <div
                      className={cn(
                        "sticky left-0 z-10 p-4 text-sm text-gray-600",
                        rowIdx % 2 === 1 ? "bg-gray-50" : "bg-white"
                      )}
                    >
                      {feature}
                    </div>
                    {perCarFeatures.map((set, i) => (
                      <div
                        key={cars[i].id}
                        className="flex items-center border-l border-gray-200 p-4"
                      >
                        {set.has(feature) ? (
                          <Check
                            className="h-4 w-4 text-green-600"
                            aria-label="Included"
                          />
                        ) : (
                          <Minus
                            className="h-4 w-4 text-gray-300"
                            aria-label="Not included"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </>
            )}

            {/* Footer actions */}
            <div className="grid" style={gridCols}>
              <div className="sticky left-0 z-10 bg-white p-4" />
              {cars.map((car) => (
                <div key={car.id} className="border-l border-gray-200 p-4">
                  <Link to={`/listing/${car.id}`}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-[#007ac8] text-[#007ac8] hover:bg-[#007ac8] hover:text-white"
                    >
                      View listing
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {cars.length < MAX_COMPARE && (
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
            <Plus className="h-4 w-4" />
            You can add {MAX_COMPARE - cars.length} more{" "}
            {MAX_COMPARE - cars.length === 1 ? "car" : "cars"} — head back to the{" "}
            <Link to="/search" className="text-[#007ac8] hover:underline">
              marketplace
            </Link>{" "}
            and tap the compare icon.
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Compare;
