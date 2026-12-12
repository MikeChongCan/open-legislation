import posthog from "posthog-js";

const KEY = "posthog-consent";
const store = {
  get: () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  },
  set: (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* storage unavailable: capture stays off */
    }
  },
};

function start() {
  posthog.init("phc_wAFVD8hnud7rJsjNMfneRLecmBd7r5s9ueqZMe63B9hK", {
    api_host: "https://us.i.posthog.com",
    defaults: "2026-08-30",
    disable_session_recording: false,
  });
}

function decide(value) {
  store.set(value);
  document.getElementById("consent")?.remove();
  if (value === "granted") start();
}

function banner() {
  const style = document.createElement("style");
  style.textContent = `
    #consent{position:fixed;inset:auto 0 0 0;z-index:2147483647;background:#ffffff;color:#142d43;
      border-top:1px solid #d3dedb;box-shadow:0 -8px 24px rgba(21,71,84,.12);
      font:15px/1.55 system-ui,sans-serif}
    #consent .consent-inner{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;
      max-width:1020px;margin:auto;padding:16px 5%}
    #consent p{flex:1 1 320px;margin:0}
    #consent a{color:#086d65}
    #consent button{font:inherit;cursor:pointer;border-radius:8px;padding:8px 18px;white-space:nowrap}
    #consent [data-choice="declined"]{background:transparent;border:1px solid #89b7ab;color:#154754}
    #consent [data-choice="granted"]{background:#154754;border:1px solid #154754;color:#ffffff}
    #consent button:focus-visible{outline:2px solid #086d65;outline-offset:2px}
    @media (max-width:600px){#consent .consent-inner{padding:14px 5%}}
  `;
  const node = document.createElement("div");
  node.id = "consent";
  node.setAttribute("role", "dialog");
  node.setAttribute("aria-label", "Cookie consent");
  node.innerHTML = `
    <div class="consent-inner">
      <p>We use cookies to understand how this site is used, including anonymised session replay.
        Analytics stays off until you accept.</p>
      <span>
        <button type="button" data-choice="declined">Decline</button>
        <button type="button" data-choice="granted">Accept</button>
      </span>
    </div>
  `;
  node.addEventListener("click", (event) => {
    const choice = event.target.closest("button")?.dataset.choice;
    if (choice) decide(choice);
  });
  document.body.append(style, node);
}

if (store.get() === "granted") start();
else if (store.get() === null && document.readyState !== "loading") banner();
else if (store.get() === null)
  document.addEventListener("DOMContentLoaded", banner, { once: true });
