import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leadership } from "../leaders.js";
import { i18n } from "../lingui.js";

const read = (name) =>
  JSON.parse(readFileSync(new URL("../" + name + ".json", import.meta.url)));
const people = read("people");
const external = read("network");
const sources = ["Anthropic", "Microsoft", "Meta", "NVIDIA", "a16z"];
for (const locale of ["en", "zh-TW", "es", "de", "fr"]) {
  i18n.activate(locale);
  for (const p of people) {
    for (const orgs of [sources, ...sources.map((org) => [org])]) {
      const { rows, events } = leadership(p, {
        locale,
        orgs,
        external,
        t: (key) => i18n._(key),
        committeeLink: (_, name) => name,
        pacIds: {},
        dollars: String,
      });
      const receipts = p.entries.filter((entry) => orgs.includes(entry[1]));
      const shown = [...rows.matchAll(/<b>(-?\d+)<\/b>/g)].map((m) =>
        Number(m[1]),
      );
      assert.equal(
        shown.reduce((a, b) => a + b, 0),
        receipts.reduce((sum, e) => sum + Number(e[3]), 0),
        p.Member,
      );
      assert.equal(
        (rows.match(/class="branch"/g) || []).length,
        orgs.filter(
          (org) =>
            receipts
              .filter((e) => e[1] === org)
              .reduce((sum, e) => sum + Number(e[3]), 0) !== 0,
        ).length,
      );
      if (p.Member === "Bernie Moreno" && orgs.includes("Meta"))
        assert(events.includes(i18n._("zeroNet")));
      assert.equal(
        events.includes("Cotton Majority Committee"),
        p.Member === "Tom Cotton",
      );
    }
  }
}
console.log(
  "Profile branches match receipts for all 77 members, six filters and five languages.",
);
