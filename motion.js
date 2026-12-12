// Keep rotation on the model independent of the camera for the whole map.
export function mapCamera(view, layer, controls, reduced) {
  const [minus, reset, plus] = controls.querySelectorAll("button");
  let zoom = 1,
    x = 0,
    y = 0,
    drag,
    suppressClick = false;
  const clamp = (v, limit) => Math.max(-limit, Math.min(limit, v));
  function paint(smooth = false) {
    x = clamp(x, (layer.offsetWidth * (zoom - 1)) / 2);
    y = clamp(y, (layer.offsetHeight * (zoom - 1)) / 2);
    layer.style.transition =
      smooth && !reduced.matches
        ? "transform 370ms cubic-bezier(.2,.8,.25,1)"
        : "none";
    layer.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    view.classList.toggle("zoomed", zoom > 1);
    reset.textContent = Math.round(zoom * 100) + "%";
    minus.disabled = zoom <= 1;
    plus.disabled = zoom >= 3;
  }
  function scale(next, dx = 0, dy = 0) {
    const old = zoom;
    zoom = Math.max(1, Math.min(next, 3));
    x = dx + ((x - dx) * zoom) / old;
    y = dy + ((y - dy) * zoom) / old;
    paint(true);
  }
  plus.onclick = () => scale(zoom + 0.25);
  minus.onclick = () => scale(zoom - 0.25);
  reset.onclick = () => scale(1);
  view.addEventListener(
    "wheel",
    (e) => {
      if (!e.altKey && !e.ctrlKey) return;
      e.preventDefault();
      const box = layer.getBoundingClientRect();
      scale(
        zoom * Math.exp(-e.deltaY * 0.004),
        e.clientX - box.left - box.width / 2 + x,
        e.clientY - box.top - box.height / 2 + y,
      );
    },
    { passive: false },
  );
  view.onpointerdown = (e) => {
    suppressClick = false;
    if (
      zoom <= 1 ||
      e.button !== 0 ||
      !e.isPrimary ||
      e.target.closest("#building")
    )
      return;
    drag = { id: e.pointerId, left: e.clientX, top: e.clientY, x, y };
  };
  view.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.left,
      dy = e.clientY - drag.top;
    if (!suppressClick && Math.hypot(dx, dy) < 5) return;
    suppressClick = true;
    view.setPointerCapture(e.pointerId);
    x = drag.x + dx;
    y = drag.y + dy;
    paint();
  };
  view.onpointerup =
    view.onpointercancel =
    view.onlostpointercapture =
      (e) => {
        if (e.type === "lostpointercapture" && e.target !== view) return;
        if (drag?.id === e.pointerId) drag = null;
      };
  view.addEventListener(
    "click",
    (e) => {
      if (suppressClick && e.detail) e.stopPropagation();
    },
    true,
  );
  view.onpointerleave = () => {
    if (!suppressClick) drag = null;
  };
  document.addEventListener("keydown", (e) => {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      document.querySelector("dialog[open]")
    )
      return;
    if (!["+", "=", "-", "0"].includes(e.key)) return;
    if (view.getBoundingClientRect().bottom <= 0) return;
    e.preventDefault();
    scale(e.key === "0" ? 1 : zoom + (e.key === "-" ? -0.25 : 0.25));
  });
  view.onkeydown = (e) => {
    if (
      !e.key.startsWith("Arrow") ||
      e.target.closest("#building") ||
      zoom === 1
    )
      return;
    e.preventDefault();
    x += { ArrowLeft: 70, ArrowRight: -70 }[e.key] || 0;
    y += { ArrowUp: 70, ArrowDown: -70 }[e.key] || 0;
    paint(true);
  };
  view.onfocusin = (e) => {
    if (zoom === 1 || !e.target.matches(":focus-visible")) return;
    const a = view.getBoundingClientRect(),
      b = e.target.getBoundingClientRect();
    if (
      b.left < a.left ||
      b.top < a.top ||
      b.right > a.right ||
      b.bottom > a.bottom
    )
      scale(1);
  };
  new ResizeObserver(() => paint()).observe(view);
  paint();
}

export function switchMotion(layer) {
  const old = new Map(
    [...layer.querySelectorAll(".node")].map((el) => [
      el.dataset.id,
      el.getBoundingClientRect(),
    ]),
  );
  return () => {
    const scale = layer.getBoundingClientRect().width / layer.offsetWidth;
    const timing = {
      duration: 530,
      easing: "cubic-bezier(.18,.8,.25,1)",
      fill: "backwards",
    };
    const nodes = [...layer.querySelectorAll(".node")].map((el) => [
      el,
      el.getBoundingClientRect(),
    ]);
    nodes.forEach(([el, to], i) => {
      const from = old.get(el.dataset.id);
      const dx = from ? (from.left - to.left) / scale : 0;
      const dy = from ? (from.top - to.top) / scale : 0;
      el.animate(
        [
          { translate: `${dx}px ${dy}px`, opacity: from ? 0.68 : 0 },
          { translate: "0 0", opacity: 1 },
        ],
        { ...timing, delay: 12 * i },
      );
      el.querySelector(".money").animate(
        [
          { opacity: 0, translate: "0 6px" },
          { opacity: 1, translate: "0 0" },
        ],
        { ...timing, delay: 130 + i * 12 },
      );
    });
    layer.querySelectorAll("path").forEach((path, i) => {
      const length = path.getTotalLength();
      path.animate(
        [
          { strokeDasharray: String(length), strokeDashoffset: length },
          { strokeDasharray: String(length), strokeDashoffset: 0 },
        ],
        { ...timing, delay: 12 * i },
      );
    });
    layer.querySelectorAll("circle").forEach((dot) =>
      dot.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 220,
        delay: 430,
        fill: "backwards",
      }),
    );
    document.getElementById("grid").animate(
      [
        { opacity: 0.35, translate: "0 8px" },
        { opacity: 1, translate: "0 0" },
      ],
      timing,
    );
  };
}
