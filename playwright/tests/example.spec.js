// @ts-check
import path from "path";
import { test, expect } from "@playwright/test";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test("Should visit one news on university's website", async ({ page }) => {
  // Aller sur la page d'accueil
  await page.goto("https://www.cyu.fr/");

  // Attendre que les actualités soient présentes dans le DOM
  await page.waitForSelector("a[href*='/universite/media-et-communication/actualites']");

  // Cibler et cliquer sur la première actualité
  const firstNews = page.locator("a[href*='/universite/media-et-communication/actualites']").first();
  await firstNews.click();

  // Vérifier que l’URL contient bien le chemin des actualités
  await expect(page).toHaveURL(/universite\/media-et-communication\/actualites/);
});
