// Display a projected outline immediately, then replace it with a shaded relief.
let atlas;
export async function district(dialog, p, seat) {
  const host = dialog.querySelector(".geo");
  const data = await (atlas ??= fetch("atlas.json").then((r) => r.json()));
  const state = data[p.State],
    district = seat ? data[p.State + seat] : [];
  if (!host.isConnected || !dialog.open) return;
  const polygon = (rings, color) =>
    '<path fill-rule="evenodd" fill="' +
    color +
    '" d="' +
    rings.map((r) => "M" + r.join("L") + "Z").join("") +
    '"/>';
  host.innerHTML =
    '<svg viewBox="0 0 480 260">' +
    polygon(state, "#326885") +
    polygon(seat ? district : state, "#efbf70") +
    "</svg>";
  const { mountDistrict } = await import("./scene.js?v=1212d");
  if (!host.isConnected || !dialog.open) return;
  const dispose = mountDistrict(host, { state, district });
  dialog.addEventListener("close", dispose, { once: true });
}

export function activityChart(entries, cutoff, dollars, locale, t) {
  const months = [];
  for (let i = 0; i < 24; i++) {
    const key =
      2025 + Math.floor(i / 12) + "-" + String((i % 12) + 1).padStart(2, "0");
    if (key + "-01" >= cutoff) break;
    const value = entries
      .filter((e) => e[0].startsWith(key))
      .reduce((n, e) => n + Number(e[3]), 0);
    months.push({ key, value });
  }
  const peak = Math.max(1, ...months.map((x) => Math.abs(x.value)));
  const fmt = new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const bars = months
    .map(({ key, value }) => {
      const caption =
        fmt.format(new Date(key + "-01")) + " · " + dollars(value);
      return `<span ${value ? 'tabindex="0"' : ""} aria-label="${caption}" data-tip="${caption}" style="--h:${(Math.abs(value) * 100) / peak}%" class="${value < 0 ? "negative" : value ? "positive" : ""}"></span>`;
    })
    .join("");
  return `<div class="trend"><small>${t("monthly")} · USD</small><div class="bars">${bars}</div><footer><span>2025.01</span><span>2026.01</span><span>${cutoff.slice(0, 7).replace("-", ".")}</span></footer></div>`;
}
