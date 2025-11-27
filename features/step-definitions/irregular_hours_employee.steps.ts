import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "@playwright/test";
import { HolidayCalculatorPage } from "../../pages/HolidayCalculatorPage";

let browser: Browser;
let page: Page;
let holiday: HolidayCalculatorPage;

Given(
  'I navigate to the "Calculate your holiday entitlement" service',
  async function () {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    holiday = new HolidayCalculatorPage(page);

    await holiday.openService();
  }
);

When('I select {string} for irregular hours or part-year work', async function (option: string) {
  await holiday.selectIrregularHours(option);
});

When(
  'I enter the leave year start date {string} {string} {string}',
  async function (day, month, year) {
    await holiday.enterLeaveYearStart(day, month, year);
  }
);

When(
  'I choose to base the entitlement on {string}',
  async function (option: string) {
    await holiday.selectEntitlementBasis(option);
  }
);

When(
  'I choose the holiday calculation type {string}',
  async function (option: string) {
    await holiday.selectHolidayCalculationType(option);
  }
);

When(
  'I enter the employment end date {string} {string} {string}',
  async function (day, month, year) {
    await holiday.enterEmploymentEndDate(day, month, year);
  }
);

When(
  'I enter {string} days worked per week',
  async function (days: string) {
    await holiday.enterDaysWorked(days);
  }
);

Then('I should see the calculated holiday entitlement', async function () {
  await holiday.verifyOutcomePage();
  await browser.close();
});
