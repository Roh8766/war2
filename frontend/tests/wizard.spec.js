import { test, expect } from '@playwright/test';

test.describe('Smart Election Assistant Wizard Flow', () => {
  test('should complete the full wizard flow', async ({ page }) => {
    // Navigate to the app
    await page.goto('/');

    // Check header
    await expect(page.locator('text=Ready to Vote?')).toBeVisible();

    // Step 1: Registration
    await expect(page.locator('text=Where are you voting?')).toBeVisible();
    
    // Select state
    await page.locator('select#state').selectOption('California');
    
    // Type city
    await page.locator('input#city').fill('Los Angeles');
    
    // Select voter status
    await page.locator('button:has-text("unregistered")').click();

    // Click Continue
    await page.locator('button:has-text("Continue")').click();

    // Step 2: Timeline
    await expect(page.locator('text=Your Election Timeline')).toBeVisible();
    // Verify timeline events from mock API
    await expect(page.locator('text=Voter Registration Deadline - California')).toBeVisible();
    await expect(page.locator('text=Candidate & Ballot Research')).toBeVisible();
    
    // Click Continue to step 3
    await page.locator('button:has-text("Continue")').click();

    // Step 3: Polling Place
    await expect(page.locator('text=Your Polling Place')).toBeVisible();
    await expect(page.locator('text=Central High School Gym - Los Angeles')).toBeVisible();
    
    // Verify Finish & Restart button is visible
    await expect(page.locator('button:has-text("Finish & Restart")')).toBeVisible();
  });
});
