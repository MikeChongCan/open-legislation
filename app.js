import { mapCamera, switchMotion } from "./motion.js";
const $ = (id) => document.getElementById(id);
const people = await fetch("people.json").then((r) => r.json());
const companies = [
  "All sources",
  "Anthropic",
  "a16z",
  "Microsoft",
  "Meta",
  "NVIDIA",
];
const dollars = (n) =>
  n.toLocaleString("en-US", {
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
    '<button id="close" aria-label="Close">×</button>' + content;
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
  modal(
    '<div class="profile">' +
      photo(p) +
      "<div><small>" +
      (p.CandidateID[0] === "S" ? "SENATE" : "HOUSE") +
      " / " +
      party(p) +
      "</small><h2>" +
      p.Member +
      "</h2></div></div><p>" +
      ({
        TRACE:
          "TRACE Act · " +
          (p.Member.includes("Josh") ? "Sponsor" : "Original cosponsor"),
        Y: "H.R. 10152 · Committee vote in favor",
        N: "H.R. 10152 · Committee vote against",
        Senate: "Senate open-model companion · Sponsor",
      }[p.Group] || "Congressional oversight comparison") +
      "</p><small>" +
      source +
      " / BULK RECORDS</small><h2>" +
      dollars(amount(p)) +
      '</h2><p>Principal campaign committee · <a target="_blank" href="https://www.fec.gov/data/committee/' +
      p.CommitteeID +
      '/?cycle=2026">' +
      p.CommitteeID +
      " ↗</a><br>From Jan 1, 2025 to before " +
      p.Before +
      '.</p><div class="row labels"><span>Source</span><span>Individuals</span><span>PAC</span></div>' +
      companies
        .slice(1)
        .filter((k) => source === companies[0] || k === source)
        .map(
          (k) =>
            '<div class="row"><span>' +
            k +
            "</span><span>" +
            dollars(+p[k + "Individual"]) +
            "</span><span>" +
            (p[k + "PAC"] != null ? dollars(+p[k + "PAC"]) : "—") +
            "</span></div>",
        )
        .join("") +
      "<p>Individuals are grouped by reported employer. A dash marks an untracked PAC. Zero means no match. Supplemental filings and outside spending are excluded.</p><details><summary>Filing records (" +
      entries.length +
      ")</summary>" +
      entries
        .map(
          ([day, org, ch, sum, file]) =>
            "<p>" +
            day +
            " · " +
            org +
            " · " +
            ch +
            " · " +
            dollars(+sum) +
            "<br>FEC filing " +
            file +
            "</p>",
        )
        .join("") +
      '</details><p><a href="report.html" target="_blank">Read full investigation ↗</a></p>',
  );
}
function directory() {
  modal(
    "<small>77 LEGISLATORS / " +
      source +
      '</small><h2>Find a legislator</h2><input id="query" type="search" aria-label="Search by name or state" placeholder="Name or state abbreviation"><div id="list"></div>',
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
        .join("") || "<p>No matches.</p>";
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
  modal(
    '<small>DECEMBER 12, 2026</small><h2>How to read this map</h2><p>Use + and − to zoom the network or hold Alt and scroll. Drag to pan when zoomed in. Select the percentage to reset zoom. At 100%, drag the Capitol to rotate it.</p><p>Each portrait connects a campaign to the selected sources. Gold lines represent matched records. Placement is illustrative. Red and blue indicate party.</p><p>Amounts in USD combine individual donations grouped by self-reported employer and tracked PAC payments. No line implies a vote was purchased.</p><p>The sample covers 77 principal committees from January 1, 2025. Each profile shows its cutoff. Totals use the December 6 bulk snapshot. Later supplements, joint fundraising and independent ads are separate in the full report.</p><p><a href="report.html" target="_blank">Research and sources ↗</a> · <a href="data/open-receipts.csv">Download ledger</a></p><p>Capitol model by <a href="https://factory.railisland.com/model/proc-building-us-capitol/" target="_blank">Rail Island</a> (CC0). Public portraits from <a href="https://github.com/unitedstates/images" target="_blank">United States Project</a>. Street geometry from DC GIS. Logos via Simple Icons.</p>',
  );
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
  return `<button data-id="${p.CandidateID}" class="node ${p.Party}" ${place}><span class="halo">${photo(p)}</span><span class="name">${p.Member}</span>${pos ? "" : "<small>" + party(p) + "</small>"}<span class="money">${amount(p) ? dollars(amount(p)) : "No match"}</span></button>`;
}
function render() {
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
        k +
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
      const path = `M500,390 Q${500 + (x - 500) * 0.78},${390 + (y - 390) * 0.28} ${x},${y}`;
      return `<g><path d="${path}"/><circle r="3" fill="#ffe3a1"><animateMotion dur="${4 + (i % 5)}s" repeatCount="indefinite" path="${path}"/></circle></g>`;
    })
    .join("");
  $("jump").textContent = `View ${rest.length} more ↓`;
  $("count").textContent =
    `${source} · ${pool.filter((p) => amount(p) > 0).length} of ${people.length} campaigns matched`;
  $("grid").innerHTML = rest.map((p) => portrait(p)).join("");
  document.querySelectorAll(".node").forEach((b, i) => {
    b.onclick = () => {
      b.focus({ preventScroll: true });
      detail(sorted[i]);
    };
    if (i >= top.length) return;
    b.onmouseenter = () => $("edges").children[i].classList.add("on");
    b.onmouseleave = () => $("edges").children[i].classList.remove("on");
  });
}
render();
narrow.onchange = compact.onchange = render;
