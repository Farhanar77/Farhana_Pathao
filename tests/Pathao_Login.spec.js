import { test,expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/login';
import { HomePage } from '../pageobjects/Restaurant';
import { Location } from '../pageobjects/location';

test.describe("Pathao", () =>{

    let login,home,locatn;
    test.beforeEach(async ({page}) => {
        login = new LoginPage(page);
        home = new HomePage(page);
        locatn = new Location(page);
    
    });
  
  
    test("login flow", async ({page})=>{
        await login.goto();
        await login.loginBtnClick();
        await page.waitForTimeout(2000);
        await login.phoneNumberInput();
        await login.phoneNumberSubmit();
        await page.waitForTimeout(2000);
        await login.otpInput();
        await login.otpSubmit();
    });


    test("Lcoation Change", async ({page})=>{
        await login.goto();
        await login.loginBtnClick();
        await page.waitForTimeout(2000);
        await login.phoneNumberInput();
        await login.phoneNumberSubmit();
        await page.waitForTimeout(2000);
        await login.otpInput();
        await login.otpSubmit();
        await page.waitForTimeout(2000);
        await home.modalClose();
        await locatn.locationChangeBtn.click();
    });

    test("Restaurant", async ({page})=>{
        await login.goto();
        await login.loginBtnClick();
        await page.waitForTimeout(2000);
        await login.phoneNumberInput();
        await login.phoneNumberSubmit();
        await page.waitForTimeout(2000);
        await login.otpInput();
        await login.otpSubmit();
        await page.waitForTimeout(2000);
        await home.modalClose();
        await home.restaurantSearch();
        await home.restaurantClick();
    });


    test("Restaurant", async ({page})=>{
        await login.goto();
        await login.loginBtnClick();
        await page.waitForTimeout(2000);
        await login.phoneNumberInput();
        await login.phoneNumberSubmit();
        await page.waitForTimeout(2000);
        await login.otpInput();
        await login.otpSubmit();
        await page.waitForTimeout(2000);
        await home.modalClose();
        await home.restaurantSearch();
        await home.restaurantClick();
        await home.itemAdd1();
        await home.itemAdd2();
    });


    






  })