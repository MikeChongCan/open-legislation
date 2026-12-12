const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );

const capitol = `
  <svg class="capitol" viewBox="0 0 540 390" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="2">
      <path d="M80 328h380M54 348h432M38 369h464"/>
      <path d="M116 251h308v77H116zM97 234h346v17H97z"/>
      <path d="M135 268v47m40-47v47m40-47v47m55-47v47m55-47v47m40-47v47m40-47v47"/>
      <path d="M106 234l164-43 164 43M153 234l117-31 117 31"/>
      <path d="M187 212v-50h166v50m-177-50h188v-10H176zM195 152v-13h150v13"/>
      <path d="M198 139C204 86 233 55 270 55S336 86 342 139Z"/>
      <path d="M214 139Q224 60 270 55Q316 60 326 139M241 139Q246 56 270 55Q294 56 299 139M270 55v84"/>
      <path d="M250 56v-8h40v8m-33-8V29h26v19m-30-19 17-11 17 11zM270 18V9"/>
      <path d="M199 170v35m14-35v32m14-32v28m14-28v24m14-24v20m15-20v15m15-15v20m14-20v24m14-24v28m14-28v32m14-32v35"/>
      <path d="M128 251v-17m284 17v-17M97 234v-12m346 12v-12"/>
    </g>
    <g fill="currentColor">
      <circle cx="270" cy="17" r="4"/>
      <circle cx="116" cy="328" r="3"/>
      <circle cx="424" cy="328" r="3"/>
    </g>
  </svg>`;

export function art(person, portrait) {
  const home = person == null;
  const party =
    { REP: "Republican", DEM: "Democrat" }[person?.Party] ?? person?.Party;
  const chamber = person?.CandidateID?.startsWith("S")
    ? "U.S. Senate"
    : "U.S. House";
  const content = home
    ? `
    <div class="home-copy">
      <p class="eyebrow">Money. Power. Public record.</p>
      <h1>AI money<br> on Capitol Hill</h1>
      <p class="summary">77 legislators.<br>Campaign finance and AI policy.</p>
    </div>`
    : `
    <div class="lawmaker-copy">
      <p class="eyebrow">Legislator profile</p>
      <h1>${escapeHtml(person.Member)}</h1>
      <p class="metadata">${escapeHtml(party)} <span>·</span> ${escapeHtml(person.State)} <span>·</span> ${chamber}</p>
      <p class="summary">Explore their sponsored bills<br>and campaign funding.</p>
    </div>
    <figure class="portrait">
      <img src="${escapeHtml(portrait)}" alt="${escapeHtml(person.Member)}">
      <figcaption><span>Public record</span><span>119th Congress</span></figcaption>
    </figure>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=1200, initial-scale=1">
  <title>${home ? "AI money on Capitol Hill" : escapeHtml(person.Member)} · Open Legislation</title>
  <style>
    * { box-sizing: border-box; }
    html, body { width: 1200px; height: 630px; margin: 0; overflow: hidden; }
    body {
      background: #091c31;
      color: #f4eee0;
      font-family: "Avenir Next", "Helvetica Neue", Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      position: relative;
      width: 1200px;
      height: 630px;
      padding: 43px 64px 38px;
      overflow: hidden;
      background: linear-gradient(118deg, #0e2944 0%, #091c31 62%, #071727 100%);
    }
    .card::before {
      content: "";
      position: absolute;
      inset: 18px;
      border: 1px solid rgba(209, 177, 112, .28);
      pointer-events: none;
    }
    .card::after {
      content: "";
      position: absolute;
      top: 0;
      right: 105px;
      width: 1px;
      height: 108px;
      background: #d1b170;
      transform: rotate(38deg);
      transform-origin: top;
      opacity: .65;
    }
    header { position: relative; z-index: 2; display: flex; align-items: center; gap: 14px; }
    .mark { width: 26px; height: 26px; color: #d1b170; }
    .brand { font-size: 18px; font-weight: 600; letter-spacing: 2.8px; text-transform: uppercase; }
    .eyebrow {
      margin: 0 0 21px;
      color: #d1b170;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
    }
    h1 {
      margin: 0;
      font-family: "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif;
      font-size: 72px;
      font-weight: 500;
      line-height: 1.06;
      letter-spacing: -2.2px;
    }
    .home-copy { position: relative; z-index: 1; width: 660px; padding-top: 60px; }
    .home-copy h1 { font-size: 79px; }
    .summary {
      margin: 26px 0 0;
      color: #c8cfce;
      font-size: 23px;
      font-weight: 400;
      line-height: 1.5;
      letter-spacing: .2px;
    }
    .home-copy .summary { margin-top: 30px; padding-left: 22px; border-left: 2px solid #d1b170; }
    .capitol { position: absolute; z-index: 0; color: #d1b170; pointer-events: none; }
    .home .capitol { width: 520px; height: 376px; right: 26px; bottom: 47px; opacity: .48; }
    .lawmaker-copy { position: relative; z-index: 1; width: 682px; padding-top: 73px; }
    .lawmaker-copy h1 { max-width: 680px; font-size: 68px; text-wrap: balance; }
    .metadata { margin: 23px 0 0; color: #d1b170; font-size: 20px; letter-spacing: .5px; }
    .metadata span { padding: 0 8px; color: #7b8892; }
    .lawmaker-copy .summary { margin-top: 38px; color: #d8dcd7; font-size: 23px; }
    .portrait {
      position: absolute;
      z-index: 1;
      top: 40px;
      right: 54px;
      width: 340px;
      margin: 0;
      padding: 9px;
      background: #d1b170;
      box-shadow: 15px 15px 0 rgba(4, 15, 28, .5);
    }
    .portrait img { display: block; width: 322px; height: 417px; object-fit: cover; object-position: 50% 20%; background: #1b344b; }
    .portrait figcaption {
      display: flex;
      justify-content: space-between;
      padding: 14px 3px 5px;
      color: #091c31;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.2px;
      text-transform: uppercase;
    }
    footer {
      position: absolute;
      z-index: 2;
      right: 64px;
      bottom: 40px;
      left: 64px;
      display: flex;
      align-items: center;
      gap: 18px;
      color: #d1b170;
      font-size: 15px;
      letter-spacing: 1.3px;
    }
    footer::before { content: ""; width: 36px; height: 1px; background: #d1b170; }
  </style>
</head>
<body>
  <main class="card ${home ? "home" : "lawmaker"}">
    <header>
      <svg class="mark" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M3 23h22M5 20h18M7 10v8m7-8v8m7-8v8M4 8l10-5 10 5z" stroke="currentColor" stroke-width="1.5"/>
      </svg>
      <span class="brand">Open Legislation</span>
    </header>
    ${home ? capitol : ""}
    ${content}
    <footer>open-legislation.realmikechong.com</footer>
  </main>
</body>
</html>`;
}
