import { expect, test } from "@playwright/test";

test.describe("PixelPlay Studio navigation and Polish pages", () => {
  test("displays the Polish start page and navigates across /o-nas and /kontakt", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("PixelPlay Studio");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Aby zacząć, edytuj plik page.tsx.",
      })
    ).toBeVisible();

    await page
      .getByRole("navigation", { name: "Główna nawigacja" })
      .getByRole("link", { name: "O nas" })
      .click();

    await expect(page).toHaveURL(/\/o-nas$/);
    await expect(page).toHaveTitle("O nas | PixelPlay Studio");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Tworzymy gry mobilne, do których chce się wracać.",
      })
    ).toBeVisible();
    await expect(page.getByText("2,5 mln+")).toBeVisible();

    await page.getByRole("link", { name: "Skontaktuj się" }).click();

    await expect(page).toHaveURL(/\/kontakt$/);
    await expect(page).toHaveTitle("Kontakt | PixelPlay Studio");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Skontaktuj się z naszym studiem.",
      })
    ).toBeVisible();
    await expect(page.getByText("support@pixelplaystudio.pl")).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);

    await page.getByRole("link", { name: "Strona główna" }).click();

    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Aby zacząć, edytuj plik page.tsx.",
      })
    ).toBeVisible();
  });
});
