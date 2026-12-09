import { createBdd } from 'playwright-bdd';

import {
    test,
    expect
} from '../fixtures/fixture';

const {
    Given,
    When,
    Then
} = createBdd(test);

Given(
    'user launches banking application',
    async ({
        loginPage
    }) => {

        await loginPage.navigate();

    }
);

When(
    'user enters username {string}',
    async (
        {
            loginPage
        },
        username
    ) => {

        await loginPage
            .enterUsername(
                username
            );

    }
);

When(
    'user enters password {string}',
    async (
        {
            loginPage
        },
        password
    ) => {

        await loginPage
            .enterPassword(
                password
            );

    }
);

When(
    'user clicks login button',
    async ({
        loginPage
    }) => {

        await loginPage
            .clickLogin();

    }
);

Then(
    'dashboard should be displayed',
    async ({
        page
    }) => {

        await expect(page)
            .toHaveURL(
                /dashboard/
            );

    }
);