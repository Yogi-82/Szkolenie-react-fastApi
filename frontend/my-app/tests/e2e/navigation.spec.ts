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

  test("navigates to /nasa, inspects rich NASA metadata, views full-res photos in modal, and paginates", async ({
    page,
  }) => {
    await page.goto("/");

    await page
      .getByRole("navigation", { name: "Główna nawigacja" })
      .getByRole("link", { name: "NASA" })
      .click();

    await expect(page).toHaveURL(/\/nasa$/);
    await expect(page).toHaveTitle("NASA | PixelPlay Studio");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Artykuły i zdjęcia z archiwum NASA.",
      })
    ).toBeVisible();

    const firstArticle = page.locator("article").first();
    await expect(firstArticle).toBeVisible({ timeout: 15000 });
    await expect(page.getByText(/Znalezionych publikacji:/)).toBeVisible();

    await firstArticle.getByRole("button", { name: "Czytaj artykuł" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Artykuł NASA")).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Manifest zasobu JSON" })
    ).toBeVisible();
    await dialog.getByRole("button", { name: "Zamknij" }).click();
    await expect(dialog).toBeHidden();

    await firstArticle.getByRole("button", { name: "Zobacz zdjęcie" }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Zdjęcie w pełnej jakości")).toBeVisible();
    const modalImg = dialog.locator("img");
    await expect(modalImg).toBeVisible();
    await expect(modalImg).toHaveClass(/object-contain/);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    const nextBtn = page.getByRole("button", { name: "Następna strona" });
    if (await nextBtn.isEnabled()) {
      await nextBtn.click();
      await expect(page.getByText("Strona 2")).toBeVisible({ timeout: 15000 });
    }
  });
});
