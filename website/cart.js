// Cart Page Handler
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    setupAccountButton();
});

function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        checkoutBtn.disabled = true;
        updateSummary(0);
        return;
    }

    cartItemsContainer.style.display = 'block';
    emptyCart.style.display = 'none';
    checkoutBtn.disabled = false;

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        const price = parseFloat(item.price.replace(/[^\d.,]/g, '').replace(',', '.'));
        const total = price * item.quantity;
        
        return `
            <div class="cart-item" data-index="${index}">
                <div class="cart-item-image">
                    <img src="https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=200&h=250&fit=crop" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">${item.price}</p>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn minus" onclick="updateQuantity(${index}, -1)">−</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn plus" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <div class="cart-item-total">
                    <span class="item-total">${total.toFixed(2).replace('.', ',')} TL</span>
                </div>
                <button class="cart-item-remove" onclick="removeItem(${index})" aria-label="Remove item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        `;
    }).join('');

    updateSummary();
}

function updateQuantity(index, change) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        
        // Update cart count in navigation
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }
    }
}

function removeItem(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    
    // Update cart count in navigation
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
}

function updateSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;

    cart.forEach(item => {
        const price = parseFloat(item.price.replace(/[^\d.,]/g, '').replace(',', '.'));
        subtotal += price * item.quantity;
    });

    const total = subtotal; // Shipping is free

    document.getElementById('subtotal').textContent = subtotal.toFixed(2).replace('.', ',') + ' TL';
    document.getElementById('total').textContent = total.toFixed(2).replace('.', ',') + ' TL';
}

function setupAccountButton() {
    const accountBtn = document.querySelector('.account-btn');
    if (accountBtn) {
        accountBtn.addEventListener('click', () => {
            if (auth && auth.isAuthenticated()) {
                window.location.href = 'profile.html';
            } else {
                window.location.href = 'login.html';
            }
        });
    }
}

// Checkout button handler
document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', async () => {
            if (auth && auth.isAuthenticated()) {
                await processCheckout();
            } else {
                if (confirm('You need to login to checkout. Would you like to login now?')) {
                    window.location.href = 'login.html';
                }
            }
        });
    }
});

async function processCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    try {
        const user = await auth.getCurrentUser();
        if (!user || !supabase) {
            alert('Error: Please try logging in again.');
            return;
        }

        // Calculate total
        let totalAmount = 0;
        cart.forEach(item => {
            const price = parseFloat(item.price.replace(/[^\d.,]/g, '').replace(',', '.'));
            totalAmount += price * item.quantity;
        });

        // Create order
        const { data: order, error: orderError } = await supabase
            .from('orders')
            .insert([
                {
                    user_id: user.id,
                    total_amount: totalAmount.toFixed(2),
                    status: 'pending',
                    shipping_address: null
                }
            ])
            .select()
            .single();

        if (orderError) {
            throw orderError;
        }

        // Create order items
        const orderItems = cart.map(item => {
            const price = parseFloat(item.price.replace(/[^\d.,]/g, '').replace(',', '.'));
            return {
                order_id: order.id,
                product_name: item.name,
                product_price: price.toFixed(2),
                quantity: item.quantity
            };
        });

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems);

        if (itemsError) {
            throw itemsError;
        }

        // Clear cart
        localStorage.setItem('cart', JSON.stringify([]));
        if (typeof updateCartCount === 'function') {
            updateCartCount();
        }

        // Show success message
        alert(`Order placed successfully! Order #${order.id.substring(0, 8)}\n\nTotal: ${totalAmount.toFixed(2).replace('.', ',')} TL\n\nYou can view your order in your profile.`);
        
        // Redirect to profile
        window.location.href = 'profile.html';
    } catch (error) {
        console.error('Checkout error:', error);
        alert('Error processing checkout. Please try again.');
    }
}

