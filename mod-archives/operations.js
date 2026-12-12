/* Operations layer: no catalog, storage or download changes. */
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const field = byId("search"), menu = byId("ops-menu"), catalog = byId("mods");
  const isDialogOpen = () => !!document.querySelector("dialog[open]");
  function focusSearch() {
    if (isDialogOpen()) return;
    menu.open = false;
    if(location.hash!=="#collection") location.hash="collection";
    activateHash(true);
    byId("collection").scrollIntoView({block:"start",behavior:"instant"});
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
  // Workspace routing preserves deep links, browser history and all existing dialogs.
  const links=[...document.querySelectorAll(".ops-nav-links a[href^='#']")];
  const panels=[...document.querySelectorAll("main > [data-workspace]")];
  const titles={overview:"Command overview",collection:"Module arsenal",deployment:"Deployment center",manuals:"Field manual library"};
  function activateHash(scroll=false){
    const id=location.hash.slice(1)||"overview";
    const target=byId(id);
    const key=target?.closest("[data-workspace]")?.dataset.workspace||"overview";
    document.documentElement.dataset.workspace=key;
    for(const panel of panels) panel.hidden=panel.dataset.workspace!==key;
    byId("workspace-title").textContent=titles[key];
    const route=id==="compatibility-advisory"?"compatibility-advisory":key==="deployment"?"launchpad":key==="manuals"?"manual-directory":key;
    for(const link of links){
      if(link.getAttribute("href")==="#"+route)link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    if(scroll){
      if(["overview","collection","launchpad","manual-directory"].includes(id)||!target)window.scrollTo({top:0,behavior:"instant"});
      else requestAnimationFrame(()=>target.scrollIntoView({block:"start",behavior:"instant"}));
    }
  }
  window.addEventListener("hashchange",()=>activateHash(true));
  for(const link of links) link.addEventListener("click",()=>{if(link.hash===location.hash)activateHash(true)});
  activateHash(!!location.hash);
})();
