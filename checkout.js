
document.addEventListener("DOMContentLoaded", () => {
    const totalElement = document.getElementById("checkoutTotal");
    const itemsElement = document.getElementById("checkoutItems");
    const form = document.getElementById("checkoutForm");

    const cart = getCart();

    if (!cart.length) {
        itemsElement.innerHTML = `
      <p>Корзина бош. <a href="products.html">Менюдан тамак танда.</a></p>
    `;
        form.querySelector("button").disabled = true;
        form.querySelector("button").style.opacity = "0.5";
        totalElement.textContent = "0 сом";
        return;
    }

    totalElement.textContent = formatPrice(getCartTotal());

    itemsElement.innerHTML = cart.map(item => `
    <p style="margin-top:8px">
      ${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}
    </p>
  `).join("");

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const address = document.getElementById("customerAddress").value.trim();
        const comment = document.getElementById("customerComment").value.trim();

        if (!name || !phone || !address) {
            alert("Бардык керектүү талааларды толтур!");
            return;
        }

        const orderLines = cart.map(item =>
            `${item.name} x ${item.quantity} = ${item.price * item.quantity} сом`
        );

        const message = [
            "Саламатсызбы! ЖЕП-ТОЙдон заказ бергим келет.",
            "",
            "Кардардын аты: " + name,
            "Телефон: " + phone,
            "Дарек: " + address,
            "",
            "Заказ:",
            ...orderLines,
            "",
            "Жалпы сумма: " + getCartTotal() + " сом",
            "Кошумча маалымат: " + (comment || "Жок")
        ].join("\n");

        const whatsappNumber = "996557280212";
        const whatsappUrl = "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappUrl, "_blank");
    });
});

const qrImage = document.getElementById("orderQR");

if (qrImage) {
    const qrText = [
        "JEP-TOI ORDER",
        ...cart.map(item => `${item.name} x ${item.quantity}`),
        "TOTAL: " + getCartTotal() + " KGS"
    ].join("\n");

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
        encodeURIComponent(qrText);
}
