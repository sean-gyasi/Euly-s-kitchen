// Euly's Kitchen product catalogue. Prices are displayed in Ghana cedis (GH₵).
const PRODUCTS = [
  { id: 1, name: "Assorted Fried Rice", price: 50, category: "Rice Dishes", type: "Food", featured: true, image: "Assorted fried rice.jpeg", description: "Flavourful fried rice with fresh vegetables, egg, shredded chicken and sausage." },
  { id: 2, name: "Ghanaian Jollof Rice", price: 50, category: "Rice Dishes", type: "Food", featured: true, image: "Ghanaian Jollof.jpeg", description: "Aromatic Ghanaian jollof rice cooked in a rich tomato sauce and traditional spices." },
  { id: 3, name: "Grilled Chicken", price: 50, category: "Chicken & Sides", type: "Food", featured: true, image: "Grilled chicken.jpeg", description: "Juicy chicken seasoned with herbs and spices, then grilled to perfection." },
  { id: 4, name: "Fresh Salad", price: 30, category: "Salads", type: "Food", featured: true, image: "Salad.jpeg", description: "A refreshing mix of crunchy vegetables, boiled eggs and chicken." },
  { id: 5, name: "Indomie Stir Fry", price: 50, category: "Noodles", type: "Food", featured: true, image: "Indomie stir fry.jpeg", description: "Stir-fried Indomie noodles with vegetables, meat and tasty seasonings." },
  { id: 6, name: "Asana", price: 20, category: "Local Drinks", type: "Drink", featured: true, image: "Asana.jpeg", description: "A chilled traditional Ghanaian drink, perfect for a refreshing break." },
  { id: 7, name: "Pineapple & Ginger Juice", price: 20, category: "Fresh Juices", type: "Drink", featured: true, image: "Pinegg Juice.jpeg", description: "A refreshing blend of pineapple and ginger made for a bright, zesty taste." },
  { id: 8, name: "Watermelon Juice", price: 20, category: "Fresh Juices", type: "Drink", featured: true, image: "Watermelon Juice.jpeg", description: "Cool, naturally refreshing watermelon juice." },
  { id: 9, name: "Assorted Waakye", price: 50, category: "Local Ghanaian Meals", type: "Food", featured: true, image: "Assorted Waakye.jpeg", description: "Traditional waakye served with a tasty assortment of accompaniments." },
  { id: 10, name: "Banku with Okro Stew", price: 50, category: "Local Ghanaian Meals", type: "Food", featured: true, image: "Banku with okro stew.jpeg", description: "Ghanaian banku served with delicious okro stew." },
  { id: 11, name: "Banku with Tilapia", price: 100, category: "Local Ghanaian Meals", type: "Food", featured: true, image: "Banku with Tilapia.jpeg", description: "Banku served with seasoned tilapia for a satisfying Ghanaian meal." },
  { id: 12, name: "Fufu with Goat Meat Light Soup", price: 50, category: "Local Ghanaian Meals", type: "Food", featured: true, image: "Fufu light soup with goat meat.jpeg", description: "Soft fufu served with light soup and tender goat meat." },
  { id: 13, name: "Fresh Coconut Water", price: 20, category: "Local Drinks", type: "Drink", featured: true, image: "Fresh coconut water.jpeg", description: "Naturally refreshing coconut water." },
  { id: 14, name: "Mango Smoothie", price: 20, category: "Smoothies", type: "Drink", featured: true, image: "Mango smoothie.jpeg", description: "A creamy and refreshing mango smoothie made with fresh mangoes." },
  { id: 15, name: "Beans and Plantain", price: 50, category: "Local Ghanaian Meals", type: "Food", featured: true, image: "Beans and plantain.jpeg", description: "A satisfying serving of beans with sweet fried plantain." }
];

const CATEGORIES = [...new Set(PRODUCTS.map(product => product.category))];

function formatPrice(amount) {
  return new Intl.NumberFormat("en-GH", {
    style: "currency", currency: "GHS", minimumFractionDigits: 2
  }).format(amount);
}

function productMedia(product) {
  if (product.image) {
    return `<img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.hidden=false;">
      <div class="placeholder" hidden aria-hidden="true">${product.name.charAt(0)}</div>`;
  }
  return `<div class="placeholder" aria-hidden="true">${product.name.charAt(0)}</div>`;
}

function productCard(product) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(product)}</div>
      <div class="card-body">
        <p class="card-cat">${product.type} · ${product.category}</p>
        <h3 class="card-title">${product.name}</h3>
        <p class="card-desc">${product.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(product.price)}</span>
          <button class="btn btn-small" type="button" data-add="${product.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
