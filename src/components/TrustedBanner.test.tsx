import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TrustedBanner from "./TrustedBanner";

describe("TrustedBanner", () => {
  it("renders the marketing tagline", () => {
    render(<TrustedBanner />);
    expect(
      screen.getByText(/World's First AI based car marketplace/i)
    ).toBeInTheDocument();
  });
});
