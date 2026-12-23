// Tape window: tape winds from the left reel to the right as you scroll. On a
// post it tracks the text, so both reels stop when you reach the last line.
(() => {
  const decks = document.querySelectorAll(".deck");
  if (!decks.length) return;
  const FULL = 43, EMPTY = 17;
  const text = document.querySelector("[data-progress]");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  // A reel's area, not its radius, grows evenly as tape winds on.
  const radius = (from, to, p) => Math.sqrt(from ** 2 + (to ** 2 - from ** 2) * p);

  const draw = () => {
    const page = document.documentElement.scrollHeight - innerHeight;
    const end = text ? text.getBoundingClientRect().bottom + scrollY - innerHeight : page;
    const last = end > 0 ? Math.min(end, page) : page;
    const p = last > 0 ? Math.min(1, Math.max(0, scrollY / last)) : 0;
    for (const deck of decks) {
      deck.querySelector(".supply").setAttribute("r", radius(FULL, EMPTY, p));
      deck.querySelector(".takeup").setAttribute("r", radius(EMPTY, FULL, p));
      for (const reel of deck.querySelectorAll(".reel")) {
        reel.style.transform = still.matches ? "" : `rotate(${p * 1080}deg)`;
      }
    }
  };

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  draw();
})();

// Color theme switch: Auto (follow the system), Dark, Light. The choice goes
// on <html data-theme>, and a script in <head> puts it back on the next page.
(() => {
  const KEY = "tr07-theme";
  const order = ["auto", "dark", "light"];
  const root = document.documentElement;
  const button = document.querySelector(".switch");
  if (!button) return;
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  const colors = metas.map((m) => m.content); // light, dark

  const apply = (mode) => {
    if (mode === "auto") delete root.dataset.theme;
    else root.dataset.theme = mode;
    metas.forEach((m, i) => { m.content = mode === "auto" ? colors[i] : colors[mode === "dark" ? 1 : 0]; });
    button.dataset.mode = mode;
    button.querySelector("span").textContent = button.dataset[mode];
    button.setAttribute("aria-label", `${button.dataset.label}: ${button.dataset[mode]}`);
  };

  let mode = root.dataset.theme || "auto";
  button.hidden = false;
  apply(mode);
  button.addEventListener("click", () => {
    mode = order[(order.indexOf(mode) + 1) % order.length];
    try {
      if (mode === "auto") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, mode);
    } catch {}
    apply(mode);
  });
})();

// Copy buttons on code blocks. Copies the code column only, so line numbers
// stay behind. Shown only where the Clipboard API exists.
(() => {
  if (!navigator.clipboard) return;
  for (const button of document.querySelectorAll(".code-copy")) {
    const block = button.closest(".code");
    const code = block.querySelector(".lntd:last-child code") || block.querySelector("pre code");
    if (!code) continue;
    const label = button.textContent;
    let timer;
    button.hidden = false;
    button.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        const copy = code.cloneNode(true);
        copy.querySelectorAll(".ln").forEach((n) => n.remove());
        await navigator.clipboard.writeText(copy.textContent.replace(/\n$/, ""));
        button.textContent = button.dataset.copied;
      } catch {}
      timer = setTimeout(() => { button.textContent = label; }, 2000);
    });
  }
})();
