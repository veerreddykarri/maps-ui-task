import { test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "fs";

test("Accessibility scan for MaPS sample page", async ({ page }) => {
  await page.goto("http://localhost:8080");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();

  fs.writeFileSync("axe-report.json", JSON.stringify(results, null, 2));

  console.log("Violations found:", results.violations.length);

  results.violations.forEach(v =>
    console.log(`\n${v.id} - ${v.description}\nImpact: ${v.impact}\nHelp: ${v.helpUrl}\n`)
  );
});
