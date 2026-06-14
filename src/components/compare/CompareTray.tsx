import { useNavigate, useLocation } from "react-router-dom";
import { GitCompare, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompare, type CompareCar } from "@/contexts/CompareContext";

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

/**
 * A global, floating comparison tray shown at the bottom of the screen while
 * the user has cars selected. Mirrors the pattern of the BackToTop button.
 */
const CompareTray = () => {
  const { cars, count, remove, clear } = useCompare();
  const navigate = useNavigate();
  const location = useLocation();

  // Nothing selected, or already on the compare page -> stay out of the way.
  if (count === 0 || location.pathname === "/compare") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex max-w-4xl items-center gap-3 rounded-xl border border-gray-200 bg-white/95 p-3 shadow-2xl backdrop-blur">
        <div className="hidden shrink-0 items-center gap-2 pl-1 pr-2 text-[#007ac8] sm:flex">
          <GitCompare className="h-5 w-5" />
          <span className="text-sm font-semibold">Compare</span>
        </div>

        <div className="flex flex-1 items-center gap-2 overflow-x-auto">
          {cars.map((car) => {
            const img = firstImage(car.images);
            return (
              <div
                key={car.id}
                className="group relative flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-100 ring-1 ring-black/5"
                title={carLabel(car)}
              >
                {img ? (
                  <img
                    src={img}
                    alt={carLabel(car)}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <span className="px-1 text-center text-[10px] leading-tight text-gray-500 line-clamp-2">
                    {carLabel(car)}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => remove(car.id)}
                  aria-label={`Remove ${carLabel(car)} from comparison`}
                  className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-black/80 group-hover:opacity-100 focus:opacity-100"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clear}
            className="text-gray-500 hover:text-gray-700"
          >
            Clear
          </Button>
          <Button
            size="sm"
            onClick={() => navigate("/compare")}
            disabled={count < 2}
            className="bg-[#007ac8] text-white hover:bg-[#0069b4]"
          >
            Compare {count}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CompareTray;
