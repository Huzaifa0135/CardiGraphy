import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("day7: README documents setup, routes and honest limits", () => {
  const readme = read("README.md");
  for (const needle of [
    "3D motion card of any type",
    "npm install",
    "npm run dev",
    "npm run build",
    "/templates",
    "/studio",
    "/card",
    "/create",
    "/plans",
    "closed sealed",
    "not\n  real AI generation",
    "draft/test prices",
    "No real payment is taken",
    "Huzaifa0135/CardiGraphy",
  ]) {
    assert.ok(readme.includes(needle), `README missing: ${needle}`);
  }
});

test("day7: deployment config is valid and needs no env vars", () => {
  const vercel = JSON.parse(read("vercel.json"));
  assert.equal(vercel.framework, "nextjs");
  assert.equal(vercel.buildCommand, "npm run build");
  assert.ok(existsSync(new URL("../.env.example", import.meta.url)));
  assert.ok(read(".env.example").includes("no environment variables"));
});

test("day7: every route from specs 001-006 exists", () => {
  for (const route of ["", "templates/", "studio/", "card/", "create/", "plans/"]) {
    assert.ok(
      existsSync(new URL(`../src/app/${route}page.tsx`, import.meta.url)),
      `missing route /${route}`,
    );
  }
});

test("day7: completion spec lists honest limits, no fake claims", () => {
  const spec = read("specs/007-completion/spec.md");
  for (const needle of [
    "Screenshot visual check: not done",
    "2.91:1",
    "local-only demo",
    "not real AI generation",
    "draft/test prices",
    "Not deployed publicly yet",
  ]) {
    assert.ok(spec.includes(needle), `spec 007 missing: ${needle}`);
  }
});
