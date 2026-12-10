/* Operations layer: no catalog, storage or download changes. */
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const field = byId("search"), menu = byId("ops-menu"), catalog = byId("mods");
  const isDialogOpen = () => !!document.querySelector("dialog[open]");
  function focusSearch() {
    if (isDialogOpen()) return;
    menu.open = false;
    byId("collection").scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    field.focus({preventScroll:true});
    field.select();
  }
  byId("ops-search").addEventListener("click", focusSearch);
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" && !isDialogOpen()) {
      event.preventDefault(); focusSearch();
    }
    if (event.key === "Escape" && menu.open) {
      menu.open = false; menu.querySelector("summary").focus();
    }
  });
  menu.addEventListener("click", event => {
    if (event.target.closest(".ops-menu-panel button, .ops-menu-panel a")) {
      menu.open = false;
    }
  });
  document.addEventListener("click", event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  byId("ops-reset").addEventListener("click", () => {
    field.value = "";
    ["filter","role-filter","collection-scope"].forEach(id => byId(id).value = "all");
    byId("sort").value = "default";
    field.dispatchEvent(new Event("input", {bubbles:true}));
    field.focus({preventScroll:true});
  });
  const applyView = (view, remember) => {
    const list = view === "list";
    catalog.dataset.view = list ? "list" : "grid";
    byId("ops-grid").setAttribute("aria-pressed", String(!list));
    byId("ops-list").setAttribute("aria-pressed", String(list));
    if (remember) { try { localStorage.setItem("proximus-operations-view", list ? "list" : "grid"); } catch {} }
  };
  let preferred = "grid";
  try { preferred = localStorage.getItem("proximus-operations-view") || "grid"; } catch {}
  applyView(preferred, false);
  byId("ops-grid").addEventListener("click", () => applyView("grid", true));
  byId("ops-list").addEventListener("click", () => applyView("list", true));
  const links = [...document.querySelectorAll(".ops-nav-links a[href^='#']")];
  const setCurrent = active => links.forEach(link => {
    if (link === active) link.setAttribute("aria-current","location");
    else link.removeAttribute("aria-current");
  });
  for (const link of links) link.addEventListener("click", () => setCurrent(link));
  const activateHash = () => {
    const active = links.find(link => link.getAttribute("href")===location.hash);
    if (active) setCurrent(active);
  };
  window.addEventListener("hashchange", activateHash);
  activateHash();
})();
