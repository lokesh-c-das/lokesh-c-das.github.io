// Keep each publication's abstract disclosure independent and keyboard accessible.
document.addEventListener("click", (event) => {
  const button = event.target.closest(".publication-abstract-toggle");
  if (!button) return;
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;

  const expanded = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(expanded));
  button.querySelector(".abstract-toggle-label").textContent = expanded ? "Less" : "More";
  panel.hidden = !expanded;
});
