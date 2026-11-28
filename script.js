// Shopping Cart Array

let cart = [];


// Add Product to Cart

function addToCart(name, price) {

    const product = {
        name: name,
        price: price
    };

    cart.push(product);

    updateCart();

    alert(name + " added to your cart!");
}


// Update Cart

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    // Update Cart Count

    cartCount.textContent = cart.length;


    // Clear Previous Cart Items

    cartItems.innerHTML = "";


    let total = 0;


    // Check Empty Cart

    if (cart.length === 0) {

        cartItems.textContent =
            "Your cart is empty.";

    }


    // Display Cart Products

    cart.forEach((item, index) => {

        total += item.price;

        const div = document.createElement("div");

        div.className = "cart-item";

        const productInfo =
            document.createElement("span");

        productInfo.textContent =
            item.name + " - ₹" + item.price;

        const removeButton =
            document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.onclick = function () {
            removeFromCart(index);
        };

        div.appendChild(productInfo);

        div.appendChild(removeButton);

        cartItems.appendChild(div);

    });


    // Update Total Price

    cartTotal.textContent = total.toLocaleString("en-IN");

}


// Remove Product from Cart

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// Initial Cart Update

updateCart();