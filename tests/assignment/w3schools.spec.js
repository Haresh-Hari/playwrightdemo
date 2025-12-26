import { test,expect } from "@playwright/test";

test("W3Schools window handling", async ({ page }) => {

  await page.goto(
    "https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_win_open");
   console.log("Main page title:", await page.title());
    const frame = page.frameLocator("#iframeResult");
await expect(frame.getByRole("button", { name: "Try it" })).toHaveCSS(
    "background-color",
    "rgb(240, 240, 240)"
  );
  await expect(frame.getByRole("button", { name: "Try it" })).toHaveCSS(
    "color",
    "rgb(0, 0, 0)"
  );
await expect(frame.getByRole("button", { name: "Try it" })).toHaveCSS(
    "font-size",
    "13.3333px"
  );
   await expect(frame.getByRole("button", { name: "Try it" })).toHaveCSS(
    "border-radius",
    "0px"
  );
  const [popup] = await Promise.all([
    page.waitForEvent("popup"),
    frame.getByRole("button", { name: "Try it" }).click()
  ]);
//await popup.waitForLoadState("load");
  console.log("Popup title:", await popup.title());

  await popup.close();
  await page.pause();
});