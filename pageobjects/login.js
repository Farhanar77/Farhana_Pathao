import { expect } from '@playwright/test';
import { phoneNumber,OTP } from '../helpers/data';


export class LoginPage{
     /**
     * @param {import('@playwright/test').page} page
     */

     constructor(page){
        this.page = page;
        this.loginBtn = page.locator('[data-testid="login-register-button"]');
        this.numberInputField = page.locator('[data-testid="mobile-number-input"] .vti__input');
        this.numberSubmitBtn = page.locator('[data-testid="send-otp"]');
        this.otpField = page.locator('[data-testid="otp-input"] input');
        this.otpSubmitBtn = page.locator('[data-testid="submit-otp"]');
        
     }

     async goto() {
      await this.page.goto(' https://food-web.p-stageenv.xyz/restaurants?address=Gulshan+Club+Limited,+Road+50,+Gulshan+2&lat=23.79391&lon=90.41085&_guestTokenRedirected=true');
  }


    async loginBtnClick(){
      await expect(this.loginBtn).toBeVisible();
      await expect(this.loginBtn).toHaveText("Login/Register");
      await this.loginBtn.click();
    }

    async phoneNumberInput(){
      await expect(this.numberInputField).toBeVisible();
      await this.numberInputField.fill(phoneNumber);
    }

    async phoneNumberSubmit(){
      await expect(this.numberSubmitBtn).toBeVisible();
      await this.numberSubmitBtn.click();
    }


    async otpInput(){
      for (let i = 0; i < OTP.length; i++) {

         await this.otpField.nth(i).fill(OTP[i]);
     }

    }

    async otpSubmit(){
      await expect(this.otpSubmitBtn).toBeVisible();
      await this.otpSubmitBtn.click();

    }
    
      
   }
    