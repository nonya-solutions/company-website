/* Filter chips for the work grid. Without JavaScript everything is shown. */
export function initFilter(root) {
  const chips = [...root.querySelectorAll("[data-filter]")];
  const items = [...root.querySelectorAll("[data-tags]")];

  items.forEach((item, i) => {
    item.style.setProperty("--i", i);
    item.style.viewTransitionName = `shot-${i}`;
  });

  const grid = root.querySelector(".shots");

  const show = (tag) => {
    root.classList.add("is-filtered"); // stops the load animation replaying
    grid.classList.toggle("is-mosaic", tag === "all");
    items.forEach((item) => {
      item.hidden = tag !== "all" && !item.dataset.tags.split(" ").includes(tag);
    });
  };

  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));
    const update = () => show(chip.dataset.filter);
    if (!document.startViewTransition) return update();
    // Named only while cards move, to keep the header above them. A permanent
    // name would stop the header's glass blur from seeing the page behind it.
    const header = document.querySelector(".site-header");
    header.style.viewTransitionName = "site-header";
    document.startViewTransition(update).finished.finally(() => {
      header.style.viewTransitionName = "";
    });
  }));
}
