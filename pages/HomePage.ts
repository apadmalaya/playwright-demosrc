import { Page,Locator } from "@playwright/test";

export class HomePage
{
    private readonly page: Page;
    //private readonly productList: Promise<Array<Locator>>;
    private readonly productList: Locator
    private readonly addTocartButton : Locator;
    private readonly cartLink: Locator;

    constructor(page: Page)
    {
        this.page = page;

        //css locator targeting all the products links 
        this.productList = this.page.locator('div#tbodyid div.card h4.card-title a');

        //'Add to cart' button 
        this.addTocartButton = this.page.locator('a:has-text("Add to cart")');

        //cart link in the top menu 
        this.cartLink = this.page.locator("#cartur");
    }

    //Method to add a specific product to the cart 
    async addProductToCart(productName :string)
    {
        const names = await this.productList.allTextContents();
        console.log(names)
        //await this.productList.first().click();
        //Loop through products if needed 
        const count = await this.productList.count();
        for(let i=0; i<count ;i++)
        {
            const name = await this.productList.nth(i).textContent();
             if(name?.trim() ==productName)
            {
                  await this.productList.nth(i).click();
                  break;
            }
        }
    //Handle alert/dialog after clicking 'Add to cart'
    this.page.once('dialog',async(dialog) => {
        if(dialog.message().includes('added')){
            await dialog.accept();
        }

    });
    await this.addTocartButton.click();
}
//Method to navigate to the cart 
async gotoCart(){
    await this.cartLink.click();
}
}