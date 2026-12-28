#!/usr/bin/env node

import assert from "node:assert/strict";
import worker, { detectKnownAIBot } from "./src/index.js";

class AnalyticsDatasetStub {
  constructor() {
    this.points = [];
  }

  writeDataPoint(point) {
    this.points.push(point);
  }
}

async function run() {
  assert.equal(detectKnownAIBot("Mozilla/5.0 GPTBot/1.0"), "GPTBot");
  assert.equal(detectKnownAIBot("ClaudeBot/1.0; +https://anthropic.com"), "ClaudeBot");
  assert.equal(detectKnownAIBot("Mozilla/5.0"), null);

  const dataset = new AnalyticsDatasetStub();
  const request = new Request("https://sofiayan.cc/blog/zero-to-ai-native/", {
    headers: {
      "user-agent": "GPTBot/1.0",
    },
  });

  const response = await worker.fetch(request, {
    SOFIA_BOT_TRAFFIC: dataset,
    __TEST_RESPONSE: Promise.resolve(new Response("ok", { status: 200 })),
  });

  assert.equal(response.status, 200);
  assert.equal(dataset.points.length, 1);
  assert.deepEqual(dataset.points[0].blobs.slice(0, 2), [
    "GPTBot",
    "/blog/zero-to-ai-native/",
  ]);
  assert.deepEqual(dataset.points[0].doubles, [1]);
  assert.deepEqual(dataset.points[0].indexes, ["sofiayan.cc"]);

  const ignoredDataset = new AnalyticsDatasetStub();
  await worker.fetch(
    new Request("https://sofiayan.cc/images/cover.jpg", {
      headers: { "user-agent": "GPTBot/1.0" },
    }),
    {
      SOFIA_BOT_TRAFFIC: ignoredDataset,
      __TEST_RESPONSE: Promise.resolve(new Response("ok", { status: 200 })),
    },
  );
  assert.equal(ignoredDataset.points.length, 0);

  console.log("Cloudflare bot counter smoke test passed");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
