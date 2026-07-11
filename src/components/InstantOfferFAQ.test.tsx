import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import InstantOfferFAQ from "./InstantOfferFAQ";

describe("InstantOfferFAQ", () => {
  it("renders the heading and all FAQ questions", () => {
    render(<InstantOfferFAQ />);
    expect(
      screen.getByText(/Frequently asked questions/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/How does Instant Offer work\?/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Why should I sell my car with Instant Offer\?/i)
    ).toBeInTheDocument();
  });
});
