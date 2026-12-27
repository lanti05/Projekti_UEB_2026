(function () {
  "use strict";

  const nav = document.querySelector(".navigation");
  if (nav) {
    const links = nav.querySelector(".nav-links");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.textContent = "Menu";
    links.id = "main-nav-links";
    toggle.setAttribute("aria-controls", links.id);
    toggle.setAttribute("aria-expanded", "false");
    nav.insertBefore(toggle, links);
    nav.classList.add("nav-enhanced");
    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("menu-open");
    }
    toggle.addEventListener("click", function () {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("menu-open", open);
    });
    nav.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("menu-open")) {
        closeMenu();
        toggle.focus();
      }
    });
    links.addEventListener("click", closeMenu);
  }

  const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.className = "back-to-top";
  topButton.textContent = "↑ Top";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.hidden = true;
  document.body.appendChild(topButton);
  window.addEventListener("scroll", function () {
    topButton.hidden = window.scrollY < 500;
  }, { passive: true });
  topButton.addEventListener("click", function () {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
  const faqItems = Array.from(document.querySelectorAll(".faq-list details"));
  if (faqItems.length) {
    const faqControls = document.createElement("button");
    faqControls.type = "button";
    faqControls.className = "faq-toggle";
    faqControls.textContent = "Expand all";
    document.querySelector(".faq-list").prepend(faqControls);
    function updateFaqButton() {
      faqControls.textContent = faqItems.every(function (item) { return item.open; })
        ? "Collapse all" : "Expand all";
    }
    faqControls.addEventListener("click", function () {
      const open = faqItems.some(function (item) { return !item.open; });
      faqItems.forEach(function (item) { item.open = open; });
      updateFaqButton();
    });
    faqItems.forEach(function (item) {
      item.querySelector("summary").addEventListener("click", function () {
        if (!item.open) {
          faqItems.forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      });
      item.addEventListener("toggle", updateFaqButton);
    });
  }

  const grid = document.querySelector(".moving-services-grid");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".moving-service-card"));
  const controls = document.createElement("div");
  controls.className = "service-filters";
  controls.innerHTML =
    '<label for="service-search">Search services</label>' +
    '<input id="service-search" type="search" placeholder="Search moving services">' +
    '<label for="service-category">Category</label>' +
    '<select id="service-category"><option value="all">All categories</option></select>' +
    '<p class="filter-status" role="status" aria-live="polite"></p>';
  grid.before(controls);

  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "filter-reset";
  reset.textContent = "Clear filters";
  controls.insertBefore(reset, controls.querySelector(".filter-status"));
  const sortLabel = document.createElement("label");
  sortLabel.htmlFor = "service-sort";
  sortLabel.textContent = "Sort";
  const sort = document.createElement("select");
  sort.id = "service-sort";
  sort.add(new Option("Original order", "default"));
  sort.add(new Option("Name A to Z", "ascending"));
  sort.add(new Option("Name Z to A", "descending"));
  const statusElement = controls.querySelector(".filter-status");
  controls.insertBefore(sortLabel, statusElement);
  controls.insertBefore(sort, statusElement);
  const search = controls.querySelector("input");
  const category = controls.querySelector("select");
  const status = controls.querySelector(".filter-status");
  const categories = new Set(cards.map(function (card) {
    return card.querySelector(".service-category").textContent.trim();
  }));
  categories.forEach(function (name) {
    category.add(new Option(name, name));
  });

  let feedbackTimer;
  function filterServices() {
    const query = search.value.trim().toLowerCase();
    const selected = category.value;
    const matches = cards.filter(function (card) {
      return card.textContent.toLowerCase().includes(query) &&
        (selected === "all" || card.querySelector(".service-category").textContent.trim() === selected);
    });
    cards.forEach(function (card) {
      const visible = matches.includes(card);
      if (window.jQuery) {
        window.jQuery(card).stop(true, true).toggle(visible);
      } else {
        card.hidden = !visible;
      }
    });
    status.textContent = matches.length + " of " + cards.length + " services shown.";
    status.classList.add("filter-updated");
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(function () {
      status.classList.remove("filter-updated");
    }, 1200);
  }

  reset.addEventListener("click", function () {
    search.value = "";
    category.value = "all";
    sort.value = "default";
    sort.dispatchEvent(new Event("change"));
    filterServices();
    search.focus();
  });
  sort.addEventListener("change", function () {
    const ordered = cards.slice();
    if (sort.value !== "default") {
      ordered.sort(function (a, b) {
        const comparison = a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent);
        return sort.value === "ascending" ? comparison : -comparison;
      });
    }
    ordered.forEach(function (card) { grid.appendChild(card); });
  });
  search.addEventListener("input", filterServices);
  category.addEventListener("change", filterServices);
  filterServices();
})();
