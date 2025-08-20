import{ page,expect } from '@playwright/test';
class HomePage {
    constructor(page) {
        this.page = page;
        this.loginPageIdentifier = 'Service'; 
    }

    async isLoginPage() {
        // Check if the login page identifier is visible
        await expect(this.page.getByTitle(this.loginPageIdentifier)).toBeVisible({ timeout: 15000 });
        console.log('Reached home page');
    }
}

module.exports = HomePage;