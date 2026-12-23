const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const helpers = html.slice(html.indexOf("    const object ="), html.indexOf("    function parseSnapshot"));
const analyzer = html.slice(html.indexOf("    function analyzeSnapshot"), html.indexOf("    function renderAdvice"));
const analyze = vm.runInNewContext(`${helpers}\n${analyzer}\nanalyzeSnapshot`);

function snapshot(channels, inputs = {}) {
  return { ae_data: { io: { in: inputs, out: {} }, ch: channels, aux: {} } };
}
function channel(input, filter, main = {}) {
  return { in: { conn: input }, flt: filter, main };
}
const patch = (grp, n) => ({ grp, in: n });

test("flags enabled high low-cut filters, not disabled or below the threshold", () => {
  const data = snapshot({
    1: channel(patch("OFF", 1), { lc: true, lcf: 250 }),
    2: channel(patch("OFF", 1), { lc: true, lcf: 249 }),
    3: channel(patch("OFF", 1), { lc: false, lcf: 1000 })
  });
  const result = analyze(data);
  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].type, "low-cut");
  assert.match(result.items[0].evidence, /CH\.1.*250 Hz/);
  assert.equal(result.missing, 0);
});

test("reports shared and muted main sources and enabled pre-fader main sends", () => {
  const data = snapshot({
    1: channel(patch("LCL", 1), { lc: false }, { 1: { on: true, pre: true } }),
    2: channel(patch("LCL", 1), { lc: false }, { 1: { on: false, pre: true } })
  }, { LCL: { 1: { mute: true } } });
  const before = JSON.stringify(data);
  const result = analyze(data);
  assert.equal(result.items.filter(x => x.type === "muted-source").length, 2);
  assert.equal(result.items.filter(x => x.type === "pre-main").length, 1);
  assert.equal(result.items.filter(x => x.type === "shared-source").length, 1);
  assert.match(result.items.find(x => x.type === "shared-source").evidence, /CH\.1.*CH\.2/);
  assert.equal(JSON.stringify(data), before);
});

test("missing and invalid fields remain unknown instead of producing findings", () => {
  const data = snapshot({
    1: channel(patch("LCL", 1), { lc: true }, { 1: { on: true } }),
    2: channel({ grp: "LCL", in: "1" }, {}, { 1: { on: "yes", pre: true } })
  }, { LCL: { 1: {} } });
  const result = analyze(data);
  assert.equal(result.items.length, 0);
  assert.ok(result.missing >= 5);
  assert.ok(result.missingDetails.some(x => x.includes("source mute for LCL.1")));
  assert.ok(result.missingDetails.some(x => x.includes("low-cut setting")));
});

test("unmuted separate sources and post-fader sends produce no routing findings", () => {
  const data = snapshot({
    1: channel(patch("LCL", 1), { lc: false }, { 1: { on: true, pre: false } }),
    2: channel(patch("LCL", 2), { lc: false }, { 1: { on: false, pre: true } })
  }, { LCL: { 1: { mute: false }, 2: { mute: false } } });
  const result = analyze(data);
  assert.equal(result.items.length, 0);
  assert.equal(result.missing, 0);
});

test("internal bus, main and matrix sources are unsupported rather than missing", () => {
  const data = snapshot({
    1: channel(patch("MAIN", 3), { lc: false }),
    2: channel(patch("BUS", 1), { lc: false }),
    3: channel(patch("MTX", 2), { lc: false })
  }, { MAIN: { 3: { mute: true } } });
  data.ae_data.main = { 3: { mute: true } };
  const result = analyze(data);
  assert.equal(result.missing, 0);
  assert.equal(result.unsupported, 3);
  assert.ok(result.unsupportedDetails.some(x => x.includes("CH.1") && x.includes("MAIN.3")));
  assert.ok(result.unsupportedDetails.some(x => x.includes("BUS.1")));
  assert.ok(result.unsupportedDetails.some(x => x.includes("MTX.2")));
  assert.ok(!result.items.some(x => x.type === "muted-source"));
});

test("a missing or invalid physical source mute remains a missing check", () => {
  const data = snapshot({
    1: channel(patch("LCL", 1), { lc: false }),
    2: channel(patch("LCL", 2), { lc: false }),
    3: channel(patch("LCL", 3), { lc: false })
  }, { LCL: { 2: { mute: "false" }, 3: { mute: true } } });
  const result = analyze(data);
  assert.equal(result.missing, 2);
  assert.equal(result.unsupported, 0);
  assert.ok(result.missingDetails.some(x => x.includes("LCL.1")));
  assert.ok(result.missingDetails.some(x => x.includes("LCL.2")));
  assert.equal(result.items.filter(x => x.type === "muted-source").length, 1);
});
