import { describe, it, expect } from "vitest";
import { cn, formatCurrency, formatCarDescription } from "./utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("drops falsy values", () => {
    expect(cn("a", false, undefined, null, "b")).toBe("a b");
  });

  it("merges conflicting tailwind classes, keeping the last", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("supports conditional object syntax", () => {
    expect(cn("base", { active: true, hidden: false })).toBe("base active");
  });
});

describe("formatCurrency", () => {
  it("formats a whole number as AUD with no decimals", () => {
    // Non-breaking spaces / symbols vary by ICU, so assert on the pieces.
    const result = formatCurrency(25000);
    expect(result).toContain("25,000");
    expect(result).toContain("$");
    expect(result).not.toContain(".");
  });

  it("rounds fractional amounts to whole dollars", () => {
    expect(formatCurrency(999.99)).toContain("1,000");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toContain("0");
  });
});

describe("formatCarDescription", () => {
  it("returns an empty string when nothing is provided", () => {
    expect(formatCarDescription()).toBe("");
  });

  it("includes specifications when present", () => {
    const out = formatCarDescription({ Engine: "2.0L", Transmission: "Auto" });
    expect(out).toContain("specifications");
    expect(out).toContain("- Engine: 2.0L");
    expect(out).toContain("- Transmission: Auto");
  });

  it("includes feature highlights grouped by category", () => {
    const out = formatCarDescription(
      {},
      { Safety: ["ABS", "Airbags"], Comfort: ["Climate control"] }
    );
    expect(out).toContain("Key features include");
    expect(out).toContain("Safety:");
    expect(out).toContain("- ABS");
    expect(out).toContain("Comfort:");
  });

  it("caps features at three per category", () => {
    const out = formatCarDescription(
      {},
      { Safety: ["A", "B", "C", "D", "E"] }
    );
    expect(out).toContain("- A");
    expect(out).toContain("- C");
    expect(out).not.toContain("- D");
  });

  it("skips empty feature categories", () => {
    const out = formatCarDescription({}, { Safety: [] }, []);
    expect(out).not.toContain("Key features include");
  });

  it("appends a tags sentence, lower-cased", () => {
    const out = formatCarDescription({}, {}, ["Sporty", "Luxury"]);
    expect(out).toContain("sporty, luxury driving experience.");
  });
});
