import { test, expect } from '@playwright/test';

const links = [
  { text: 'Home', url: '/', content: 'Kindergarten' },
  { text: 'Meet Mrs. Nicole Reiss', url: '/MeetNicoleReiss' },
  { text: 'District Office Art Display', url: '/DistrictOfficeArtDisplay' },
  { text: 'District K-12 Art Show', url: '/DistrictK12ArtShow' },
  { text: 'Emge School Art Show', url: '/EmgeSchoolArtShow' },
  { text: 'Picture the Music', url: '/PictureTheMusic' },
  { text: 'Parent Volunteers', url: '/ParentVolunteers' },
  { text: 'Art Links', url: '/ArtLinks' },
];

for (const { text, url, content } of links) {
  test(`navigation to ${text}`, async ({ page }) => {
    await page.goto(url === '/' ? '/ArtLinks' : '/');
    await page.getByRole('navigation').getByRole('link', { name: text, exact: true }).click();
    await expect(page).toHaveURL(new URL(url, test.info().project.use.baseURL).href);

    const main = page.getByRole('main');
    if (content) {
      await expect(main.getByText(content, { exact: true })).toBeVisible();
    } else {
      await expect(main.getByRole('img', { name: text, exact: true }).first()).toBeVisible();
    }
  });
}
