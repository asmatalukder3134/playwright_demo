"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
//import fetch from 'node-fetch';
(0, test_1.test)('Automation Practice Form + Broken Links Check', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.setViewportSize({ width: 1280, height: 800 });
    console.log('Title is:', await page.title());
    await page.fill('#name', 'Asma');
    await page.fill('xpath=//*[@placeholder="Enter EMail"]', '123@addroad.com');
    await page.fill('#phone', '345261234');
    await page.click('#textarea');
    await page.check('#female');
    await page.check('#monday');
    await page.selectOption('#country', { label: 'Canada' });
    await page.selectOption('#colors', { label: 'Green' });
    await page.selectOption('#animals', { label: 'Deer' });
    // Datepicker: Select April 23, 2026
    await page.click('#datepicker');
    while (true) {
        const month = await page.textContent('.ui-datepicker-month');
        const year = await page.textContent('.ui-datepicker-year');
        if (month === 'April' && year === '2026') {
            break;
        }
        await page.click('[data-handler="next"]');
    }
    await page.click('//a[text()="23"]');
    // ***** Broken Link/Image Check *****
    const elements = await page.$$('#broken-links a, #broken-links img');
    for (const el of elements) {
        const href = await el.getAttribute('href');
        const src = await el.getAttribute('src');
        const url = href || src;
        if (!url) {
            console.log('❌ Skipped empty or null link');
            continue;
        }
        try {
            const response = await fetch(url);
            if (response.status >= 400) {
                console.log(`❌ Broken link: ${url} --> ${response.status}`);
            }
            else {
                console.log(`✅ Valid link: ${url} --> ${response.status}`);
            }
        }
        catch (err) {
            console.log(`❌ Error checking link: ${url} --> ${err.message}`);
        }
    }
});
