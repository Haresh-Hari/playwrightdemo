export default class HomePage{
    constructor (page){
        this.leadslink=page.getByRole("link",{name:'Leads'})
        this.organizationslink=page.getByRole("link",{name:'Organizations'})
    }
}