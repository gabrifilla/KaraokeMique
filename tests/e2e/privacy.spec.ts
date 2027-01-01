import { test, expect } from "@playwright/test";

test("política de privacidade: link público, rodapé e aviso de entrada", async ({
  page,
}) => {
  // Endereço direto, como no formulário de cota do YouTube.
  await page.goto("/privacidade");
  await expect(
    page.getByRole("heading", { level: 1, name: "Política de privacidade" }),
  ).toBeVisible();
  const main = page.getByRole("main");
  await expect(main).toContainText("YouTube API Services");
  for (const href of [
    "https://policies.google.com/privacy",
    "https://www.youtube.com/t/terms",
    "mailto:gabrifillac@gmail.com",
  ])
    await expect(main.locator(`a[href="${href}"]`).first()).toBeVisible();

  await page.goto("/");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Política de privacidade" })
    .click();
  await expect(page).toHaveURL(/\/privacidade$/);

  for (const path of ["/rooms/new", "/join"]) {
    await page.goto(path);
    await expect(
      page
        .locator("form")
        .getByRole("link", { name: "Política de privacidade" }),
    ).toHaveAttribute("href", "/privacidade");
  }

  await page.goto("/privacidade?lang=en");
  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy policy" }),
  ).toBeVisible();
});
