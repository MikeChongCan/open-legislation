import { policy } from "../policy.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { leadership } from "../leaders.js";
import { i18n } from "../lingui.js";

const read = (name) =>
  JSON.parse(readFileSync(new URL("../" + name + ".json", import.meta.url)));
const people = read("people");
const atlas = read("atlas");
const bills = read("bills"),
  statements = read("statements");
for (const [file, total] of [
  ["sponsored", 2694],
  ["cosponsored", 306],
]) {
  const rows = Object.values(bills).flatMap((b) => b[file]);
  assert.equal(rows.length, total);
  if (file === "cosponsored") assert(rows.every((r) => r[3]));
}
const external = read("network");
const sources = [
  "Anthropic",
  "Microsoft",
  "Meta",
  "NVIDIA",
  "a16z",
  "OpenAI",
  "Google",
  "Amazon",
  "SpaceX",
  "AMD",
  "Intel",
];
assert.deepEqual(
  [...new Set(people.flatMap((p) => p.entries.map((r) => r[1])))].sort(),
  [...sources].sort(),
);
for (const locale of ["en", "zh-TW", "es", "de", "fr"]) {
  i18n.activate(locale);
  for (const p of people) {
    const b = bills[p.Bioguide],
      s = statements[p.Bioguide];
    assert(atlas[p.State + (b.district || "")]?.length);
    assert(s.summary && s.background && s.date);
    for (const link of [s.url, s.bio, b.site])
      assert.equal(new URL(link).protocol, "https:");
    assert.equal(b.district === null, p.CandidateID.startsWith("S"));
    const record = policy(p, b, s, (key) => i18n._(key), String, "Role");
    assert(!Object.values(record).join("").includes("undefined"));
    assert(record.bio.includes(s.background));
    assert.equal(
      (record.bills.match(/<li>/g) || []).length,
      b.sponsored.length + b.cosponsored.length,
    );
    assert(record.top.includes(s.url.replaceAll("&", "&amp;")));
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
  "Profile branches match receipts for all 77 members, twelve filters and five languages.",
);

import { companyBrief } from "../brief.js";
for (const source of sources) {
  const amount = (p, s) => +p[s + "Individual"] + Number(p[s + "PAC"] || 0);
  const result = companyBrief({
    source,
    people,
    bills,
    statements,
    t: (key) => key,
    dollars: String,
    date: String,
    amount,
  });
  const expected = people
    .filter((p) => amount(p, source) !== 0)
    .map((p) => p.Bioguide);
  assert(expected.length > 0, source);
  assert.equal(
    result.laws.includes("H.R. 10152"),
    result.matched.some(
      (p) =>
        ["Y", "N"].includes(p.Group) ||
        [...bills[p.Bioguide].sponsored, ...bills[p.Bioguide].cosponsored].some(
          ([key]) => key === "hr10152",
        ),
    ),
    source,
  );
  const members = (html) =>
    Array.from(html.matchAll(/data-bio="(\w+)"/g), (m) => m[1]);
  assert.deepEqual(members(result.positions).sort(), expected.sort());
  assert(members(result.laws).every((key) => expected.includes(key)));
  if (source === "OpenAI") {
    assert(result.laws.includes("Great American AI Act"));
    assert(result.laws.includes("TRACE Act"));
    assert(!result.laws.includes("Moolenaar"));
  }
}
