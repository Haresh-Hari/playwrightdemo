import { test } from "@playwright/test";

test("BigBasket - Print all categories & subcategories", async ({ page }) => {

  await page.goto("https://www.bigbasket.com/", { waitUntil: "domcontentloaded" });

  // Handle location popup if it appears
  const locationPopup = page.locator("button:has-text('Continue')");
  if (await locationPopup.isVisible({ timeout: 3000 }).catch(() => false)) {
    await locationPopup.click();
  }

  // Hover on "Shop by Category"
  const shopByCategory = page.locator("text=Shop by Category");
  await shopByCategory.hover();

  // Main categories (left column)
  const mainCategories = page.locator("ul[class*='category-list'] > li");

  const count = await mainCategories.count();
  console.log(`Total Main Categories: ${count}`);

  for (let i = 0; i < count; i++) {

    const category = mainCategories.nth(i);

    // Hover each main category
    await category.hover();

    const categoryName = await category.textContent();
    console.log(`\n📂 CATEGORY: ${categoryName?.trim()}`);

    // Subcategories (right panel)
    const subCategories = page.locator("div[class*='sub-category'] a");

    const subCount = await subCategories.count();

    for (let j = 0; j < subCount; j++) {
      const subText = await subCategories.nth(j).textContent();
      console.log(`   ➜ ${subText?.trim()}`);
    }
  }
});
