import ExcelJS from 'exceljs';
import { test, expect } from '@playwright/test';
import path from 'path';
test("login_using_excel_data", async ({ page }) => {
  let book = new ExcelJS.Workbook();
  await book.xlsx.readFile( path.join(__dirname, "../../testData/exceldata.xlsx") );
  let sheet = book.getWorksheet("Sheet2");
  for (let r = 1; r <= sheet.actualRowCount; r++) {
    let row = sheet.getRow(r);
    let url = row.getCell(1).toString();
    let username = row.getCell(2).toString();     
    let password = row.getCell(3).toString();
    await page.goto(url);
    await page.locator('#email').fill(username);
    await page.locator('#password').fill(password);
    await page.getByRole("button", { name: "Login" }).click()
  }
});
