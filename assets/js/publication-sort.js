// Reorder the existing Jekyll Scholar year groups without recreating entries.
// This preserves expanded abstracts, filter state, citation toggles, and links.
(() => {
  const results = document.getElementById("publication-results");
  const controls = document.querySelector(".publication-sort");
  if (!results || !controls) return;

  const groups = [];
  let group;
  for (const element of results.children) {
    if (element.matches("h2.bibliography")) {
      const year = Number(element.textContent.trim());
      if (!Number.isFinite(year)) return;
      group = { year, elements: [element] };
      groups.push(group);
    } else if (group) {
      group.elements.push(element);
    }
  }
  if (groups.length < 2) return;

  const buttons = Array.from(controls.querySelectorAll("button[data-publication-order]"));
  controls.hidden = false;

  const sort = (order) => {
    const ordered = [...groups].sort((a, b) => (order === "oldest" ? a.year - b.year : b.year - a.year));
    const fragment = document.createDocumentFragment();
    for (const group of ordered) {
      group.elements.forEach((element) => fragment.appendChild(element));
    }
    results.appendChild(fragment);
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.publicationOrder === order));
    });

    // Moving nodes can clear CSS Highlight ranges; refresh the existing filter.
    const search = document.getElementById("bibsearch");
    if (search && search.value) search.dispatchEvent(new Event("input", { bubbles: true }));
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") !== "true") sort(button.dataset.publicationOrder);
    });
  });
})();
