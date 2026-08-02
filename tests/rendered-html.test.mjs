import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("landing exposes the complete commercial journey", async () => {
  const [page, form, demo] = await Promise.all([
    source("app/page.tsx"),
    source("app/LeadForm.tsx"),
    source("app/AiDemo.tsx"),
  ]);

  assert.match(page, /AI WORKFORCE/);
  assert.match(page, /\$500/);
  assert.match(page, /\$2,000/);
  assert.match(page, /\$7,000/);
  assert.match(page, /<AiDemo \/>/);
  assert.match(page, /<LeadForm \/>/);
  assert.match(page, /data-track="pricing_click"/);
  assert.match(form, /\/api\/leads/);
  assert.match(form, /политикой конфиденциальности/);
  assert.match(demo, /ДЕМОНСТРАЦИОННЫЙ СЦЕНАРИЙ/);
});

test("analytics is anonymous and owner dashboard is protected", async () => {
  const [analytics, route, insights, login, schema, hosting] = await Promise.all([
    source("app/Analytics.tsx"),
    source("app/api/analytics/route.ts"),
    source("app/insights/page.tsx"),
    source("app/login/page.tsx"),
    source("db/schema.ts"),
    source(".openai/hosting.json"),
  ]);

  assert.match(analytics, /sessionStorage/);
  assert.doesNotMatch(analytics, /cookie|localStorage/i);
  assert.match(route, /allowedEvents/);
  assert.doesNotMatch(route, /\bip\b|user-agent/i);
  assert.match(insights, /getOwnerUser/);
  assert.match(insights, /redirect\("\/login\?admin=1&return_to=%2Finsights"\)/);
  assert.match(insights, /isOwnerEmail/);
  assert.match(login, /params\.admin === "1"/);
  assert.match(login, /params\.return_to === "\/insights"/);
  assert.match(login, /redirect\("\/"\)/);
  assert.match(login, /ownerSignInPath/);
  assert.match(login, /Войти в SYNTRA/);
  assert.match(schema, /analytics_events/);
  assert.equal(JSON.parse(hosting).d1, "DB");
});

test("legal and search discovery pages are present", async () => {
  const [privacy, terms, robots, sitemap] = await Promise.all([
    source("app/privacy/page.tsx"),
    source("app/terms/page.tsx"),
    source("app/robots.ts"),
    source("app/sitemap.ts"),
  ]);

  assert.match(privacy, /Resend/);
  assert.match(privacy, /не сохраняем IP/);
  assert.match(terms, /не являются публичной офертой/);
  assert.match(robots, /\/insights/);
  assert.match(sitemap, /\/privacy/);
});
