import { test, expect } from "@playwright/test";

// Smoke-test that the key SPA routes render their own content directly
// (deep-link / hard navigation), not just via in-app clicks.
test.describe("Core routes render", () => {
  test("SnapAI page renders its hero copy", async ({ page }) => {
    await page.goto("/snap-ai");
    await expect(
      page.getByText(/From snap to sale/i)
    ).toBeVisible({ timeout: 15_000 });
  });

  test("Auth page renders and reaches a stable DOM", async ({ page }) => {
    const response = await page.goto("/auth");
    // SPA always serves 200 for the index shell.
    expect(response?.status()).toBeLessThan(400);
    await expect(page.locator("#root")).not.toBeEmpty({ timeout: 15_000 });
  });

  test("Value My Car page mounts without a crash", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/value-my-car");
    await expect(page.locator("#root")).not.toBeEmpty({ timeout: 15_000 });
    expect(errors).toEqual([]);
  });
});
