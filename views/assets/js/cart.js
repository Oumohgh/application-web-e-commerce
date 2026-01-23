// Shopping Cart Page Functionality

const SHIPPING_THRESHOLD = 50;
const SHIPPING_COST = 9.99;

// Declare variables
let cart = [];
let orders = [];
let currentUser = null;
let bootstrap = window.bootstrap;

function getCart() {
    // Dummy implementation for demonstration purposes
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cartItems) {
    localStorage.setItem('cart', JSON.stringify(cartItems));
}

function getUser() {
    // Dummy implementation for demonstration purposes
    return JSON.parse(localStorage.getItem('user'));
}

function saveOrders(orderItems) {
    localStorage.setItem('orders', JSON.stringify(orderItems));
}

function showNotification(type, message) {
    // Dummy implementation for demonstration purposes
    console.log(`${type}: ${message}`);
}

function loadCategories() {
    // Dummy implementation for demonstration purposes
    console.log('Loading categories...');
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = getCart().length;
    }
}

/**
 * Load and display cart items
 */
function loadCart() {
    const cartItems = getCart();
    const cartTable = document.getElementById('cartTable');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    
    if (cartItems.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartTable.innerHTML = '';
        updateCartSummary();
        return;
    }
    
    emptyCartMessage.style.display = 'none';
    
    const tableHTML = `
        <table class="table">
            <thead>
                <tr>
                    <th>Produit</th>
                    <th>Prix unitaire</th>
                    <th>Quantité</th>
                    <th>Total</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${cartItems.map((item, index) => `
                    <tr>
                        <td>
                            <div class="d-flex align-items-center">
                                <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px; margin-right: 10px;">
                                <div>
                                    <a href="../product-detail.html?id=${item.id}" class="text-decoration-none">${item.name}</a>
                                </div>
                            </div>
                        </td>
                        <td>${item.price.toFixed(2)}€</td>
                        <td>
                            <div class="input-group" style="width: 90px;">
                                <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${index}, ${item.quantity - 1})">-</button>
                                <input type="number" class="form-control text-center" value="${item.quantity}" readonly style="font-size: 0.9rem;">
                                <button class="btn btn-outline-secondary btn-sm" onclick="updateCartQuantity(${index}, ${item.quantity + 1})">+</button>
                            </div>
                        </td>
                        <td>${(item.price * item.quantity).toFixed(2)}€</td>
                        <td>
                            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">
                                <i class="bi bi-trash"></i>
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    cartTable.innerHTML = tableHTML;
    updateCartSummary();
}

/**
 * Update cart item quantity
 */
function updateCartQuantity(index, newQuantity) {
    const cartItems = getCart();
    
    if (newQuantity < 1) {
        removeFromCart(index);
        return;
    }
    
    if (newQuantity > cartItems[index].maxStock) {
        showNotification('warning', `Seuls ${cartItems[index].maxStock} produits disponibles`);
        return;
    }
    
    cartItems[index].quantity = newQuantity;
    saveCart(cartItems);
    loadCart();
    updateCartCount();
}

/**
 * Remove item from cart
 */
function removeFromCart(index) {
    const cartItems = getCart();
    const removedItem = cartItems[index];
    cartItems.splice(index, 1);
    saveCart(cartItems);
    loadCart();
    updateCartCount();
    showNotification('info', `${removedItem.name} supprimé du panier`);
}

/**
 * Calculate and update cart summary
 */
function updateCartSummary() {
    const cartItems = getCart();
    
    let subtotal = 0;
    cartItems.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    // Calculate shipping
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;
    
    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('shipping').textContent = shipping.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);
}

/**
 * Proceed to checkout
 */
function proceedToCheckout() {
    currentUser = getUser();
    
    if (!currentUser) {
        const authModal = new bootstrap.Modal(document.getElementById('authModal'));
        authModal.show();
        showNotification('info', 'Veuillez vous connecter pour continuer');
        return;
    }
    
    const cartItems = getCart();
    if (cartItems.length === 0) {
        showNotification('error', 'Votre panier est vide');
        return;
    }
    
    // Create order
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const total = subtotal + shipping;
    
    const order = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        userId: currentUser.id,
        items: cartItems,
        subtotal: subtotal,
        shipping: shipping,
        total: total,
        status: 'pending',
        date: new Date().toISOString(),
        address: 'À compléter lors du paiement'
    };
    
    // Save order
    orders = getOrders();
    orders.push(order);
    saveOrders(orders);
    
    // Clear cart
    saveCart([]);
    updateCartCount();
    
    // Redirect to confirmation
    sessionStorage.setItem('lastOrderId', order.id);
    window.location.href = 'order-confirmation.html?id=' + order.id;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    loadCategories();
    updateCartCount();
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                sessionStorage.setItem('searchQuery', query);
                window.location.href = '../search-results.html';
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
});

// Update cart on storage change
window.addEventListener('storage', function() {
    loadCart();
    updateCartCount();
});
