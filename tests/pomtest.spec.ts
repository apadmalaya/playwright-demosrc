import {test, expect} from "@playwright/test";

import {LoginPage} from '../pages/LoginPage';
import { HomePage } from "../pages/HomePage";
import { CartPage } from "../pages/Cartpage";

test('User can login, add a product to the cart' ,async ({page})=>{

    await page.goto("https://demoblaze.com/");

    //LoginPage
    const loginPage = new LoginPage(page);
    await loginPage.performLogin("Anu2026","12345");
    //HomePage
    const homePage = new HomePage(page);
    await homePage.addProductToCart("Samsung galaxy s6");
    await homePage.gotoCart();
    //cart Page

    const cartPage = new CartPage(page);
    await cartPage.checkProductInCart("Samsung galaxy s6");
    //adding one more line 
   

});
