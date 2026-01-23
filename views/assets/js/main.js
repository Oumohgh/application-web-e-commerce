// Main JavaScript for homepage and common functionality

/**
 * Load popular products on homepage
 */
function loadPopularProducts() {
    const productsContainer = document.getElementById('popularProducts');
    if (!productsContainer) return;
    
    const products = window.products; // Declare getProducts variable
    const popularProducts = products.slice(0, 6); // Show first 6 products
    
    productsContainer.innerHTML = popularProducts.map(product => `
        <div class="col-md-4 col-lg-2 mb-4">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${product.name}</h6>
                    <p class="card-text text-muted small mb-2">${product.category}</p>
                    <div class="mb-2">
                        <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}">
                            ${product.stock > 0 ? `${product.stock} en stock` : 'Indisponible'}
                        </span>
                    </div>
                    <p class="text-primary fw-bold mb-2">${product.price.toFixed(2)}€</p>
                    <div class="mt-auto">
                        <button class="btn btn-sm btn-primary w-100" onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus"></i> Ajouter
                        </button>
                        <a href="pages/product-detail.html?id=${product.id}" class="btn btn-sm btn-outline-secondary w-100 mt-2">
                            Détails
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Load categories
 */
function loadCategories() {
    const categoriesSection = document.getElementById('categoriesSection');
    const categoryDropdownMenu = document.getElementById('categoryDropdownMenu');
    
    const categories = window.categories; // Declare getCategories variable
    
    // Load categories section
    if (categoriesSection) {
        categoriesSection.innerHTML = categories.map(category => `
            <div class="col-md-3 mb-4">
                <a href="pages/catalog.html?category=${category.slug}" class="text-decoration-none">
                    <div class="card category-card text-center h-100">
                        <div class="card-body">
                            <i class="bi ${category.icon} display-4 text-primary mb-3"></i>
                            <h5 class="card-title">${category.name}</h5>
                            <p class="text-muted">Découvrir</p>
                        </div>
                    </div>
                </a>
            </div>
        `).join('');
    }
    
    // Load dropdown menu
    if (categoryDropdownMenu) {
        categoryDropdownMenu.innerHTML = categories.map(category => `
            <li><a class="dropdown-item" href="pages/catalog.html?category=${category.slug}">${category.name}</a></li>
        `).join('');
    }
}

/**
 * Add product to cart
 */
function addToCart(productId) {
    const products = window.products; // Declare getProducts variable
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showNotification('error', 'Produit non trouvé');
        return;
    }
    
    if (product.stock === 0) {
        showNotification('error', 'Produit indisponible');
        return;
    }
    
    const cart = window.cart; // Declare getCart variable
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        if (cartItem.quantity < product.stock) {
            cartItem.quantity++;
        } else {
            showNotification('warning', 'Quantité maximale atteinte');
            return;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image,
            maxStock: product.stock
        });
    }
    
    window.saveCart(cart); // Declare saveCart variable
    updateCartCount();
    showNotification('success', `${product.name} ajouté au panier`);
}

/**
 * Update cart count badge
 */
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const cart = window.cart; // Declare getCart variable
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

/**
 * Search products
 */
function searchProducts(query) {
    const products = window.products; // Declare getProducts variable
    return products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
}

/**
 * Filter products by category
 */
function filterProductsByCategory(category) {
    const products = window.products; // Declare getProducts variable
    if (!category) return products;
    return products.filter(p => p.category === category);
}

/**
 * Format price
 */
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

/**
 * Show notification (same as in auth.js but repeated for consistency)
 */
function showNotification(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : type === 'warning' ? 'warning' : 'info'} position-fixed`;
    alertDiv.style.top = '100px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '2000';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `<i class="bi bi-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i> ${message}`;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadPopularProducts();
    loadCategories();
    updateCartCount();
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                // Store search query in sessionStorage and redirect
                sessionStorage.setItem('searchQuery', query);
                window.location.href = 'pages/search-results.html';
            }
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
});

// Update cart count whenever storage changes
window.addEventListener('storage', function() {
    updateCartCount();
});

// Declare global variables for products, cart, and saveCart function
window.products = []; // Example data
window.cart = []; // Example data
window.saveCart = function(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
};

// Declare global variable for categories
window.categories = []; // Example data
