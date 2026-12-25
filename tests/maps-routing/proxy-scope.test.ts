import { test } from "node:test";
import assert from "node:assert/strict";
import { unstable_doesMiddlewareMatch as matches } from "next/experimental/testing/server";
import nextConfig from "../../next.config";
import { config } from "../../proxy";

const runs = (url: string) => matches({ config, nextConfig, url });

test("proxy runs only where its output is used", () => {
  for (const url of ["/go", "/go/maps", "/go/googlemaps?lang=ru", "/go/threads", "/go/unknown", "/go/maps/extra", "/admin/central-intelligence", "/admin/suppliers"])
    assert.equal(runs(url), true, url);
});

test("public pages, tracking and assets do not run the proxy", () => {
  for (const url of ["/", "/ru", "/ru?utm_source=google_maps", "/en/travel-kit", "/ru/travel-kit/money?city=hue", "/tours/phu-quoc", "/cooperate", "/google", "/go/a.b", "/api/track", "/admin", "/sitemap.xml"])
    assert.equal(runs(url), false, url);
});
