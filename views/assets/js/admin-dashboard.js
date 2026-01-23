// Admin Dashboard Functionality

/**
 * Load dashboard statistics
 */
function loadDashboardStats() {
    const products = []; // getProducts();
    const orders = []; // getOrders();
    const users = []; // getUsers();
    
    // Calculate statistics
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalUsers = users.length;
    
    // Update UI
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2) + '€';
    document.getElementById('totalUsers').textContent = totalUsers;
    
    // Load recent orders
    loadRecentOrders(orders);
    
    // Load low stock products
    loadLowStockProducts(products);
}

/**
 * Load recent orders
 */
function loadRecentOrders(orders) {
    const recentOrdersContainer = document.getElementById('recentOrders');
    const recent = orders.slice(-5).reverse();
    
    if (recent.length === 0) {
        recentOrdersContainer.innerHTML = '<p class="text-muted">Aucune commande</p>';
        return;
    }
    
    recentOrdersContainer.innerHTML = `
        <div class="list-group">
            ${recent.map(order => `
                <a href="orders.html?id=${order.id}" class="list-group-item list-group-item-action">
                    <div class="d-flex w-100 justify-content-between">
                        <strong>#${order.id}</strong>
                        <span class="badge bg-info">${order.status}</span>
                    </div>
                    <small class="text-muted">${order.total.toFixed(2)}€ - ${new Date(order.date).toLocaleDateString('fr-FR')}</small>
                </a>
            `).join('')}
        </div>
    `;
}

/**
 * Load low stock products
 */
function loadLowStockProducts(products) {
    const lowStockTable = document.getElementById('lowStockTable');
    const lowStock = products.filter(p => p.stock < 5).sort((a, b) => a.stock - b.stock);
    
    if (lowStock.length === 0) {
        lowStockTable.innerHTML = `
            <thead>
                <tr>
                    <th>Produit</th>
                    <th>Stock</th>
                    <th>Prix</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td colspan="3" class="text-center text-muted">Tous les produits ont un bon stock</td>
                </tr>
            </tbody>
        `;
        return;
    }
    
    lowStockTable.innerHTML = `
        <thead>
            <tr>
                <th>Produit</th>
                <th>Stock</th>
                <th>Prix</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            ${lowStock.map(product => `
                <tr>
                    <td>${product.name}</td>
                    <td><span class="badge bg-warning text-dark">${product.stock}</span></td>
                    <td>${product.price.toFixed(2)}€</td>
                    <td>
                        <a href="products.html?action=edit&id=${product.id}" class="btn btn-sm btn-outline-primary">
                            <i class="bi bi-pencil"></i> Modifier
                        </a>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = {}; // getUser();
    
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
        return;
    }
    
    loadDashboardStats();
    const updateCartCount = () => {}; // updateCartCount();
    updateCartCount();
});
