
let cart = [];

let buttons = document.querySelectorAll(".add-btn");

let cartCount = document.getElementById("cart-count");

let cartItems = document.getElementById("cart-items");

let totalDisplay = document.getElementById("total");




buttons.forEach((button) => {

    button.addEventListener("click", () => {

        let product = button.closest(".product");

        let name = product.querySelector("h3").innerText;

        let price = Number(
            product.querySelector("h4").innerText
                .replace("₹", "")
                .replace(",", "")
        );

        let existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        updateCart();

    });

});



function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty.</p>';

    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        count += item.quantity;

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
            </div>

            <div class="quantity">

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

            </div>

            <button class="remove-btn"
            onclick="removeItem(${index})">
                Remove
            </button>

        `;

        cartItems.appendChild(div);

    });

    cartCount.innerText = `Cart (${count})`;

    totalDisplay.innerText =
        `Total: ₹${total.toLocaleString("en-IN")}`;

}




function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}



function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}
