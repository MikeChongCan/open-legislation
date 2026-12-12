const activeLifts = new WeakMap();

export function elevate(dialog, origin, reduced) {
  activeLifts.get(dialog)?.();
  if (reduced.matches) return () => {};

  const document = dialog.ownerDocument;
  const window = document.defaultView;
  const animations = [];
  let ring;
  let active = true;

  function cleanup() {
    if (!active) return;
    active = false;
    for (const animation of animations) animation.cancel();
    ring?.remove();
    dialog.removeEventListener("cancel", cleanup);
    dialog.removeEventListener("close", cleanup);
    window.removeEventListener("resize", cleanup);
    window.removeEventListener("scroll", cleanup, true);
    reduced.removeEventListener("change", motionChange);
    if (activeLifts.get(dialog) === cleanup) activeLifts.delete(dialog);
  }

  function motionChange() {
    if (reduced.matches) cleanup();
  }

  dialog.addEventListener("cancel", cleanup);
  dialog.addEventListener("close", cleanup);
  window.addEventListener("resize", cleanup, { passive: true });
  window.addEventListener("scroll", cleanup, {
    capture: true,
    passive: true,
  });
  reduced.addEventListener("change", motionChange);
  activeLifts.set(dialog, cleanup);

  // Recede only chrome and the Capitol; portraits, node layers and edges stay put.
  const backdrop = document.querySelectorAll(
    "body > header, main > aside > .eyebrow, main > aside > h1, main > aside > .lede, #map > .bottom, #building",
  );
  for (const element of backdrop) {
    animations.push(
      element.animate(
        [
          { opacity: 1, scale: "1", translate: "0 0" },
          { opacity: 0.24, scale: "0.84", translate: "0 18px" },
        ],
        {
          duration: 720,
          easing: "cubic-bezier(.4, 0, .2, 1)",
          fill: "backwards",
        },
      ),
    );
  }

  dialog.querySelectorAll(".firm strong").forEach((label, index) => {
    const mark = document.querySelector(
      `#sources .logo[data-org="${label.textContent}"]`,
    );
    const from = mark?.getBoundingClientRect();
    const to = label.getBoundingClientRect();
    const visible =
      from &&
      from.top > 0 &&
      from.bottom < window.innerHeight &&
      from.right < window.innerWidth &&
      from.left >= 0 &&
      to.top < window.innerHeight;
    const x = visible ? from.right + 12 - to.left : 0;
    const y = visible ? from.top - to.top : 12;
    animations.push(
      label.animate(
        [
          {
            opacity: 0,
            transform: `perspective(600px) translate3d(${x}px, ${y}px, -70px)`,
            textShadow: "0 0 0 #e8c38400",
          },
          {
            opacity: 1,
            transform: "perspective(600px) translate3d(0, 0, 24px)",
            textShadow: "0 0 16px #e8c38480",
            offset: 0.6,
          },
          {
            opacity: 1,
            transform: "perspective(600px) translate3d(0, 0, 0)",
            textShadow: "0 0 0 #e8c38400",
          },
        ],
        {
          delay: 70 + index * 34,
          duration: 560,
          easing: "cubic-bezier(.2, .75, .25, 1)",
          fill: "backwards",
        },
      ),
    );
  });

  const portrait = dialog.querySelector(
    window.matchMedia("(max-width:800px)").matches
      ? ".mast img"
      : ".profile img",
  );
  if (origin && portrait) {
    const destination = portrait.getBoundingClientRect();
    const size = 96;
    const start = Math.max(36, Math.min(origin.width, origin.height) * 0.92);
    const end = Math.max(
      56,
      Math.max(destination.width, destination.height) * 1.08,
    );
    const sx = origin.left + origin.width / 2;
    const sy = origin.top + origin.height / 2;
    const ex = destination.left + destination.width / 2;
    const ey = destination.top + destination.height / 2;
    const mx = (sx + ex) / 2;
    const my =
      (sy + ey) / 2 - Math.min(48, Math.hypot(ex - sx, ey - sy) * 0.08);
    const pose = (x, y, diameter, depth, tilt = 0) =>
      `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) perspective(800px) translateZ(${depth}px) rotateX(${tilt}deg) scale(${diameter / size})`;

    // A transparent, fixed ring crosses the top layer without copying portrait pixels.
    ring = document.createElement("div");
    ring.setAttribute("aria-hidden", "true");
    Object.assign(ring.style, {
      position: "fixed",
      left: "0",
      top: "0",
      boxSizing: "border-box",
      width: `${size}px`,
      height: `${size}px`,
      border: "1px solid #f5d99a",
      borderRadius: "50%",
      background: "transparent",
      boxShadow: "0 0 14px #e8c38480, inset 0 0 9px #e8c38455",
      opacity: "0",
      pointerEvents: "none",
      transformOrigin: "center",
      zIndex: "4",
    });
    dialog.append(ring);
    animations.push(
      ring.animate(
        [
          { opacity: 0, transform: pose(sx, sy, start, 0) },
          { opacity: 1, transform: pose(sx, sy, start, 24), offset: 0.12 },
          {
            opacity: 0.9,
            transform: pose(mx, my, (start + end) / 2, 100, 44),
            offset: 0.55,
          },
          { opacity: 0.76, transform: pose(ex, ey, end, 20), offset: 0.84 },
          { opacity: 0, transform: pose(ex, ey, end, 0) },
        ],
        {
          duration: 860,
          easing: "cubic-bezier(.22, 1, .36, 1)",
          fill: "backwards",
        },
      ),
    );
  }

  if (animations.length) {
    Promise.allSettled(animations.map((animation) => animation.finished)).then(
      cleanup,
    );
  } else {
    cleanup();
  }
  return cleanup;
}
