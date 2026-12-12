// Hash routes for legislator profiles: ?lang=en&source=Microsoft#/legislators/<slug>
const ALL = "All sources";

function slugify(member) {
  return String(member)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function profileSlug() {
  const match = /^#\/legislators\/([^?#]+)$/.exec(location.hash);
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
}

export function profileRoutes({
  people,
  dialog,
  show,
  locale,
  source,
  selectSource,
}) {
  const bySlug = new Map();
  for (const person of people) {
    const slug = slugify(person.Member);
    if (slug && !bySlug.has(slug)) bySlug.set(slug, person);
  }
  const baseTitle = document.title;
  let entry = null;

  function hrefFor(person) {
    const url = new URL(location.href);
    const lang = locale();
    if (lang) url.searchParams.set("lang", lang);
    else url.searchParams.delete("lang");
    const src = source();
    if (src && src !== ALL) url.searchParams.set("source", src);
    else url.searchParams.delete("source");
    url.hash = "/legislators/" + slugify(person.Member);
    return url.pathname + url.search + url.hash;
  }

  function applySource() {
    const src = new URLSearchParams(location.search).get("source") || ALL;
    if (src !== source()) selectSource(src);
  }

  function present(person, kind) {
    applySource();
    entry = kind;

    document.title = person.Member + " · Open Legislation";
    show(person);
  }

  function stripHash() {
    if (!profileSlug()) return;
    const url = new URL(location.href);
    url.hash = "";
    history.replaceState(history.state, "", url.pathname + url.search);
  }

  function openProfile(person) {
    if (!person) return;
    history.pushState({ profile: slugify(person.Member) }, "", hrefFor(person));
    present(person, "pushed");
  }

  function sync() {
    const person = bySlug.get(profileSlug());
    if (person) {
      present(person, history.state?.profile ? "pushed" : "direct");
      return;
    }
    stripHash();
    if (!entry) return;
    entry = null;
    document.title = baseTitle;
    if (dialog.open && dialog.classList.contains("card")) dialog.close();
  }
  addEventListener("popstate", sync);
  dialog.addEventListener("close", () => {
    // Close is queued. A later navigation may have reopened the same dialog.
    if (dialog.open || !entry) return;
    document.title = baseTitle;
    const previous = entry;
    entry = null;
    if (previous === "pushed") history.back();
    else stripHash();
  });
  sync();
  return openProfile;
}
