
// ==================================
// 1. СОХРАНЕНИЕ КОРЗИНЫ
// ==================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("coffeeCart")) || [];
} catch (error) {
    cart = [];
}

function saveCart() {
    localStorage.setItem("coffeeCart", JSON.stringify(cart));
}

// ==================================
// 2. ОТОБРАЖЕНИЕ КОРЗИНЫ
// ==================================

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!cartItems || !totalElement) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.textContent = "Корзина пока пуста";
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = item.name + " × " + item.quantity;

        const price = document.createElement("strong");
        price.textContent =
            (item.price * item.quantity) + " ₸";

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Удалить";

        remove.addEventListener("click", function() {
            cart.splice(index, 1);
            saveCart();
            updateCart();
        });

        div.append(name, price, remove);
        cartItems.appendChild(div);
    });

    totalElement.textContent = total;
}

// ==================================
// 3. ДОБАВЛЕНИЕ ТОВАРОВ
// ==================================

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(
            item => item.name === name
        );

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        alert(name + " добавлен в корзину!");

    });

});

// ==================================
// 4. ПЕРЕКЛЮЧЕНИЕ КАТЕГОРИЙ
// ==================================

const categoryButtons =
    document.querySelectorAll(".category");

const products =
    document.querySelectorAll(".product");

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

});

// ==================================
// 5. ОЧИСТКА КОРЗИНЫ
// ==================================

const clearButton =
    document.getElementById("clear-cart");

if (clearButton) {

    clearButton.addEventListener("click", function() {

        cart = [];

        saveCart();
        updateCart();

    });

}

// ==================================
// 6. ОФОРМЛЕНИЕ ЗАКАЗА
// ==================================

const orderForm =
    document.getElementById("order-form");

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("customer-name").value.trim();

        const phone =
            document.getElementById("customer-phone").value.trim();

        // Проверяем корзину
        if (cart.length === 0) {
            alert("Сначала добавьте товары в корзину!");
            return;
        }

        // Считаем стоимость заказа
        const totalPrice = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        // Получаем элементы уведомления
        const successMessage =
            document.getElementById("order-success");

        const successText =
            document.getElementById("success-text");

        // Показываем результат
        successText.textContent =
            "Спасибо, " + name +
            "! Ваш заказ на сумму " +
            totalPrice + " ₸ принят. Телефон: " + phone;

        successMessage.hidden = false;

        // Очищаем корзину
        cart = [];

        saveCart();
        updateCart();

        // Очищаем форму
        orderForm.reset();

        // Прокручиваем к уведомлению
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}

// ==================================
// 7. ЗАПУСК
// ==================================

updateCart();