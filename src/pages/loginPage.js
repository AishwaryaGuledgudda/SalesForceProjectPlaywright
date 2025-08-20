import{ page } from '@playwright/test';

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '#username'; // Replace with the actual selector
        this.passwordInput = '#password'; // Replace with the actual selector
        this.loginButton = '#Login'; // Replace with the actual selector
    }

    async navigateToLoginPage(url) {
        await this.page.goto(url,{ waitUntil: 'domcontentloaded', timeout: 60000 });
    }

    async enterUsername(username) {
        await this.page.locator(this.usernameInput).fill(username);
    }

    async enterPassword(password) {
        await this.page.locator(this.passwordInput).fill(password);
    }

    async clickLoginButton() {
        await this.page.locator(this.loginButton).click();
    }

    
}

module.exports = LoginPage;