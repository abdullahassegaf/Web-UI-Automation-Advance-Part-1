const { Builder, By, Key, until, Button } = require("selenium-webdriver");
const assert = require("assert");

describe("Sauce Demo Login Test", function () {
   let driver;
   before(async function () {
      driver = await new Builder().forBrowser("firefox").build();
      await driver.get("https://www.saucedemo.com/");
      let inputUsername = await driver.findElement(
         By.xpath('//*[@id="user-name"]'),
      );
      let inputPassword = await driver.findElement(
         By.xpath('//*[@id="password"]'),
      );
      let buttonLogin = await driver.findElement(
         By.xpath('//*[@id="login-button"]'),
      );
      await inputUsername.sendKeys("standard_user");
      await inputPassword.sendKeys("secret_sauce");
      await buttonLogin.click();
      let buttonCart = await driver.findElement(
         By.xpath('//*[@id="shopping_cart_container"]'),
      );
      await buttonCart.isDisplayed();

      await driver.sleep(3000);
   });
   after(async function () {
      await driver.sleep(3000);
      await driver.quit();
   });
   it("visit sauce demo and login and sort Z to A", async function () {
      let buttonSort = await driver.findElement(
         By.xpath('//*[@class="product_sort_container"]'),
      );
      await buttonSort.sendKeys("Name (Z to A)");
      assert.ok(buttonSort.isDisplayed());
   });
});
