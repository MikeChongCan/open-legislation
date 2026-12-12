// One mark per company, shared by the source list and the profile diagram.
const symbols = {
  Google: '<img alt="" src="assets/icons/google.svg">',
  Amazon: '<img alt="" src="assets/icons/amazon.svg">',
  SpaceX: '<img alt="" src="assets/icons/spacex.svg">',
  AMD: '<img alt="" src="assets/icons/amd.svg">',
  Intel: '<img alt="" src="assets/icons/intel.svg">',
  OpenAI: '<img alt="" src="assets/icons/openai.svg">',
  Anthropic: '<img alt="" src="assets/icons/anthropic.svg">',
  Microsoft: '<span class="ms"></span>',
  Meta: '<img alt="" src="assets/icons/meta.svg">',
  NVIDIA: '<img alt="" src="assets/icons/nvidia.svg">',
  a16z: '<span class="wordLogo">a16z</span>',
};
export function companyMark(name) {
  return `<span class="logo" data-org="${name}" aria-hidden="true">${symbols[name] || '<span class="all">✧</span>'}</span>`;
}

function positions(root) {
  const frame = root.getBoundingClientRect();
  const marks = new Map();
  for (const el of root.querySelectorAll(".logo[data-org]")) {
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2,
      y = rect.top + rect.height / 2;
    if (
      x < Math.max(0, frame.left) ||
      x > Math.min(innerWidth, frame.right) ||
      y < Math.max(0, frame.top) ||
      y > Math.min(innerHeight, frame.bottom)
    )
      continue;
    marks.set(el.dataset.org, { x, y, el, size: rect.width });
  }
  return marks;
}

export function connectMarks(dialog, sources, reduced) {
  let active = [],
    pending;
  function clear() {
    cancelAnimationFrame(pending);
    for (const a of active) a.cancel();
    active = [];
  }
  function move(from, to, container, back) {
    if (reduced.matches) return;
    let step = 0;
    for (const [org, end] of to) {
      const start = from.get(org);
      if (!start) continue;
      // A fixed copy can cross the scroll boundary and the dialog's top layer.
      const copy = end.el.cloneNode(true);
      copy.classList.add("travel");
      copy.style.left = end.x - end.size / 2 + "px";
      copy.style.top = end.y - end.size / 2 + "px";
      copy.style.width = copy.style.height = end.size + "px";
      container.append(copy);
      const dx = start.x - end.x,
        dy = start.y - end.y;
      const timing = {
        duration: back ? 430 : 610,
        delay: step++ * 40,
        fill: "backwards",
        easing: "cubic-bezier(.24,.72,.24,1)",
      };
      const flight = copy.animate(
        [
          {
            transform: `translate(${dx}px,${dy}px) scale(${start.size / end.size})`,
          },
          {
            transform: `translate(${dx * 0.45}px,${dy * 0.45 - 32}px) scale(1.22)`,
            offset: 0.48,
          },
          { transform: "translate(0,0) scale(1)" },
        ],
        timing,
      );
      const hidden = end.el.animate([{ opacity: 0 }, { opacity: 0 }], timing);
      const clean = () => {
        copy.remove();
        hidden.cancel();
      };
      flight.finished.then(clean, clean);
      active.push(flight);
    }
  }
  dialog.addEventListener("beforetoggle", (event) => {
    clear();
    if (
      event.newState !== "closed" ||
      !dialog.classList.contains("card") ||
      reduced.matches
    )
      return;
    const from = positions(dialog);
    pending = requestAnimationFrame(() => {
      if (!dialog.open) move(from, positions(sources), document.body, true);
    });
  });
  reduced.addEventListener("change", clear);
  window.addEventListener("resize", clear);
  dialog.addEventListener("scroll", clear);
  return (incoming) => {
    clear();
    if (incoming && !reduced.matches)
      move(positions(sources), positions(dialog), dialog, false);
  };
}
