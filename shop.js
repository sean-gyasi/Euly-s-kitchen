document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const filters = document.getElementById("filters");
  const typeFilters = document.getElementById("type-filters");
  const resultCount = document.getElementById("result-count");
  if (!grid || !search || !sort || !filters || !typeFilters || !resultCount) return;

  const params = new URLSearchParams(window.location.search);
  let activeType = ["Food", "Drink"].includes(params.get("type")) ? params.get("type") : "All";
  let activeCategory = CATEGORIES.includes(params.get("category")) && PRODUCTS.some(product => product.category === params.get("category") && (activeType === "All" || product.type === activeType)) ? params.get("category") : "All";

  typeFilters.innerHTML = ["All", "Food", "Drink"].map(type =>
    `<button class="chip type-chip ${activeType === type ? "active" : ""}" type="button" data-type="${type}">${type === "All" ? "Everything" : type === "Drink" ? "Drinks" : "Food"}</button>`
  ).join("");

  function renderFilters() {
    const visibleCategories = activeType === "All"
      ? CATEGORIES
      : CATEGORIES.filter(category => PRODUCTS.some(product => product.category === category && product.type === activeType));
    filters.innerHTML = ["All", ...visibleCategories].map(category =>
      `<button class="chip ${activeCategory === category ? "active" : ""}" type="button" data-category="${category}">${category === "All" ? `All ${activeType === "All" ? "Items" : activeType + "s"}` : category}</button>`
    ).join("");
  }

  function render() {
    const term = search.value.trim().toLowerCase();
    let list = PRODUCTS.filter(product =>
      (activeType === "All" || product.type === activeType) &&
      (activeCategory === "All" || product.category === activeCategory) &&
      (product.name.toLowerCase().includes(term) || product.description.toLowerCase().includes(term) || product.category.toLowerCase().includes(term))
    );

    const sorters = {
      featured: (a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    list.sort(sorters[sort.value] || sorters.featured);
    resultCount.textContent = `${list.length} ${list.length === 1 ? "item" : "items"} found`;
    grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="no-results">No items match your search. Try another category or search term.</p>`;
  }

  typeFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-type]");
    if (!button) return;
    activeType = button.dataset.type;
    activeCategory = "All";
    typeFilters.querySelectorAll("[data-type]").forEach(item => item.classList.toggle("active", item.dataset.type === activeType));
    renderFilters();
    render();
    const url = new URL(window.location.href);
    if (activeType === "All") url.searchParams.delete("type");
    else url.searchParams.set("type", activeType);
    url.searchParams.delete("category");
    window.history.replaceState({}, "", url);
  });

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    render();
    const url = new URL(window.location.href);
    if (activeCategory === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", activeCategory);
    window.history.replaceState({}, "", url);
  });

  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  renderFilters();
  render();
});
