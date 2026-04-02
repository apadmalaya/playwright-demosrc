import {Page, Locator} from "@playwright/test";

export class CartPage
{
    private readonly page: Page;
    private productNamesInCart: Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.productNamesInCart = this.page.locator('tbody#tbodyid tr td:nth-child(2)');
    }
    async checkProductInCart(productName:string): Promise<boolean>
    {
        console.log("braa"+productName);
        // Wait until at least one product appears
        await this.productNamesInCart.first().waitFor({ state: 'visible', timeout: 5000 });
        const products = await this.productNamesInCart.allTextContents();
        console.log("cart page="+products)
        for (const product of products)
        {
            console.log(product);
             if(product?.trim() == productName)
            {
                console.log(productName +"is found");
                return true;
             
            }
        }
        console.log("Not found");
        return false;
       //need to handle more functions
     }

}