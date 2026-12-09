import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(private page: Page) {

        this.username =
            page.locator('input[name="username"]');

        this.password =
            page.locator('input[name="password"]');

        this.loginButton =
            page.locator('button[type="submit"]');
    }

    async navigate() {

        await this.page.goto(
            'https://opensource-demo.orangehrmlive.com/'
        );

    }

    async enterUsername(
        username: string
    ) {

        await this.username.fill(username);

    }

    async enterPassword(
        password: string
    ) {

        await this.password.fill(password);

    }

    async clickLogin() {

        await this.loginButton.click();

    }
}