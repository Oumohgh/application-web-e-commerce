// Order Confirmation Page Functionality

/**
 * Get order ID from URL
 */
function getOrderIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

/**
 * Load order details
 */
function loadOrderDetails() {
    const orderId = getOrderIdFromURL();
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        document.getElementById('orderDetails').innerHTML = `
            <div class="alert alert-danger">
                <i class="bi bi-exclamation-circle"></i> Commande non trouvée
            </div>
        `;
        return;
    }
    
    const orderDate = new Date(order.date);
    const formattedDate = orderDate.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const orderDetailsHTML = `
        <div class="row">
            <div class="col-md-6">
                <p><strong>Numéro de commande:</strong> ${order.id}</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
            </div>
            <div class="col-md-6">
                <p><strong>Statut:</strong> <span class="badge bg-info">${order.status}</span></p>
                <p><strong>Adresse:</strong> ${order.address}</p>
            </div>
        </div>
    `;
    
    document.getElementById('orderDetails').innerHTML = orderDetailsHTML;
    
    // Load order items
    loadOrderItems(order);
    
    // Update summary
    document.getElementById('orderSubtotal').textContent = order.subtotal.toFixed(2);
    document.getElementById('orderShipping').textContent = order.shipping.toFixed(2);
    document.getElementById('orderTotal').textContent = order.total.toFixed(2);
}

/**
 * Load order items
 */
function loadOrderItems(order) {
    const orderItemsTable = document.getElementById('orderItems');
    
    const tableHTML = `
        <thead>
            <tr>
                <th>Produit</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th>Total</th>
            </tr>
        </thead>
        <tbody>
            ${order.items.map(item => `
                <tr>
                    <td>
                        <a href="../product-detail.html?id=${item.id}" class="text-decoration-none">${item.name}</a>
                    </td>
                    <td>${item.price.toFixed(2)}€</td>
                    <td>${item.quantity}</td>
                    <td>${(item.price * item.quantity).toFixed(2)}€</td>
                </tr>
            `).join('')}
        </tbody>
    `;
    
    orderItemsTable.innerHTML = tableHTML;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getUser();
    
    if (!currentUser) {
        window.location.href = 'cart.html';
        return;
    }
    
    loadOrderDetails();
    loadCategories();
    updateCartCount();
    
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

// Update cart count on storage change
window.addEventListener('storage', function() {
    updateCartCount();
});

// Declare variables before using them
function getOrders() {
    // Implementation for getOrders
    return [];
}

function getUser() {
    // Implementation for getUser
    return null;
}

function loadCategories() {
    // Implementation for loadCategories
}

function updateCartCount() {
    // Implementation for updateCartCount
}
