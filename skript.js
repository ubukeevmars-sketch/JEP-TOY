
document.addEventListener("DOMContentLoaded", () => {
    const featured = document.getElementById("featuredProducts");

    if (featured && window.PRODUCTS) {
        const popularIds = [1, 5, 9, 12, 15, 22];
        const popularProducts = window.PRODUCTS.filter(item =>
            popularIds.includes(item.id)
        );

        featured.innerHTML = popularProducts.map(product => `
      <article class="product-card">
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}"
               onerror="this.src='https://placehold.co/600x400?text=JEP-TOI'">
        </a>
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="product-bottom">
            <span class="price">${formatPrice(product.price)}</span>
            <button class="add-btn" data-add="${product.id}">
              + Корзинага
            </button>
          </div>
        </div>
      </article>
    `).join("");
    }

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-add]");
        if (button) {
            addToCart(button.dataset.add);
        }
    });
});
