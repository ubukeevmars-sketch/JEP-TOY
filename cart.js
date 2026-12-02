image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700"

function getCart() {
    return JSON.parse(localStorage.getItem("jeptoi_cart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("jeptoi_cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(id) {
    const product = window.PRODUCTS.find(item => item.id === Number(id));
    if (!product) return;

    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);
    alert(product.name + " корзинага кошулду!");
}

function updateCartCount() {
    const countElement = document.getElementById("cartCount");
    if (!countElement) return;

    const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
    countElement.textContent = total;
}

function changeQuantity(id, amount) {
    const cart = getCart();
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    const updatedCart = cart.filter(product => product.quantity > 0);
    saveCart(updatedCart);

    if (typeof renderCart === "function") {
        renderCart();
    }
}

function removeFromCart(id) {
    const cart = getCart().filter(item => item.id !== Number(id));
    saveCart(cart);

    if (typeof renderCart === "function") {
        renderCart();
    }
}

function getCartTotal() {
    return getCart().reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);
}

function formatPrice(price) {
    return Number(price).toLocaleString("ru-RU") + " сом";
}

document.addEventListener("DOMContentLoaded", updateCartCount);
