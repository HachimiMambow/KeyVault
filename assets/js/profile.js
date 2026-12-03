document.addEventListener("DOMContentLoaded", () => {

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Navegação entre painéis ---------- */
  const panels = $$("[data-panel]");
  const menuLinks = $$(".account__menu a");
  let currentFilter = "todos";

  function showPanel(name) {
    const target = $(`[data-panel="${name}"]`);
    if (!target) return showPanel("resumo");
    panels.forEach(p => (p.hidden = p !== target));
    menuLinks.forEach(a => a.classList.toggle("is-current", a.dataset.view === name));
  }

  const routeFromHash = () => showPanel(window.location.hash.replace("#", "") || "resumo");
  window.addEventListener("hashchange", routeFromHash);
  routeFromHash();

});

