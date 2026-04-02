import {Page,Locator} from "@playwright/test"
export class LoginPage
{
    //define the variables 
    private readonly page:Page;
    private readonly loginLink:Locator;
    private readonly usernameInput:Locator;
    private readonly passwordInput:Locator;
    private readonly loginButton:Locator;

    //Constructors 
    constructor(page:Page)
    {
        this.page = page;
        this.loginLink = this.page.locator('a#login2');
        this.usernameInput = this.page.locator('input#loginusername');
        this.passwordInput = this.page.locator('input#loginpassword');
        this.loginButton = this.page.locator('button.btn[onclick="logIn()"]');
    }
   //action methods
   async clickLoginLink()
   {
    await this.loginLink.click();
   }
   async enterUserName(username:string)
   {
   await this.usernameInput.clear();
   await this.usernameInput.fill(username)
   }
   async enterPassword(password:string)
   {
    await this.passwordInput.clear();
   await this.passwordInput.fill(password);
   }
   async clickonLoginButton()
   {
    await this.loginButton.click();
   }
   async performLogin(username:string,password:string)
   {
    await this.clickLoginLink();
    await this.enterUserName(username);
    await this.enterPassword(password);
    await this.clickonLoginButton();
   }
}