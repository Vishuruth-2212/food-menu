
let cart = [];

function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity} = ₹${itemTotal}</p>
                </div>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button class="remove-btn"
                    onclick="removeItem(${index})">Remove</button>

                </div>

            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}

function placeOrder() {

    if (cart.length === 0) {
        alert("Your cart is empty! Please add food first.");
        return;
    }

    let total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    alert("Your order has been placed!\nTotal Amount: ₹" + total);

    cart = [];

    displayCart();
}
