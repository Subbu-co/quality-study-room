const questions = [...document.querySelectorAll(".faq-item")];
const searchInput = document.querySelector("#question-search");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
let activeFilter = "all";

function filterQuestions() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  for (const question of questions) {
    const matchesCategory = activeFilter === "all" || question.dataset.category === activeFilter;
    const matchesSearch = question.textContent.toLowerCase().includes(searchTerm);
    const isVisible = matchesCategory && matchesSearch;
    question.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  emptyState.hidden = visibleCount > 0;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    for (const filterButton of filterButtons) {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    }
    filterQuestions();
  });
}

for (const link of document.querySelectorAll("[data-filter-link]")) {
  link.addEventListener("click", () => {
    const targetButton = filterButtons.find((button) => button.dataset.filter === link.dataset.filterLink);
    targetButton?.click();
  });
}

searchInput.addEventListener("input", filterQuestions);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    searchInput.value = "";
    filterQuestions();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

for (const button of document.querySelectorAll(".faq-question")) {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.nextElementSibling.hidden = isExpanded;
  });
}

document.querySelector("#question-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const topic = formData.get("topic");
  const name = formData.get("name");
  const question = formData.get("question");
  const subject = encodeURIComponent(`Student question about ${topic}`);
  const body = encodeURIComponent(`Hi,\n\n${name ? `My name is ${name}.\n\n` : ""}${question}\n\nThank you!`);
  const note = document.querySelector("#form-note");

  note.classList.remove("is-error");
  note.textContent = "Your email app should open with your question ready. Press send there to contact me.";
  window.location.href = `mailto:amaximax717@gmail.com?subject=${subject}&body=${body}`;
});
