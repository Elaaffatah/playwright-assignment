const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory/);
});

test('Login with invalid password', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login('standard_user', 'wrongpassword');

    await expect(login.errorMessage).toBeVisible();
});