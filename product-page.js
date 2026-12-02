
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("productDetails");
    const id = Number(new URLSearchParams(window.location.search).get("id"));
    const product = window.PRODUCTS.find(item => item.id === id);

    if (!product) {
        container.innerHTML = '<div class="empty-state">Товар табылган жок. <a href="products.html">Менюга кайтуу</a></div>';
        return;
    }

    document.title = product.name + " | ЖЕП-ТОЙ";

    container.innerHTML = `
    <div class="product-detail">
      <img src="${product.image}" alt="${product.name}"
        onerror="this.src='https://placehold.co/700x500?text=JEP-TOI'">
      <div>
        <p class="eyebrow">${product.category}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
        <h2 class="price" style="margin:22px 0">${formatPrice(product.price)}</h2>
        <button class="btn" id="addProduct">🛒 Корзинага кошуу</button>
        <p style="margin-top:20px">
          <a href="products.html">← Менюга кайтуу</a>
        </p>
      </div>
    </div>
  `;

    document.getElementById("addProduct").addEventListener("click", () => {
        addToCart(product.id);
    });
});
