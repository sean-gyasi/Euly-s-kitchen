const CART_KEY = "eulys-kitchen-cart";

const Cart = {
  items() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  },
  add(id) {
    const items = this.items();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, quantity) {
    const items = this.items();
    if (quantity <= 0) delete items[id];
    else items[id] = quantity;
    this.save(items);
  },
  count() { return Object.values(this.items()).reduce((total, quantity) => total + quantity, 0); }
};

function renderCart() {
  const items = Cart.items();
  document.querySelectorAll("[data-cart-count]").forEach(element => element.textContent = Cart.count());
  const list = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");
  if (!list || !totalElement) return;

  const entries = Object.entries(items)
    .map(([id, quantity]) => ({ product: PRODUCTS.find(product => product.id === Number(id)), quantity }))
    .filter(entry => entry.product);

  if (!entries.length) {
    list.innerHTML = `<li class="cart-empty">Your cart is empty. Add a meal or drink to get started.</li>`;
    totalElement.textContent = formatPrice(0);
    return;
  }

  list.innerHTML = entries.map(({ product, quantity }) => `
    <li class="cart-item">
      <div class="cart-thumb">${productMedia(product)}</div>
      <div class="cart-info"><strong>${product.name}</strong><span>${formatPrice(product.price)}</span></div>
      <div class="qty">
        <button type="button" aria-label="Decrease ${product.name}" data-qty="${product.id}" data-delta="-1">−</button>
        <span>${quantity}</span>
        <button type="button" aria-label="Increase ${product.name}" data-qty="${product.id}" data-delta="1">+</button>
      </div>
    </li>`).join("");

  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  totalElement.textContent = formatPrice(total);
}

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => toast.classList.remove("show"), 2000);
}

function openCart(open) {
  const cart = document.getElementById("cart");
  if (!cart) return;
  document.body.classList.toggle("cart-open", open);
  cart.setAttribute("aria-hidden", String(!open));
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = PRODUCTS.find(item => item.id === Number(addButton.dataset.add));
    if (product) { Cart.add(product.id); showToast(`${product.name} added to your cart`); }
    return;
  }

  const quantityButton = event.target.closest("[data-qty]");
  if (quantityButton) {
    const id = Number(quantityButton.dataset.qty);
    Cart.setQty(id, (Cart.items()[id] || 0) + Number(quantityButton.dataset.delta));
    return;
  }

  if (event.target.closest("[data-cart-open]")) openCart(true);
  if (event.target.closest("[data-cart-close]")) openCart(false);
  if (event.target.closest("[data-checkout]")) {
    if (!Cart.count()) showToast("Your cart is empty.");
    else showToast("Your cart is ready. Contact Euly's Kitchen to confirm your order.");
  }
  if (event.target.closest(".nav-toggle")) {
    document.querySelector(".nav-links")?.classList.toggle("open");
  }
});

document.addEventListener("keydown", event => { if (event.key === "Escape") openCart(false); });
window.addEventListener("storage", event => { if (event.key === CART_KEY) renderCart(); });
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
