// @ts-check
import { test, expect } from "@playwright/test";

test("Search on Wikipedia and check results page", async ({ page }) => {
  // Aller sur la page d'accueil de Wikipédia
  await page.goto("https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Accueil_principal");

  await page.fill("#searchInput", "Playwright");
  await page.press("#searchInput", "Enter");

  // Vérifier que la page contient "Résultats de la recherche"
  await expect(page.locator("#firstHeading")).toHaveText("Résultats de la recherche");
});
