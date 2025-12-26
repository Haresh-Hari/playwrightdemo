export default class CreateTicketPage{
  constructor(page) {
    this.page = page;
    this.subjectTF = page.locator('//input[@id="subject"]');
    this.tasktypeDropdown = page.locator('//select[@name="tasktype"]');
    this.priorityDropdown = page.locator('//select[@name="priority"]');
    this.descriptionTF=page.locator('//textarea[@name="description"]')
    this.sendButton = page.locator('//input[@name="send"]');
  
  }}