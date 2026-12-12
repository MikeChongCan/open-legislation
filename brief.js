import { companyMark } from "./marks.js?v=1212g";
const draftMembers = new Set(["O000019", "P000608", "H001093", "T000482"]);
const focusBills = [
  [
    "hr11301",
    "H.R. 11301 · TRACE Act",
    "traceBrief",
    "2026-12-09",
    "https://www.congress.gov/bill/119th-congress/house-bill/11301",
  ],
  [
    "draft",
    "Great American AI Act",
    "draftBrief",
    "2026-06-04",
    "https://trahan.house.gov/news/documentsingle.aspx?DocumentID=3783",
  ],
  [
    "hr10152",
    "H.R. 10152 · Open-Source AI Leadership Act",
    "openBrief",
    "2026-09-16",
    "https://docs.house.gov/meetings/IF/IF00/20260916/119573/CRPT-119-IF00-Vote006-20260916.pdf",
  ],
  [
    "s5896",
    "S. 5896",
    "senateBrief",
    "2026-12-10",
    "https://www.congress.gov/bill/119th-congress/senate-bill/5896",
  ],
];
const esc = (x) =>
  String(x)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const link = (url, text) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)} ↗</a>`;

export function companyBrief({
  source,
  people,
  bills,
  statements,
  t,
  dollars,
  date,
  amount,
}) {
  const matched = people
    .filter((p) => amount(p, source) !== 0)
    .sort((a, b) => amount(b, source) - amount(a, source));
  const member = (p, role = "") =>
    `<button class="briefMember" data-bio="${p.Bioguide}"><img loading="lazy" alt="" src="assets/portraits/${p.Bioguide}.jpg"><span>${esc(p.Member)}<small>${p.Party[0]} · ${p.State}${role ? " / " + role : ""}</small></span><b>${dollars(amount(p, source))}</b></button>`;
  const records = matched
    .map((p) => {
      const s = statements[p.Bioguide];
      const mention = new RegExp("\\b" + source + "\\b", "i").test(s.summary);
      return { p, s, mention };
    })
    .sort(
      (a, b) =>
        Number(b.mention) - Number(a.mention) ||
        Number(!!a.s.other) - Number(!!b.s.other),
    );
  const positions = records
    .map(
      ({ p, s, mention }) =>
        `<article>${member(p)}${mention || s.other ? `<small>${mention ? t("mentionsFirm") : t("related")}</small>` : ""}<p lang="en">${esc(s.summary)}</p>${link(s.url, (s.date.length === 10 ? date(s.date) : s.date) + " · " + new URL(s.url).hostname.replace(/^www\./, ""))}</article>`,
    )
    .join("");
  function role(p, id) {
    if (id === "draft")
      return draftMembers.has(p.Bioguide) ? t("draftReleased") : "";
    const b = bills[p.Bioguide];
    const roles = [];
    if (b.sponsored.some(([key]) => key === id)) roles.push(t("sponsor"));
    else if (b.cosponsored.some(([key]) => key === id))
      roles.push(t(id === "hr11301" ? "cosponsor" : "briefCo"));
    if (id === "hr10152" && ["Y", "N"].includes(p.Group))
      roles.push(t(p.Group === "Y" ? "yes" : "no"));
    return roles.join(" · ");
  }
  const laws = focusBills
    .map(([key, name, summary, day, url]) => {
      const related = matched.flatMap((p) => {
        const r = role(p, key);
        return r ? [member(p, r)] : [];
      });
      if (!related.length) return "";
      const status =
        key === "draft"
          ? "draft"
          : key === "hr10152"
            ? "voteDate"
            : "introduced";
      return `<article><small>${t(status)} · ${date(day)}</small><h3>${link(url, name)}</h3><p>${t(summary)}</p>${related.join("")}</article>`;
    })
    .join("");
  return { matched, positions, laws };
}

export function setupBrief(panel, ctx) {
  const { t, people, open, close } = ctx;
  let tab = "positions",
    org = "",
    content;
  function body() {
    panel
      .querySelectorAll("[data-tab]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.tab === tab)),
      );
    panel.querySelector(".briefBody").innerHTML = content[tab];
    panel.scrollTop = panel.querySelector(".briefBody").scrollTop = 0;
  }
  panel.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.bio)
      open(
        people.find((p) => p.Bioguide === b.dataset.bio),
        b,
      );
    else if (b.dataset.tab) {
      tab = b.dataset.tab;
      body();
    } else if (b.classList.contains("briefClose")) close();
  };
  function resize() {
    if (panel.hidden) return;
    const bottom = document
      .querySelector(
        matchMedia("(max-width:760px)").matches ? "#sources" : "header",
      )
      .getBoundingClientRect().bottom;
    panel.style.setProperty(
      "--brief-top",
      Math.max(0, Math.ceil(bottom)) + "px",
    );
  }
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", resize, { passive: true });
  return (source) => {
    panel.hidden = !source;
    if (!source) {
      org = "";
      return;
    }
    if (!org) tab = "positions";
    org = source;
    content = companyBrief({ ...ctx, source });
    if (!content.laws) tab = "positions";
    const sum = (key) =>
      ctx.dollars(
        content.matched.reduce((n, p) => n + Number(p[source + key] || 0), 0),
      );
    panel.setAttribute("aria-label", source + " · " + t("publicRecord"));
    panel.innerHTML = `<div class="briefHead"><div class="briefTitle">${companyMark(source)}<h2>${source}</h2><button class="briefClose" aria-label="${t("close")}">×</button></div>
   <div class="briefStats"><span>${t("individuals")} <b>${sum("Individual")}</b></span><span>PAC <b>${people[0][source + "PAC"] == null ? "—" : sum("PAC")}</b></span></div>
   <p class="briefScope">${t("briefScope", { n: content.matched.length })}</p>
   <div class="briefTabs"><button data-tab="positions">${t("briefTakes")}</button>${content.laws ? `<button data-tab="laws">${t("briefBills")}</button>` : ""}</div></div><div class="briefBody"></div>`;
    body();
    resize();
  };
}
