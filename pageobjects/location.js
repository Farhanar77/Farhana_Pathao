import { expect } from '@playwright/test';
import { restaurantName } from '../helpers/data';


export class Location{
     /**
     * @param {import('@playwright/test').page} page
     */

     constructor(page){
        this.page = page;
        this.locationChangeBtn = page.locator(".change-btn");
        
     }

     async locationChangeBtn(){
        await expect(this.locationChangeBtn).toBeVisible();
        await this.locationChangeBtn.click();
     }


    
      
   }
    