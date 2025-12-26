import path from 'path'
import excel from 'exceljs';
import{test,expect} from "@playwright/test"
// test("test",async ({page}) => {
// const book = new excel.Workbook();
// await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
// const sheet = workbook.getWorksheet("sheet1");
// const amount = sheet.getRow(1).getCell(1).value;
// console.log(amount);
// })
test("multiple",async ({page}) => {
    let book=new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname,"../../testData/exceldata.xlsx"))
    const sheet = book.getWorksheet("sheet1");
    console.log("row count"+sheet.actualRowCount);
    console.log("row count"+sheet.actualColumnCount);

    for(let r=1;r<=sheet.actualRowCount;r++) {
for(let c=1;c<=sheet.actualColumnCount;c++){
let data = sheet.getRow(r).getCell(c).toString()
console.log(data); 
}
    }
})
test.only("multiple_skip_null_values", async ({ page }) => {
  const book = new excel.Workbook();
  await book.xlsx.readFile(
    path.join(__dirname, "../../testData/exceldata.xlsx")
  );

  const sheet = book.getWorksheet("sheet1");

  console.log("Row count:", sheet.actualRowCount);
  console.log("Column count:", sheet.actualColumnCount);

  sheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    row.eachCell({ includeEmpty: false }, (cell, colNumber) => {
      console.log(cell.value.toString());
    });
  });
});
