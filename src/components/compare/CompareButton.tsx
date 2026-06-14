import { MouseEvent } from "react";
import { GitCompare, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import {
  useCompare,
  MAX_COMPARE,
  type CompareCar,
} from "@/contexts/CompareContext";

interface CompareButtonProps {
  car: CompareCar;
  /**
   * "icon" renders a compact circular toggle (for use as an overlay on car
   * cards); "full" renders a labelled button (for the listing detail page).
   */
  variant?: "icon" | "full";
  className?: string;
}

/**
 * Toggles a car in/out of the comparison tray. Stops click propagation so it
 * can safely live inside a card that is itself a link.
 */
const CompareButton = ({
  car,
  variant = "icon",
  className,
}: CompareButtonProps) => {
  const { isInCompare, toggle, isFull } = useCompare();
  const { toast } = useToast();
  const active = isInCompare(car.id);

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!active && isFull) {
      toast({
        title: "Comparison list full",
        description: `You can compare up to ${MAX_COMPARE} cars at once. Remove one to add another.`,
        variant: "destructive",
      });
      return;
    }

    const nowIn = toggle(car);
    toast({
      title: nowIn ? "Added to compare" : "Removed from compare",
      description: nowIn
        ? `${car.title || `${car.make ?? ""} ${car.model ?? ""}`.trim() || "This car"} was added to your comparison.`
        : "Removed from your comparison list.",
    });
  };

  const label = active ? "Remove from compare" : "Add to compare";

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        aria-label={label}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors",
          active
            ? "border-[#007ac8] bg-[#007ac8] text-white hover:bg-[#0069b4]"
            : "border-gray-300 bg-white text-gray-700 hover:border-[#007ac8] hover:text-[#007ac8]",
          className
        )}
      >
        {active ? (
          <Check className="h-4 w-4" />
        ) : (
          <GitCompare className="h-4 w-4" />
        )}
        {active ? "In comparison" : "Compare"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full shadow-md ring-1 transition-colors",
        active
          ? "bg-[#007ac8] text-white ring-[#007ac8] hover:bg-[#0069b4]"
          : "bg-white/90 text-gray-700 ring-black/5 backdrop-blur hover:bg-white hover:text-[#007ac8]",
        className
      )}
    >
      {active ? (
        <Check className="h-4 w-4" />
      ) : (
        <GitCompare className="h-4 w-4" />
      )}
    </button>
  );
};

export default CompareButton;
