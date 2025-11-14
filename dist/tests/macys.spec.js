"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const MacysPage_1 = require("../pages/MacysPage");
(0, test_1.test)('Test Macys Login', async ({ page }) => {
    const macys = new MacysPage_1.MacysPage();
    await macys.navigateToHome(page);
    macys.printLoginDetails();
});
