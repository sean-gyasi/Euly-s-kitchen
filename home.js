document.addEventListener("DOMContentLoaded", () => {
  const featuredGrid = document.getElementById("featured-grid");
  if (featuredGrid) {
    featuredGrid.innerHTML = PRODUCTS.filter(product => product.featured)
      .slice(0, 4).map(productCard).join("");
  }

  const categoryGrid = document.getElementById("category-grid");
  if (categoryGrid) {
    const groups = [
      { name: "All Food", type: "Food", description: "Ghanaian meals, rice, noodles and more", image: "Ghanaian Jollof.jpeg" },
      { name: "All Drinks", type: "Drink", description: "Fresh juices, smoothies and local drinks", image: "Mango smoothie.jpeg" }
    ];
    categoryGrid.innerHTML = groups.map(group => {
      const count = PRODUCTS.filter(product => product.type === group.type).length;
      return `<a class="category category-photo" href="kitchen.html?type=${group.type}" style="--category-image:url('${group.image}')">
        <span class="category-name">${group.name}</span>
        <span class="category-count">${count} items · ${group.description}</span>
      </a>`;
    }).join("");
  }
});
