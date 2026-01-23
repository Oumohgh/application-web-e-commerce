// Orders Page Functionality

/**
 * Load user orders
 */
function loadUserOrders() {
    const currentUser = window.currentUser; // Assuming getUser is a global variable
    const ordersContainer = document.getElementById('ordersContainer');
    
    if (!currentUser) {
        window.location.href = 'cart.html';
        return;
    }
    
    const orders = window.orders; // Assuming getOrders is a global variable
    const userOrders = orders.filter(order => order.userId === currentUser.id);
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="alert alert-info">
                <i class="bi bi-inbox"></i> Vous n'avez pas encore de commandes
            </div>
            <a href="../catalog.html" class="btn btn-primary">Découvrir nos produits</a>
        `;
        return;
    }
    
    ordersContainer.innerHTML = userOrders.map(order => {
        const orderDate = new Date(order.date);
        const formattedDate = orderDate.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
        
        return `
            <div class="card mb-3">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-md-6">
                            <h6 class="card-title mb-2">Commande #${order.id}</h6>
                            <p class="text-muted small mb-1">
                                <i class="bi bi-calendar"></i> ${formattedDate}
                            </p>
                            <p class="text-muted small mb-0">
                                <i class="bi bi-box"></i> ${itemCount} article(s)
                            </p>
                        </div>
                        <div class="col-md-3">
                            <p class="mb-1"><strong>${order.total.toFixed(2)}€</strong></p>
                            <p class="text-muted small mb-0">
                                <span class="badge bg-info">${order.status}</span>
                            </p>
                        </div>
                        <div class="col-md-3 text-end">
                            <a href="order-confirmation.html?id=${order.id}" class="btn btn-sm btn-outline-primary">
                                <i class="bi bi-eye"></i> Détails
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = window.currentUser; // Assuming getUser is a global variable
    
    if (!currentUser) {
        window.location.href = 'cart.html';
        return;
    }
    
    loadUserOrders();
    window.loadCategories(); // Assuming loadCategories is a global function
    window.updateCartCount(); // Assuming updateCartCount is a global function
    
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
    window.updateCartCount(); // Assuming updateCartCount is a global function
});
