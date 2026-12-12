const states = {
  AL: "Alabama",
  AK: "Alaska",
  AZ: "Arizona",
  AR: "Arkansas",
  CA: "California",
  CO: "Colorado",
  CT: "Connecticut",
  DE: "Delaware",
  FL: "Florida",
  GA: "Georgia",
  HI: "Hawaii",
  ID: "Idaho",
  IL: "Illinois",
  IN: "Indiana",
  IA: "Iowa",
  KS: "Kansas",
  KY: "Kentucky",
  LA: "Louisiana",
  ME: "Maine",
  MD: "Maryland",
  MA: "Massachusetts",
  MI: "Michigan",
  MN: "Minnesota",
  MS: "Mississippi",
  MO: "Missouri",
  MT: "Montana",
  NE: "Nebraska",
  NV: "Nevada",
  NH: "New Hampshire",
  NJ: "New Jersey",
  NM: "New Mexico",
  NY: "New York",
  NC: "North Carolina",
  ND: "North Dakota",
  OH: "Ohio",
  OK: "Oklahoma",
  OR: "Oregon",
  PA: "Pennsylvania",
  RI: "Rhode Island",
  SC: "South Carolina",
  SD: "South Dakota",
  TN: "Tennessee",
  TX: "Texas",
  UT: "Utah",
  VT: "Vermont",
  VA: "Virginia",
  WA: "Washington",
  WV: "West Virginia",
  WI: "Wisconsin",
  WY: "Wyoming",
};
function safe(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
const ref = (url, text) =>
  `<a target="_blank" rel="noopener" href="${safe(url)}">${safe(text)} ↗</a>`;
function billEntry([key, day, title], date) {
  const hr = key.startsWith("hr");
  const num = key.replace(/\D/g, "");
  return `<li><small>${ref("https://www.congress.gov/bill/119th-congress/" + (hr ? "house" : "senate") + "-bill/" + num, (hr ? "H.R. " : "S. ") + num)} · ${date(day)}</small><span lang="en">${safe(title)}</span></li>`;
}
export function policy(p, b, s, t, date, role) {
  const chamber = b.district === null ? t("senate") : t("house");
  const seat =
    b.district === null
      ? t("stateWide")
      : b.district === 0
        ? t("atLarge")
        : t("district") + " " + b.district;
  const start = [b.house, b.senate].filter(Boolean).sort()[0];
  const related = b.sponsored.filter((x) => x[3]);
  const bill = related[0] || b.sponsored[0];
  const url = new URL(s.url);
  const official = url.hostname.replace(/^www\./, "");
  const summary = s.summary;
  const evidence = {
    Y: "https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf",
    N: "https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf",
    TRACE:
      "https://www.congress.gov/bill/119th-congress/house-bill/11301/cosponsors",
    Senate: "https://www.congress.gov/bill/119th-congress/senate-bill/5896",
  }[p.Group];
  const activity = evidence
    ? ref(evidence, role)
    : b.district === null
      ? ref(
          "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls/",
          "Jensen Huang · " + date("2026-12-03"),
        )
      : ref(s.url, role);
  const tag =
    b.district === null
      ? p.State
      : p.State +
        "–" +
        (b.district ? String(b.district).padStart(2, "0") : "AL");
  const mast = `<div class="mast"><img alt="" src="assets/portraits/${p.Bioguide}.jpg"><div><small>${chamber} / ${p.Party === "REP" ? t("rep") : t("dem")} · ${tag}</small><h1>${p.Member}</h1></div><strong>${role}</strong></div>`;
  const top = `<section class="policyTop">
 <article><small>${s.other ? t("related") : t("viewpoint")}</small><p lang="en">${safe(summary)}</p></article>
 <article><small>${t("bills")} · ${b.sponsored.length}</small><ul>${billEntry(bill, date)}</ul><button id="billJump">${t("allBills")} ↓</button></article>
 <article><small>${t("publicRecord")}</small><h3>${s.date.length === 10 ? date(s.date) : s.date}</h3>
 ${ref(s.url, official)}<small>${t("statementNote")}</small></article></section>`;
  const bio = `<section class="bio">


 <div class="district"><div class="geo" aria-hidden="true"></div>
 <div class="seat"><small>119 / ${t("district")}</small><b>${tag}</b><strong>${states[p.State]}</strong><span>${seat}</span></div>
 <a href="https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html" target="_blank" rel="noopener">US Census ↗</a></div>
 <h3>${t("career")}</h3><p lang="en">${safe(s.background)}</p>
 <p>${t("service")} · ${date(start)}</p>
 <h3>${t("aiWork")}</h3><p>${activity}</p><p>${t("topicScope")}</p>
 <div class="activity"><span><b>${related.length}</b>${t("bills")}</span><span><b>${b.cosponsored.length}</b>${t("cosigned")}</span></div>
 <p>${t("expertise")}</p>
 <p class="references">${ref(s.bio, t("fullBio"))} · ${ref(b.site, t("official"))}</p></section>`;
  const list = (key, rows) =>
    `<details><summary>${t(key)} (${rows.length})</summary><ul>${rows.map((row) => billEntry(row, date)).join("")}</ul></details>`;
  return {
    top: mast + top,
    bio,
    bills: `<section id="billList"><small>119 · 2025–26 · Congress.gov</small>${list("allBills", b.sponsored)}${list("cosigned", b.cosponsored)}</section>`,
  };
}
