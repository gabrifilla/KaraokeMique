import { test, expect } from "@playwright/test";

test("inglês: telas, erros do servidor e troca de idioma", async ({
  browser,
}) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto("/?lang=en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(
      page.getByRole("link", { name: "Create a room" }).first(),
    ).toBeVisible();
    await expect(page.getByText("Nothing to install.")).toBeVisible();

    // Mensagem do servidor também em inglês.
    await page.goto("/join");
    await page.getByLabel("Room code").fill("ABCDEF12");
    await page.getByLabel("What does the crew call you?").fill("Ana");
    await page.getByRole("button", { name: "Join the room" }).click();
    await expect(page.getByRole("alert")).toContainText(
      "We couldn't find that room",
    );

    // O idioma fica salvo; o botão troca de volta para português.
    await page.goto("/");
    await expect(page.getByText("Nothing to install.")).toBeVisible();
    await page.getByRole("button", { name: "Mudar para português" }).click();
    await expect(page.getByText("Sem instalar nada.")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  } finally {
    await context.close();
  }
});
