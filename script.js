let cart = [];

function toggleCart() {
    const cartPanel = document.getElementById('cart-panel');
    cartPanel.classList.toggle('open');
}

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }

    updateCartUI();
    alert(productName + " added to your cart!");
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalElement = document.getElementById('cart-total');

    cartItemsContainer.innerHTML = "";
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty</p>';
    } else {
        cart.forEach((item, index) => {
            totalItems += item.quantity;
            totalPrice += (item.price * item.quantity);

            const itemElement = document.createElement('div');
            itemElement.style.display = "flex";
            itemElement.style.justifyContent = "space-between";
            itemElement.style.marginBottom = "15px";
            itemElement.style.borderBottom = "1px solid #eee";
            itemElement.style.paddingBottom = "5px";

            itemElement.innerHTML = `
                <div>
                    <h4 style="font-size:0.9rem; color:#333;">${item.name}</h4>
                    <p style="font-size:0.8rem; color:#666;">₦${item.price.toLocaleString()} x ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${index})" style="background:#ff3333; color:white; border:none; padding:4px 8px; border-radius:4px; font-size:0.8rem;">Remove</button>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartCountElement.innerText = totalItems;
    cartTotalElement.innerText = totalPrice.toLocaleString();
}

function removeFromCart(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        cart.splice(index, 1);
    }
    updateCartUI();
}

// Full Secure Paystack API Integration
function startPayment() {
    let finalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    if (finalAmount === 0) {
        alert("Please add items to your cart before paying!");
        return;
    }

    let userEmail = prompt("Please enter your email address for your receipt:", "customer@email.com");
    if (!userEmail) return;

    let handler = PaystackPop.setup({
        key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Default public test key
        email: userEmail,
        amount: finalAmount * 100, // Converts Naira value into Kobo
        currency: 'NGN',
        ref: 'ADIRE_' + Math.floor((Math.random() * 1000000000) + 1),
        callback: function(response) {
            alert('Thank you! Payment Successful. Reference: ' + response.reference);
            cart = [];
            updateCartUI();
            toggleCart();
        },
        onClose: function() {
            alert('Transaction cancelled.');
        }
    });

    handler.openIframe();
}
