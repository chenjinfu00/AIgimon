const languageKey = "aigimon-static-language";
const categoryButtons = [...document.querySelectorAll("[data-filter]")];
const appRows = [...document.querySelectorAll(".app-row")];
const languageButton = document.getElementById("language-toggle");
const emptyState = document.getElementById("empty-state");

function updateLanguage(language) {
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-en][data-zh]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageButton.textContent = language === "zh" ? "English" : "中文";
  document.title = language === "zh" ? "AIgimon — 发现有趣的应用" : "AIgimon — Discover creative apps";
  try { localStorage.setItem(languageKey, language); } catch { /* Optional preference. */ }
}

function updateCategory(category) {
  let visibleCount = 0;
  for (const row of appRows) {
    const visible = category === "all" || row.dataset.category === category;
    row.hidden = !visible;
    if (visible) visibleCount++;
  }
  for (const button of categoryButtons) {
    const active = button.dataset.filter === category;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  emptyState.hidden = visibleCount !== 0;
}

let language = "en";
try { language = localStorage.getItem(languageKey) === "zh" ? "zh" : "en"; } catch { /* Use English. */ }
updateLanguage(language);
updateCategory("all");
languageButton.addEventListener("click", () => {
  language = language === "en" ? "zh" : "en";
  updateLanguage(language);
});
for (const button of categoryButtons) {
  button.addEventListener("click", () => updateCategory(button.dataset.filter));
}
