export default class HomePage {
  constructor(page) {
     this.createticket = page.getByRole("link",{name:"Create Ticket"})
    this.viewticket =page.getByRole("link",{name:"View Ticket"})
  }}