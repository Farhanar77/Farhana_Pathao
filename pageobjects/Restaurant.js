import { expect } from '@playwright/test';
import { restaurantName } from '../helpers/data';


export class HomePage{
     /**
     * @param {import('@playwright/test').page} page
     */

     constructor(page){
        this.page = page;
        this.promoModal = page.locator('[data-testid="promo-modal"] .icon-ic_close');
        this.searchBar = page.locator('[data-testid="search-input"] input');
        this.resultTextTitle = page.locator('.search-title-area h2 .title');
        this.restaurantList = page.locator('[data-testid="all-restaurants"]');
        this.restaurantCard = this.restaurantList.locator('[data-testid="restaurant-card"]').nth(2);


        //product select
        this.item1 = page.locator('[data-testid="item"]').locator('button , [data-testid="add-to-cart"]').nth(0);
        this.item2 = page.locator('[data-testid="item"]').locator('button , [data-testid="add-to-cart"]').nth(1);
        
     }

     async modalClose(){
        await this.promoModal.click();
     }

     async restaurantSearch(){
        await expect(this.searchBar).toBeVisible();
        await this.searchBar.click();
        await this.searchBar.fill(restaurantName);
        await this.page.keyboard.press('Enter');

     }

     async restaurantClick(){
        await this.restaurantCard.click();

     }

     async itemAdd1(){
      await this.item1.click();
     }

     async itemAdd2(){
      await this.item2.click();
     }


    
      
   }
    