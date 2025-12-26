import { expect } from "@playwright/test";

export default class Baseclass {
  constructor(page) {
    this.page = page;
  }

  async handleAlert(expectedText) {
    this.page.once("dialog", async dialog => {
      expect(dialog.message()).toContain(expectedText);
      await dialog.accept();
    });
  }
}
