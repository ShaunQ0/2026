import { test, expect } from "@playwright/test";

test("Remplir le formulaire BUT MMI et vérifier la soumission", async ({ page }) => {
  // Accéder au site local
  await page.goto("/"); // ou "http://localhost:3000"

  // Remplir les champs requis
  await page.fill("#nom", "QUADRAO");
  await page.fill("#prenom", "Shaun");
  await page.fill("#ue1", "14");
  await page.fill("#ue2", "15");
  await page.fill("#ue3", "13");
  await page.fill("#ue4", "16");
  await page.fill("#ue5", "14");

  // Sélectionner le parcours dans le <select>
  await page.selectOption("#choixParcours", "MMI2"); // valeur correspondant à l'option

  // Remplir le lien portfolio
  await page.fill("#portfolio", "https://monportfolio.example.com");

  // Soumettre le formulaire
  await page.click("#envoyer");

  // Vérifier qu'un message de confirmation apparaît
  const confirmation = page.locator("#confirmation");
  await expect(confirmation).toHaveText("Formulaire soumis avec succès !");
});
