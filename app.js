import { i18n } from "./lingui.js";
const t = (id, values) => i18n._(id, values);
const label = (k) => (k === companies[0] ? t("all") : k);
const date = (value) =>
  new Intl.DateTimeFormat(i18n.locale, {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
import { mapCamera, switchMotion } from "./motion.js";
const $ = (id) => document.getElementById(id);
const [people, external] = await Promise.all(
  ["people.json", "network.json"].map((url) =>
    fetch(url).then((r) => r.json()),
  ),
);
const companies = [
  "All sources",
  "Anthropic",
  "a16z",
  "Microsoft",
  "Meta",
  "NVIDIA",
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
function modal(content) {
  const profile = content.includes('class="profile"');
  const origin = document.activeElement.getBoundingClientRect();
  dialog.classList.toggle("card", profile);
  dialog.style.transform = "";
  dialog.innerHTML =
    '<button id="close" aria-label="' + t("close") + '">×</button>' + content;
  if (!dialog.open) dialog.showModal();
  if (profile && !reduced.matches) {
    const x = origin.left + origin.width / 2 - innerWidth / 2;
    const y = origin.top + origin.height / 2 - innerHeight / 2;
    dialog.animate(
      [
        {
          opacity: 0,
          transform: `perspective(1150px) translate3d(${x}px,${y}px,-320px) rotateY(${x < 0 ? 68 : -68}deg) rotateX(18deg) scale(.32)`,
        },
        {
          opacity: 1,
          transform:
            "perspective(1150px) translateZ(20px) rotateY(-3deg) rotateX(-2deg)",
          offset: 0.78,
        },
        { transform: "perspective(1150px) translateZ(0)" },
      ],
      { duration: 490, easing: "cubic-bezier(.2,.72,.25,1)" },
    );
  }

  dialog.scrollTop = 0;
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
function detail(p) {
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
  modal(`<div class="profile">${photo(p)}<div><small>${t(p.CandidateID[0] === "S" ? "senate" : "house")} / ${party(p)}</small><h2>${p.Member}</h2></div></div>
  <p>${role}</p><small>${label(source)} / ${t("bulk")}</small><h2>${dollars(amount(p))}</h2>
  <p>${t("committee")} · <a target="_blank" href="https://www.fec.gov/data/committee/${p.CommitteeID}/?cycle=2026">${p.CommitteeID} ↗</a><br>
  ${t("period", { start: date("2025-01-01"), end: date(p.Before) })}</p>
  <div class="row labels"><span>${t("source")}</span><span>${t("individuals")}</span><span>PAC</span></div>
  ${rows}<p>${t("note")}</p><details><summary>${t("filings")} (${entries.length})</summary>${records}</details>
  ${connections(p)}
  <p><a href="report.html" target="_blank">${t("read")} ↗</a></p>`);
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
      (b, i) => (b.onclick = () => rows[i] && detail(rows[i])),
    );
  };
  $("query").oninput = show;
  show();
  $("query").focus();
}
$("search").onclick = $("directory").onclick = directory;
document.onkeydown = (e) => {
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
import("./scene.js").catch(console.warn);
const marks = [
  '<span class="all">✧</span>',
  '<img src="assets/icons/anthropic.svg">',
  "<strong>a16z</strong>",
  '<span class="ms"></span>',
  '<img src="assets/icons/meta.svg">',
  '<img src="assets/icons/nvidia.svg">',
];
dialog.onpointermove = (e) => {
  if (
    e.pointerType !== "mouse" ||
    reduced.matches ||
    !dialog.classList.contains("card")
  )
    return;
  const box = dialog.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width,
    y = (e.clientY - box.top) / box.height;
  if (x < 0 || x > 1 || y < 0 || y > 1) {
    dialog.style.transform = "";
    return;
  }
  dialog.style.transform = `perspective(1250px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  dialog.style.setProperty("--light", x * 100 + "%");
};
dialog.onkeydown = () => {
  dialog.style.transform = "";
  dialog.style.setProperty("--light", "50%");
};
dialog.onpointerleave = () => (dialog.style.transform = "");
const narrow = matchMedia("(max-width:760px)");
const compact = matchMedia("(max-width:1160px)");
function positions() {
  const cols = narrow.matches ? 3 : compact.matches ? 4 : 5;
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
  return `<button data-id="${p.CandidateID}" class="node ${p.Party}" ${place}><span class="halo">${photo(p)}</span><span class="name">${p.Member}</span>${pos ? "" : "<small>" + party(p) + "</small>"}<span class="money">${amount(p) ? dollars(amount(p)) : t("none")}</span></button>`;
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
function render() {
  trace();
  ads();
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
        '<button aria-pressed="' +
        (source === k) +
        '"><span class="logo" aria-hidden="true">' +
        marks[i] +
        "</span>" +
        label(k) +
        '<span class="amt">' +
        dollars(people.reduce((n, p) => n + amount(p, k), 0)) +
        "</span></button>",
    )
    .join("");
  Array.from($("sources").children).forEach(
    (b, i) =>
      (b.onclick = () => {
        if (source === companies[i]) return;
        const play = reduced.matches ? null : switchMotion($("network"));
        source = companies[i];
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
        visibleSources().some((k) => +p[k + type] > 0),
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
  $("jump").textContent = t("jump", { count: rest.length }) + " ↓";
  $("count").textContent =
    label(source) +
    " · " +
    t("matches", {
      matched: pool.filter((p) => amount(p) > 0).length,
      total: people.length,
    });
  $("grid").innerHTML = rest.map((p) => portrait(p)).join("");
  document.querySelectorAll(".node").forEach((b, i) => {
    b.onclick = () => {
      b.focus({ preventScroll: true });
      detail(sorted[i]);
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
            amount(sorted[i], k) > 0,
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
  Anthropic: "C00946111",
};
const committeeLink = (id, name) =>
  `<a href="https://www.fec.gov/data/committee/${id}/?cycle=2026" target="_blank">${name} ↗</a>`;
const visibleSources = () =>
  source === companies[0] ? companies.slice(1) : [source];
function connections(p) {
  const paths = visibleSources()
    .flatMap((org) =>
      ["Individual", "PAC"].map((type) => {
        const value = +p[org + type];
        if (!value) return "";
        const individual = type === "Individual";
        return `<div class="linkRow ${individual ? "indirect" : ""}"><span>${individual ? org : committeeLink(pacIds[org], org + " PAC")}<br><small>${individual ? t("employer") : pacIds[org]}</small></span><i></i><span>${individual ? t("individuals") : "PAC"}<br>${dollars(value)}</span><i class="paid"></i><strong>${p.Member}</strong></div>`;
      }),
    )
    .join("");
  return paths
    ? `<div class="links"><p>${t("channels")}</p>${paths}</div>`
    : "";
}
function ads() {
  const panel = $("outside");
  panel.hidden = source !== companies[0] && source !== "a16z";
  panel.innerHTML = `<small>2025–26 · USD · FEC</small><h2>${t("ads")}</h2><p>${t("warning")}</p>
 <div class="chain">A16Z Capital Management LLC <i></i> ${dollars(external.funding)} → ${committeeLink("C00916114", "Leading the Future")}</div>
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
  panel
    .querySelectorAll(".ad")
    .forEach(
      (b) =>
        (b.onclick = () =>
          detail(people.find((p) => p.CandidateID === b.dataset.person))),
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
activate(initial || "en");

narrow.onchange = compact.onchange = render;
