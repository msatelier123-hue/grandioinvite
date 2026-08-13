import assert from "node:assert/strict";
import { register } from "node:module";
import test from "node:test";

// These tests exercise the built worker directly (same as the previous
// starter-boilerplate tests did), but against the real GrandioInvite site
// instead of the leftover "your site is taking shape" skeleton — that
// skeleton was replaced by the real homepage a while ago and the old
// assertions no longer matched anything, so `npm test` always failed.
register("./cloudflare-workers-shim-loader.mjs", import.meta.url);

async function render(path, headers = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html", ...headers },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Romanian homepage", async () => {
  const response = await render("/ro");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]*\blang="ro"/i);
  assert.match(html, /GrandioInvite/);
  assert.match(html, /Povestea voastră/);
  assert.match(html, /Descoperă modelele/);
  assert.doesNotMatch(html, /Your site is taking shape/);
});

test("server-renders the English homepage with the right lang and copy", async () => {
  const response = await render("/en");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /<html[^>]*\blang="en"/i);
  assert.match(html, /Your story,/);
  assert.match(html, /Explore the designs/);
});

test("root path renders without crashing", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /GrandioInvite/);
});

test("an unsupported locale 404s instead of rendering", async () => {
  const response = await render("/fr");
  assert.equal(response.status, 404);
});

test("the Ivory Envelope demo page renders its RSVP form copy", async () => {
  const response = await render("/ro/modele/ivory-envelope");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Formular confirmări/);
});
