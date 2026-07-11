import { test, expect } from "@playwright/test";

test.describe("Home page", () => {
  test("loads with the correct document title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Car Swift Offer/i);
  });

  test("renders the trusted banner tagline once loaded", async ({ page }) => {
    await page.goto("/");
    // The landing page shows a preloader first; the banner becomes visible
    // after critical assets resolve. Give it room for the loader to clear.
    await expect(
      page.getByText(/World's First AI based car marketplace/i)
    ).toBeVisible({ timeout: 15_000 });
  });

  test("shows the primary navigation menu", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Buy", exact: true })
    ).toBeVisible({ timeout: 15_000 });
    await expect(
      page.getByRole("button", { name: "Sell", exact: true })
    ).toBeVisible();
  });
});

test.describe("Unknown routes", () => {
  test("renders the 404 page for an unknown path", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");
    await expect(page.getByText("404")).toBeVisible();
    await expect(page.getByText(/Page not found/i)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Return to Home/i })
    ).toBeVisible();
  });
});
