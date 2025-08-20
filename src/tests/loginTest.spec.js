const { test, expect } = require('@playwright/test');
import LoginPage from '../pages/loginPage';
import HomePage from '../pages/homePage';

test('Login test', async ({ page }) => {
    // Navigate to the login page
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage('https://orgfarm-744b9a0552-dev-ed.develop.my.salesforce.com/');
    await loginPage.enterUsername('aishwaryaguledgudda173@agentforce.com');
    await loginPage.enterPassword('Qwerty@123456');
    await loginPage.clickLoginButton();
    await console.log('login success');
    const homePage = new HomePage(page);
    await homePage.isLoginPage();
});