import { companyMark } from "./marks.js?v=1212g";
const firms = {
  Google: [["Sundar Pichai", "https://blog.google/authors/sundar-pichai/"]],
  Amazon: [
    [
      "Andy Jassy",
      "https://ir.aboutamazon.com/officers-and-directors/person-details/default.aspx?ItemId=7601ef7b-4732-44e2-84ef-2cccb54ac11a",
    ],
  ],
  SpaceX: [["Elon Musk", "https://ir.spacex.com/leadership/"]],
  AMD: [
    ["Lisa Su", "https://www.amd.com/en/corporate/leadership/lisa-su.html"],
  ],
  Intel: [
    [
      "Lip-Bu Tan",
      "https://www.intel.com/content/www/us/en/corporate/biography/lip-bu-tan.html",
    ],
  ],
  OpenAI: [
    [
      "Sam Altman",
      "https://openai.com/index/sam-altman-returns-as-ceo-openai-has-a-new-initial-board/",
    ],
  ],
  Anthropic: [
    [
      "Dario Amodei",
      "https://investor.anthropic.com/leadership-governance/co-founders-executives/default.aspx",
    ],
  ],
  Microsoft: [["Satya Nadella", "https://news.microsoft.com/Leadership/"]],
  NVIDIA: [["Jensen Huang", "https://nvidianews.nvidia.com/bios/jensen-huang"]],
  Meta: [
    [
      "Mark Zuckerberg",
      "https://investor.atmeta.com/leadership-and-governance/default.aspx",
    ],
  ],
  a16z: [
    ["Marc Andreessen", "https://a16z.com/author/marc-andreessen/"],
    ["Ben Horowitz", "https://a16z.com/author/ben-horowitz/"],
  ],
};
function head(name) {
  return `<img src="assets/leaders/${name.replaceAll(" ", "_")}.jpg" alt="">`;
}
export function leadership(
  p,
  { t, orgs, dollars, committeeLink, pacIds, external, locale },
) {
  const related = orgs.filter((k) => +p[k + "Individual"] || +p[k + "PAC"]);
  const rows = related
    .map((org, index) => {
      const leaders = firms[org]
        .map(
          ([name, url]) =>
            `<a class="head" target="_blank" href="${url}">${head(name)}<span>${name} ↗<small>${org === "a16z" ? t("cofounder") : "CEO"}</small></span></a>`,
        )
        .join("");
      const individual = +p[org + "Individual"],
        pac = +p[org + "PAC"];
      return `<div class="branch" style="--step:${index}"><div class="heads">${leaders}</div><div class="firm">${companyMark(org)}<strong>${org}</strong></div><div class="streams">
  ${individual ? `<div class="stream employee"><span>${t("individuals")}<small>${t("employer")}</small></span><b>${dollars(individual)}</b></div>` : ""}
  ${pac ? `<div class="stream"><span>${committeeLink(pacIds[org], "PAC")}<small>${pacIds[org]}</small></span><b>${dollars(pac)}</b></div>` : ""}</div></div>`;
    })
    .join("");
  const events = [];
  const offset = orgs.filter(
    (org) => !related.includes(org) && p.entries.some((row) => row[1] === org),
  );
  for (const org of offset) {
    const entries = p.entries
      .filter((row) => row[1] === org)
      .map((row) => row[2] + " " + dollars(+row[3]))
      .join(" · ");
    events.push(
      `<div class="event">${org} · ${t("zeroNet")} · ${entries}</div>`,
    );
  }
  function event(name, url, title, text) {
    events.push(
      `<div class="event">${head(name)}<div><a href="${url}" target="_blank">${name} · ${title} ↗</a><p>${text}</p></div></div>`,
    );
  }
  if (p.CandidateID.startsWith("S") && p.Group === "Comparison")
    event(
      "Jensen Huang",
      "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls/",
      "2026-12-03",
      t("hearing"),
    );
  if (["H4MI04126", "H6FL18097"].includes(p.CandidateID))
    event(
      "Jensen Huang",
      "https://chinaselectcommittee.house.gov/media/press-releases/chairmen-moolenaar-and-mast-release-complete-transcript-of-jensen-huang-transcribed-interview",
      "2026-12-04",
      t("transcript"),
    );
  if (p.CandidateID === "S4AR00103")
    events.push(
      `<div class="event">${head("Marc Andreessen")}${head("Ben Horowitz")}<div>${committeeLink("C00774703", "Cotton Majority Committee")}<p>${t("joint")} <a href="data/open-network.csv">FEC ↗</a></p></div></div>`,
    );
  for (const path of external.paths) {
    const ad = path.ads.find((a) => a.id === p.CandidateID);
    if (ad)
      events.push(
        `<div class="event"><div>${t("supportAd")} · ${committeeLink(path.id, path.name)} · ${Number(ad.usd).toLocaleString(locale, { style: "currency", currency: "USD" })}<p>${t("warning")} <a href="data/open-spending.csv">FEC ↗</a></p></div></div>`,
      );
  }
  return {
    rows:
      rows || `<p class="empty">${t(offset.length ? "zeroNet" : "noPath")}</p>`,
    events: events.join(""),
  };
}

export function drawConnections(dialog) {
  const graph = dialog.querySelector(".graph");
  const svg = graph.querySelector("svg");
  const target = graph.querySelector(".profile");
  let previous = "";
  function draw() {
    const box = svg.getBoundingClientRect(),
      dest = target.getBoundingClientRect();
    if (!box.width) return;
    const mobile = matchMedia("(max-width:800px)").matches;
    const tx = mobile ? dest.right - box.left : dest.left - box.left,
      ty = dest.top - box.top + dest.height / 2;
    const markup = Array.from(graph.querySelectorAll(".stream"))
      .map((el, i) => {
        const rect = el.getBoundingClientRect();
        const x = rect.right - box.left,
          y = rect.top - box.top + rect.height / 2;
        const mid = mobile ? box.width - 3 - (i % 4) * 4 : (tx + x) / 2;
        const d = mobile
          ? `M${x},${y} H${mid - 6} Q${mid},${y} ${mid},${y - 6} V${ty + 6} Q${mid},${ty} ${mid - 6},${ty} H${tx}`
          : `M${x},${y} C${mid},${y} ${mid},${ty} ${tx},${ty}`;
        const step = el.closest(".branch").style.getPropertyValue("--step");
        return `<g data-step="${step}" style="--step:${step}"><path pathLength="1" d="${d}"/><circle cx="${x}" cy="${y}" r="3"/><path class="spark" pathLength="1" d="${d}"/></g>`;
      })
      .join("");
    if (markup !== previous) {
      svg.innerHTML = markup;
      previous = markup;
    }
  }
  graph.querySelectorAll(".branch").forEach((branch, i) => {
    const highlight = (on) =>
      svg
        .querySelectorAll(`g[data-step="${i}"]`)
        .forEach((g) => g.classList.toggle("lit", on));
    branch.onpointerenter = branch.onfocusin = () => highlight(true);
    branch.onpointerleave = branch.onfocusout = () => highlight(false);
  });
  const observer = new ResizeObserver(draw);
  observer.observe(graph);
  observer.observe(target);
  dialog.addEventListener("close", () => observer.disconnect(), { once: true });
  draw();
}
