import { elevate } from "./lift.js?v=1212e";
import { setupBrief } from "./brief.js?v=1212g";
import { district, activityChart } from "./district.js";
import { policy } from "./policy.js?v=1212e";
import { companyMark, connectMarks } from "./marks.js?v=1212g";
import { profileRoutes } from "./routes.js?v=1212d";
import { leadership, drawConnections } from "./leaders.js?v=1212g";
import { i18n } from "./lingui.js?v=1212e";
const t = (id, values) => i18n._(id, values);
const label = (k) => (k === companies[0] ? t("all") : k);
const date = (value) =>
  new Intl.DateTimeFormat(i18n.locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
import { mapCamera, switchMotion } from "./motion.js";
const $ = (id) => document.getElementById(id);
const [people, external, bills, statements] = await Promise.all(
  ["people.json", "network.json", "bills.json", "statements.json"].map((url) =>
    fetch(url + "?v=1212g").then((r) => r.json()),
  ),
);
const companies = [
  "All sources",
  "Anthropic",
  "a16z",
  "Microsoft",
  "Meta",
  "NVIDIA",
  "OpenAI",
  "Google",
  "Amazon",
  "SpaceX",
  "AMD",
  "Intel",
];
const dollars = (n) =>
  n.toLocaleString(i18n.locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
let source = companies[0];
const featured = [
  "Moolenaar",
  "Gottheimer",
  "Rounds",
  "Cotton",
  "Warner",
  "Mast",
];
const amount = (p, s = source) =>
  s === companies[0]
    ? companies.slice(1).reduce((n, k) => n + amount(p, k), 0)
    : Number(p[s + "Individual"] || 0) + Number(p[s + "PAC"] || 0);
const photo = (p) =>
  '<img src="assets/portraits/' + p.Bioguide + '.jpg" alt="">';
const party = (p) => p.Party[0] + " · " + p.State;
const dialog = document.createElement("dialog");
document.body.append(dialog);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const flyMarks = connectMarks(dialog, $("sources"), reduced);
let origin = null,
  releaseLift;
function openFrom(person, button) {
  const rect = button.querySelector("img")?.getBoundingClientRect();
  origin = rect;
  try {
    detail(person);
  } finally {
    origin = null;
  }
}
function clearLift() {
  releaseLift?.();
  releaseLift = null;
  dialog.classList.remove("lifting");
}
dialog.addEventListener("close", () => {
  if (!dialog.open) clearLift();
});
reduced.addEventListener("change", clearLift);
function modal(content) {
  clearLift();
  const incoming = !dialog.open && !firstLoad;

  const profile = content.includes('class="profile"');

  dialog.classList.toggle("card", profile);
  dialog.style.transform = "";
  dialog.innerHTML =
    '<button id="close" aria-label="' + t("close") + '">×</button>' + content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  if (profile) {
    $("close").focus({ preventScroll: true });
    $("close").textContent = "← " + t("backMap");
    drawConnections(dialog);
    flyMarks(incoming || !!origin);
    if (origin && !reduced.matches) {
      dialog.classList.add("lifting");
      releaseLift = elevate(dialog, origin, reduced);
    }
    $("copyProfile").onclick = async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        $("copyProfile").textContent = t("copied");
      } catch {
        window.prompt(t("profileUrl"), location.href);
      }
    };
  }
  $("close").onclick = () => dialog.close();
}
dialog.onclick = (e) => {
  if (
    e.target === dialog &&
    (e.clientX < dialog.offsetLeft ||
      e.clientX > dialog.offsetLeft + dialog.offsetWidth)
  )
    dialog.close();
};
function showProfile(p) {
  let entries = p.entries.filter(
    (x) => source === companies[0] || source === x[1],
  );
  const role =
    {
      TRACE:
        "TRACE Act · " + t(p.Member.includes("Josh") ? "sponsor" : "cosponsor"),
      Y: "H.R. 10152 · " + t("yes"),
      N: "H.R. 10152 · " + t("no"),
      Senate: t("companion"),
    }[p.Group] || t("comparison");
  const rows = companies
    .slice(1)
    .filter((k) => source === companies[0] || k === source)
    .map(
      (k) =>
        `<div class="row"><span>${k}</span><span>${dollars(+p[k + "Individual"])}</span><span>${p[k + "PAC"] != null ? dollars(+p[k + "PAC"]) : "—"}</span></div>`,
    )
    .join("");
  const records = entries
    .map(
      ([day, org, ch, sum, file]) =>
        `<p>${date(day)} · ${org} · ${ch === "Individual" ? t("individual") : ch} · ${dollars(+sum)}<br><a target="_blank" href="https://www.fec.gov/data/receipts/?committee_id=${p.CommitteeID}&amp;two_year_transaction_period=2026&amp;min_date=${day}&amp;max_date=${day}">${t("fec")} ${file} ↗</a></p>`,
    )
    .join("");
  const graph = leadership(p, {
    t,
    orgs: visibleSources(),
    dollars,
    committeeLink,
    pacIds,
    external,
    locale: i18n.locale,
  });
  const record = policy(
    p,
    bills[p.Bioguide],
    statements[p.Bioguide],
    t,
    date,
    role,
  );
  modal(`<div class="profilePage">
  <div class="profileBar"><small>Open Legislation / ${label(source)}</small><button id="copyProfile">${t("profileUrl")} ↗</button></div>
  <button id="moneyJump" aria-label="${t("funding")} · ${dollars(amount(p))}">${visibleSources()
    .filter((k) => amount(p, k) !== 0)
    .map(companyMark)
    .join("")}<b>${dollars(amount(p))} ↓</b></button>
  ${record.top}<div class="profileColumns"><div class="finance">
  <h2 class="financeTitle">${t("people")}</h2><p>${t("context")}</p>
  <div class="graph"><svg aria-hidden="true"></svg>
    <div class="branchesList">${graph.rows}</div>
    <div class="profile">${photo(p)}<small>${t(p.CandidateID[0] === "S" ? "senate" : "house")} · ${party(p)}</small>
    <h2>${p.Member}</h2><p>${role}</p><b>${dollars(amount(p))}</b>
    <small>${label(source)} · ${t("bulk")}</small>
    <p>${committeeLink(p.CommitteeID, p.CommitteeID)}<br>${t("period", { start: date("2025-01-01"), end: date(p.Before) })}</p></div>
  </div>
  ${activityChart(entries, p.Before, dollars, i18n.locale, t)}
  <div class="eventList">${graph.events}</div>
  <div class="receipts"><div><h2>${t("committee")}</h2>
  <div class="row labels"><span>${t("source")}</span><span>${t("individuals")}</span><span>PAC</span></div>
  ${rows}</div><div><p>${t("channels")} ${t("note")}</p>
  <details><summary>${t("filings")} (${entries.length})</summary>${records}</details>
  <p><a href="report.html" target="_blank">${t("read")} ↗</a> · <a href="assets/leaders/CREDITS.md" target="_blank">${t("photos")} ↗</a></p></div></div>${record.bills}</div>${record.bio}</div></div>`);
  district(dialog, p, bills[p.Bioguide].district).catch(console.warn);
  $("moneyJump").onclick = () => {
    dialog.querySelector(".finance").scrollIntoView({
      block: "start",
      behavior: reduced.matches ? "instant" : "smooth",
    });
  };
  $("billJump").onclick = () => {
    const list = $("billList").querySelector("details");
    list.open = true;
    list.querySelector("summary").focus({ preventScroll: true });
    $("billList").scrollIntoView({
      block: "start",
      behavior: reduced.matches ? "instant" : "smooth",
    });
  };
}
function directory() {
  modal(
    `<small>${t("legislators")} / ${label(source)}</small><h2>${t("find")}</h2><input id="query" type="search" aria-label="${t("byName")}" placeholder="${t("placeholder")}"><div id="list"></div>`,
  );
  const show = () => {
    let q = $("query").value.trim().toLowerCase();
    let rows = people
      .filter(
        (p) =>
          p.Member.toLowerCase().includes(q) || p.State.toLowerCase() === q,
      )
      .sort((a, b) => amount(b) - amount(a));
    $("list").innerHTML =
      rows
        .map(
          (p) =>
            '<button class="person">' +
            photo(p) +
            p.Member +
            " <small>" +
            party(p) +
            "</small><b>" +
            dollars(amount(p)) +
            "</b></button>",
        )
        .join("") || `<p>${t("none")}</p>`;
    Array.from($("list").children).forEach(
      (b, i) => (b.onclick = () => rows[i] && openFrom(rows[i], b)),
    );
  };
  $("query").oninput = show;
  show();
  $("query").focus();
}
$("search").onclick = $("directory").onclick = directory;
document.onkeydown = (e) => {
  if (e.key === "Escape" && !dialog.open && !$("brief").hidden) closeBrief();
  if (e.key === "/" && !dialog.open) {
    e.preventDefault();
    directory();
  }
};
$("method").onclick = () =>
  modal(`<small>${date("2026-12-12")}</small><h2>${t("how")}</h2>
 ${["zoomHelp", "lines", "channels", "money", "scope"].map((key) => "<p>" + t(key) + "</p>").join("")}
 <p><a href="report.html" target="_blank">${t("research")} ↗</a> · <a href="data/open-receipts.csv">${t("download")}</a></p>
 <p>${t("credits", { model: '<a href="https://factory.railisland.com/model/proc-building-us-capitol/" target="_blank">Rail Island</a>', photos: '<a href="https://github.com/unitedstates/images" target="_blank">United States Project</a>' })}</p>`);
$("map").innerHTML =
  '<div id="viewport" tabindex="0" aria-label="Map. Use plus and minus to zoom, arrow keys to pan and zero to reset."><div id="network"><svg id="edges" viewBox="0 0 1000 800" preserveAspectRatio="none"></svg><div id="building" title="Drag to rotate · Double-click to reset" tabindex="0" role="img" aria-label="Capitol. Use arrow keys to rotate."></div><div id="nodes"></div></div></div><div class="bottom"><div class="legend"><i></i>Republican<i></i>Democrat</div><div id="camera" role="group" aria-label="Map zoom"><button aria-label="Zoom out" title="Zoom out (−)">−</button><button aria-label="Reset zoom" title="Reset zoom (0)">100%</button><button aria-label="Zoom in" title="Zoom in (+)">+</button></div><a href="#roster" id="jump"></a></div>';
mapCamera($("viewport"), $("network"), $("camera"), reduced);
import("./scene.js?v=1212d").catch(console.warn);
const narrow = matchMedia("(max-width:760px)");
const compact = matchMedia("(max-width:1160px)");
function positions() {
  const cols = narrow.matches
    ? 3
    : compact.matches || (!$("brief").hidden && innerWidth < 1590)
      ? 4
      : 5;
  const row = (y) =>
    Array.from({ length: cols }, (_, i) => [((i + 0.5) * 100) / cols, y]);
  const sides = narrow.matches
    ? [
        [15, 48],
        [85, 48],
      ]
    : [
        [11, 36],
        [89, 36],
        [11, 61],
        [89, 61],
      ];
  return [...row(13), ...sides, ...row(84)];
}
function portrait(p, pos) {
  const place = pos ? `style="left:${pos[0]}%;top:${pos[1]}%"` : "";
  return `<button data-id="${p.CandidateID}" class="node ${p.Party}" ${place}><span class="halo">${photo(p)}</span><span class="name">${p.Member}</span>${pos ? "" : "<small>" + party(p) + "</small>"}<span class="money">${amount(p) ? dollars(amount(p)) : t(p.entries.some((e) => visibleSources().includes(e[1])) ? "zeroNet" : "none")}</span></button>`;
}
const traces = document.createElementNS("http://www.w3.org/2000/svg", "svg");
traces.id = "traces";
traces.setAttribute("aria-hidden", "true");
document.querySelector("main").prepend(traces);
function trace(person, node) {
  traces.replaceChildren();
  if (!person || narrow.matches) return;
  const box = traces.getBoundingClientRect();
  const rect = node.querySelector(".halo").getBoundingClientRect();
  const end = rect.left - box.left + rect.width / 2;
  const y = rect.top - box.top + rect.height / 2;
  const lines = [];
  for (const org of visibleSources()) {
    const sourceBox =
      $("sources").children[companies.indexOf(org)].getBoundingClientRect();
    const start = sourceBox.right - box.left;
    const sy = sourceBox.top - box.top + sourceBox.height / 2;
    for (const type of ["Individual", "PAC"]) {
      if (!+person[org + type]) continue;
      const offset = type === "PAC" ? 5 : -5;
      lines.push(
        `<path class="${type}" d="M${start},${sy + offset} C${start + 60},${sy + offset} ${end - 90},${y + offset * 6} ${end},${y}"/><circle cx="${start}" cy="${sy + offset}" r="3"/>`,
      );
    }
  }
  traces.innerHTML = lines.join("");
}
window.addEventListener("resize", () => trace());
new MutationObserver(() => trace()).observe($("network"), {
  attributes: true,
  attributeFilter: ["style"],
});
let briefClosed = false;
function closeBrief() {
  briefClosed = true;
  updateBrief(null);
  trace();
  renderMap();
  $("sources")
    .querySelector('[aria-pressed="true"]')
    .focus({ preventScroll: true });
}
const updateBrief = setupBrief($("brief"), {
  t,
  people,
  bills,
  statements,
  amount,
  dollars,
  date,
  open: openFrom,
  close: closeBrief,
});
function render() {
  trace();
  ads();
  updateBrief(!briefClosed && source !== companies[0] ? source : null);
  renderMap();
}
function renderMap() {
  const pool = people.slice().sort((a, b) => amount(b) - amount(a));
  const first =
    source === companies[0]
      ? featured.map((n) => people.find((p) => p.Member.endsWith(n)))
      : [];
  const sorted = first.concat(pool.filter((p) => !first.includes(p)));
  const pos = positions();
  const top = sorted.slice(0, pos.length),
    rest = sorted.slice(pos.length);
  $("sources").innerHTML = companies
    .map(
      (k, i) =>
        "<button " +
        (i
          ? 'aria-controls="brief" aria-expanded="' +
            (source === k && !$("brief").hidden) +
            '" '
          : "") +
        'aria-pressed="' +
        (source === k) +
        '">' +
        companyMark(k) +
        label(k) +
        '<span class="amt">' +
        dollars(people.reduce((n, p) => n + amount(p, k), 0)) +
        "</span></button>",
    )
    .join("");
  Array.from($("sources").children).forEach(
    (b, i) =>
      (b.onclick = () => {
        if (source === companies[i] && (!i || !briefClosed)) return;
        briefClosed = false;
        const play = reduced.matches ? null : switchMotion($("network"));
        source = companies[i];
        const url = new URL(location.href);
        if (i) url.searchParams.set("source", source);
        else url.searchParams.delete("source");
        history.replaceState(null, "", url);
        render();
        play?.();
        const selected = $("sources").children[i];
        selected.focus({ preventScroll: true });
        if (narrow.matches)
          selected.scrollIntoView({ block: "nearest", inline: "nearest" });
      }),
  );
  $("nodes").innerHTML = top.map((p, i) => portrait(p, pos[i])).join("");
  $("edges").innerHTML = top
    .map((p, i) => {
      if (!amount(p)) return "<g></g>";
      const x = pos[i][0] * 10,
        y = pos[i][1] * 8;
      const types = ["Individual", "PAC"].filter((type) =>
        visibleSources().some((k) => Number(p[k + type] || 0) !== 0),
      );
      const paths = types
        .map((type, j) => {
          const bend = types.length === 1 ? 0 : j ? 28 : -28;
          const path = `M500,390 Q${500 + (x - 500) * 0.78 + bend},${390 + (y - 390) * 0.28 + bend} ${x},${y}`;
          return `<path class="${type}" d="${path}"/><circle r="2.5" fill="#ffe3a1"><animateMotion dur="${4 + (i % 5) + j}s" repeatCount="indefinite" path="${path}"/></circle>`;
        })
        .join("");
      return `<g>${paths}</g>`;
    })
    .join("");
  $("jump").href = location.search + "#roster";
  $("jump").textContent = t("jump", { count: rest.length }) + " ↓";
  $("count").textContent =
    label(source) +
    " · " +
    t("matches", {
      matched: pool.filter((p) => amount(p) !== 0).length,
      total: people.length,
    });
  $("grid").innerHTML = rest.map((p) => portrait(p)).join("");
  document.querySelectorAll(".node").forEach((b, i) => {
    b.onclick = () => {
      b.focus({ preventScroll: true });
      openFrom(sorted[i], b);
    };
    if (i >= top.length) return;
    const highlight = (active) => {
      trace(active ? sorted[i] : null, b);
      $("edges").children[i].classList.toggle("on", active);
      Array.from($("sources").children).forEach((button, j) => {
        const k = companies[j];
        button.classList.toggle(
          "linked",
          active &&
            j > 0 &&
            visibleSources().includes(k) &&
            amount(sorted[i], k) !== 0,
        );
      });
    };
    b.onmouseenter = b.onfocus = () => highlight(true);
    b.onmouseleave = b.onblur = () => highlight(false);
  });
}

const pacIds = {
  Microsoft: "C00227546",
  Meta: "C00502906",
  NVIDIA: "C00960070",
  Google: "C00428623",
  Anthropic: "C00946111",
  Amazon: "C00360354",
  SpaceX: "C00411116",
  AMD: "C00404483",
  Intel: "C00125641",
};
const committeeLink = (id, name) =>
  `<a href="https://www.fec.gov/data/committee/${id}/?cycle=2026" target="_blank">${name} ↗</a>`;
const visibleSources = () =>
  source === companies[0] ? companies.slice(1) : [source];
function ads() {
  const panel = $("outside");
  panel.hidden =
    source !== companies[0] && source !== "a16z" && source !== "OpenAI";
  panel.innerHTML = `<small>2025–26 · USD · FEC</small><h2>${t("ads")}</h2><p>${t("warning")}</p>
 ${source === "OpenAI" ? "" : `<div class="chain">A16Z Capital Management LLC <i></i> ${dollars(external.funding)} → ${committeeLink("C00916114", "Leading the Future")}</div>`}
 ${source === "a16z" ? "" : `<div class="chain">Greg &amp; Anna Brockman · 2025-09-12 <i></i> ${dollars(external.brockmans)} → ${committeeLink("C00916114", "Leading the Future")}</div>`}
 <div class="branches">${external.paths
   .map(
     (
       path,
     ) => `<div><div class="chain">Leading the Future <i></i> ${dollars(path.usd)} → ${committeeLink(path.id, path.name)}</div>
 ${path.ads
   .map((ad) => {
     const p = people.find((person) => person.CandidateID === ad.id);
     return `<button class="ad" data-person="${ad.id}">${photo(p)}${p.Member}<i></i>${Number(ad.usd).toLocaleString(i18n.locale, { style: "currency", currency: "USD" })}</button>`;
   })
   .join("")}</div>`,
   )
   .join("")}</div>
 <a href="data/open-network.csv">${t("transfers")} · CSV</a>　<a href="data/open-spending.csv">${t("adFiles")} · CSV</a>`;
  panel.querySelectorAll(".ad").forEach(
    (b) =>
      (b.onclick = () =>
        openFrom(
          people.find((p) => p.CandidateID === b.dataset.person),
          b,
        )),
  );
}
function activate(locale) {
  if (!Array.from($("language").options).some((o) => o.value === locale))
    locale = "en";
  i18n.activate(locale);
  document.documentElement.lang = locale;
  $("language").value = locale;
  const text = (selector, key) =>
    (document.querySelector(selector).textContent = t(key));
  text("#directory", "directory");
  text("#method", "method");
  text("#search span", "search");
  text(".lede", "lede");
  text(".label", "funding");
  text("#roster h2", "more");
  document.querySelector(".eyebrow").textContent = "2025–26 / " + t("finance");
  document.querySelector("h1").innerHTML =
    t("title") + "<br><em>" + t("em") + "</em>";
  document.querySelector(".legend").innerHTML =
    "<i></i>" + t("rep") + "<i></i>" + t("dem");
  for (const [id, key] of Object.entries({
    language: "language",
    map: "network",
    viewport: "mapHelp",
    building: "capitol",
    camera: "zoom",
    search: "search",
  }))
    $(id).setAttribute("aria-label", t(key));
  $("building").title = t("rotate");
  Array.from($("camera").children).forEach((b, i) => {
    const name = t(["out", "reset", "in"][i]);
    b.setAttribute("aria-label", name);
    b.title = name + " (" + ["−", "0", "+"][i] + ")";
  });
  $("key").innerHTML = `<i></i>${t("employer")}<i></i>PAC`;
  render();
}
$("language").onchange = (e) => {
  const locale = e.target.value;
  const url = new URL(location.href);
  url.searchParams.set("lang", locale);
  history.replaceState(null, "", url);
  try {
    localStorage.setItem("language", locale);
  } catch {}
  activate(locale);
};
let initial = new URLSearchParams(location.search).get("lang");
try {
  initial ||= localStorage.getItem("language");
} catch {}
const selectedSource = new URLSearchParams(location.search).get("source");
if (companies.includes(selectedSource)) source = selectedSource;
activate(initial || "en");

narrow.onchange = compact.onchange = render;
matchMedia("(max-width:1589px)").onchange = renderMap;
let firstLoad = true;
const detail = profileRoutes({
  people,
  dialog,
  show: showProfile,
  locale: () => i18n.locale,
  source: () => source,
  selectSource: (name) => {
    source = companies.includes(name) ? name : companies[0];
    render();
  },
});

firstLoad = false;
