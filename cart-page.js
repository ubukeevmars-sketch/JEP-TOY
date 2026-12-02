
document.addEventListener("DOMContentLoaded", renderCart);

function renderCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");
    const summary = document.getElementById("cartSummary");

    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
      <div class="empty-state">
        <h2>🛒 Корзина азырынча бош</h2>
        <p style="margin:12px 0">Менюдан өзүңө жаккан тамактарды танда.</p>
        <a href="products.html" class="btn">МЕНЮГА ӨТҮҮ</a>
      </div>
    `;
        if (summary) summary.style.display = "none";
        return;
    }

    if (summary) summary.style.display = "block";

    container.innerHTML = cart.map(item => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}"
        onerror="this.src='https://placehold.co/200x150?text=Food'">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <span class="price">${formatPrice(item.price * item.quantity)}</span>
        <div class="quantity-controls">
          <button data-minus="${item.id}">−</button>
          <strong>${item.quantity}</strong>
          <button data-plus="${item.id}">+</button>
          <button class="remove-btn" data-remove="${item.id}">Өчүрүү</button>
        </div>
      </div>
    </article>
  `).join("");

    if (totalElement) {
        totalElement.textContent = formatPrice(getCartTotal());
    }

    container.querySelectorAll("[data-minus]").forEach(button => {
        button.addEventListener("click", () => changeQuantity(button.dataset.minus, -1));
    });

    container.querySelectorAll("[data-plus]").forEach(button => {
        button.addEventListener("click", () => changeQuantity(button.dataset.plus, 1));
    });

    container.querySelectorAll("[data-remove]").forEach(button => {
        button.addEventListener("click", () => removeFromCart(button.dataset.remove));
    });
}
