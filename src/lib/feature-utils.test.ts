import { describe, it, expect } from "vitest";
import { processCarFeatures, STANDARD_CATEGORIES } from "./feature-utils";

describe("processCarFeatures", () => {
  it("returns an empty object for null / undefined input", () => {
    expect(processCarFeatures(null)).toEqual({});
    expect(processCarFeatures(undefined)).toEqual({});
  });

  it("always seeds every standard category", () => {
    const out = processCarFeatures({ Interior: ["Leather"] });
    STANDARD_CATEGORIES.forEach((cat) => {
      expect(out).toHaveProperty(cat);
      expect(Array.isArray(out[cat])).toBe(true);
    });
  });

  it("places a flat array under 'Factory fitted'", () => {
    const out = processCarFeatures(["Alloy wheels", "Sunroof"]);
    expect(out["Factory fitted"]).toEqual(["Alloy wheels", "Sunroof"]);
  });

  it("filters out empty strings from a flat array", () => {
    const out = processCarFeatures(["Alloy wheels", "", "  "]);
    expect(out["Factory fitted"]).toEqual(["Alloy wheels"]);
  });

  it("parses a JSON string payload", () => {
    const out = processCarFeatures(
      JSON.stringify({ Seating: ["Heated seats"] })
    );
    expect(out["Seating"]).toContain("Heated seats");
  });

  it("keeps a known category's items in that category", () => {
    const out = processCarFeatures({
      "Safety & Security": ["ABS", "Airbags"],
    });
    expect(out["Safety & Security"]).toEqual(["ABS", "Airbags"]);
  });

  it("routes unknown categories to 'Interior'", () => {
    const out = processCarFeatures({ Miscellaneous: ["Cup holders"] });
    expect(out["Interior"]).toContain("Cup holders");
  });

  it("strips a category prefix embedded in the item text", () => {
    const out = processCarFeatures({
      random: ["Safety & Security: Lane assist"],
    });
    expect(out["Safety & Security"]).toContain("Lane assist");
  });

  it("de-duplicates repeated items within a category", () => {
    const out = processCarFeatures({
      "Interior": ["Leather", "Leather", "Wood trim"],
    });
    expect(out["Interior"]).toEqual(["Leather", "Wood trim"]);
  });

  it("does not throw on malformed JSON string and returns categories", () => {
    const out = processCarFeatures("{not valid json");
    STANDARD_CATEGORIES.forEach((cat) => {
      expect(out).toHaveProperty(cat);
    });
  });
});
