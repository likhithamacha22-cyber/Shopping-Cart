// ===============================
// Registration
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let user = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            mobile: document.getElementById("mobile").value,
            password: document.getElementById("password").value,
            address: document.getElementById("address").value
        };

        let confirmPassword = document.getElementById("confirmPassword").value;

        if (user.password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        localStorage.setItem("user", JSON.stringify(user));

        alert("Registration Successful!");
        window.location.href = "login.html";
    });
}


// ===============================
// Login
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let email = document.getElementById("loginEmail").value;
        let password = document.getElementById("loginPassword").value;

        let user = JSON.parse(localStorage.getItem("user"));

        if (
            user &&
            email === user.email &&
            password === user.password
        ) {
            alert("Login Successful!");
            window.location.href = "catalog.html";
        } else {
            alert("Invalid Email or Password!");
        }

    });

}


// ===============================
// Shopping Cart
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(productName, price) {

    cart.push({
        product: productName,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(productName + " added to cart successfully!");
}

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item){

        total += item.price;

        cartItems.innerHTML += `
            <tr>
                <td>${item.product}</td>
                <td>₹${item.price}</td>
            </tr>
        `;

    });

    document.getElementById("totalPrice").innerHTML =
        "Total : ₹" + total;
}


function clearCart(){

    localStorage.removeItem("cart");

    cart = [];

    displayCart();

    alert("Cart Cleared!");

}


// Automatically display cart items
displayCart();