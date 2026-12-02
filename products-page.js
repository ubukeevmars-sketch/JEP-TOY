
document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("menuProducts");
    const filterBar = document.getElementById("filterBar");

    if (!menu || !filterBar) return;

    function showProducts(category) {
        const filtered = category === "Баары"
            ? window.PRODUCTS
            : window.PRODUCTS.filter(item => item.category === category);

        if (filtered.length === 0) {
            menu.innerHTML = '<div class="empty-state">Бул категорияда азырынча товар жок.</div>';
            return;
        }

        menu.innerHTML = filtered.map(product => `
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

    filterBar.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;

        filterBar.querySelectorAll(".filter-btn").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        showProducts(button.dataset.category);
    });

    menu.addEventListener("click", event => {
        const button = event.target.closest("[data-add]");
        if (!button) return;

        addToCart(button.dataset.add);
    });

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    const categoryButton = [...filterBar.querySelectorAll("[data-category]")]
        .find(button => button.dataset.category === requestedCategory);

    if (categoryButton) {
        categoryButton.click();
    } else {
        showProducts("Баары");
    }
});
