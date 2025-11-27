import { Page, expect } from "@playwright/test";

export class HolidayCalculatorPage {

  constructor(private page: Page) {}

  async openService() {
    await this.page.goto("https://www.gov.uk/calculate-your-holiday-entitlement");
    await this.page.getByRole("button", { name: "Start now" }).click();
  }

  async selectIrregularHours(option: string) {
    await this.page.getByLabel(option).check();
    await this.clickContinue();
  }

  async enterLeaveYearStart(day: string, month: string, year: string) {
    await this.page.getByLabel("Day").fill(day);
    await this.page.getByLabel("Month").fill(month);
    await this.page.getByLabel("Year").fill(year);
    await this.clickContinue();
  }

  async selectEntitlementBasis(option: string) {
    await this.page.getByLabel(option).check();
    await this.clickContinue();
  }

  async selectHolidayCalculationType(option: string) {
    await this.page.getByLabel(option).check();
    await this.clickContinue();
  }

  async enterEmploymentEndDate(day: string, month: string, year: string) {
    await this.page.getByLabel("Day").fill(day);     // 2nd set of Day/Month/Year inputs
    await this.page.getByLabel("Month").fill(month);
    await this.page.getByLabel("Year").fill(year);
    await this.clickContinue();
  }

  async enterDaysWorked(days: string) {
    await this.page.getByLabel("Number of days worked per week?").fill(days);
    await this.clickContinue();
  }

  async clickContinue() {
    await this.page.getByRole("button", { name: "Continue" }).click();
  }

  async verifyOutcomePage() {
    await expect(
      this.page.getByRole("heading", { level: 1 })
    ).toContainText("Information based on your answers");
  }
}
