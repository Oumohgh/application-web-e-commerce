// Product Detail Page Functionality

/**
 * Get product ID from URL
 */
function getProductIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

/**
 * Load product details
 */
function loadProductDetail() {
    const productId = getProductIdFromURL();
    const products = window.products; // Assuming products are stored in window object
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('productContainer').innerHTML = `
            <div class="alert alert-danger">
                <i class="bi bi-exclamation-circle"></i> Produit non trouvé
            </div>
            <a href="catalog.html" class="btn btn-primary">Retour au catalogue</a>
        `;
        return;
    }
    
    const productHTML = `
        <div class="row">
            <div class="col-md-6 mb-4">
                <img src="${product.image}" class="img-fluid rounded" alt="${product.name}" style="max-height: 500px; object-fit: cover; width: 100%;">
            </div>
            <div class="col-md-6">
                <h1 class="mb-3">${product.name}</h1>
                
                <div class="mb-3">
                    <span class="badge bg-primary">${product.category}</span>
                    ${product.rating ? `<span class="badge bg-warning text-dark ms-2"><i class="bi bi-star-fill"></i> ${product.rating}/5</span>` : ''}
                </div>
                
                <h3 class="text-primary fw-bold mb-3">${product.price.toFixed(2)}€</h3>
                
                <div class="mb-4">
                    <h6>Description</h6>
                    <p>${product.description}</p>
                </div>
                
                <div class="row mb-4">
                    <div class="col-md-6">
                        <h6>Disponibilité</h6>
                        <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'} fs-6">
                            ${product.stock > 0 ? `${product.stock} en stock` : 'Indisponible'}
                        </span>
                    </div>
                </div>
                
                <div class="mb-4">
                    <h6>Quantité</h6>
                    <div class="input-group mb-3" style="width: 120px;">
                        <button class="btn btn-outline-secondary" type="button" id="decreaseQty">-</button>
                        <input type="number" class="form-control text-center" id="quantity" value="1" min="1" readonly>
                        <button class="btn btn-outline-secondary" type="button" id="increaseQty">+</button>
                    </div>
                </div>
                
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-lg" id="addToCartBtn" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="bi bi-cart-plus"></i> Ajouter au panier
                    </button>
                    <button class="btn btn-outline-secondary btn-lg" id="buyNowBtn" ${product.stock === 0 ? 'disabled' : ''}>
                        <i class="bi bi-lightning-charge"></i> Acheter maintenant
                    </button>
                </div>
                
                <div class="mt-4 p-3 bg-light rounded">
                    <h6><i class="bi bi-shield-check"></i> Garantie</h6>
                    <p class="mb-0 small">Garantie 2 ans sur tous les produits</p>
                </div>
                
                <div class="mt-3 p-3 bg-light rounded">
                    <h6><i class="bi bi-truck"></i> Livraison gratuite</h6>
                    <p class="mb-0 small">Pour les commandes supérieures à 50€</p>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('productContainer').innerHTML = productHTML;
    
    // Update breadcrumb
    const categories = window.categories; // Assuming categories are stored in window object
    const category = categories.find(c => c.slug === product.category);
    const breadcrumb = document.getElementById('breadcrumbCategory');
    if (breadcrumb && category) {
        breadcrumb.innerHTML = `
            <a href="catalog.html?category=${product.category}">${category.name}</a>
            <span class="breadcrumb-item active">${product.name}</span>
        `;
    }
    
    // Setup event listeners for quantity
    document.getElementById('decreaseQty').addEventListener('click', function() {
        const qty = parseInt(document.getElementById('quantity').value);
        if (qty > 1) {
            document.getElementById('quantity').value = qty - 1;
        }
    });
    
    document.getElementById('increaseQty').addEventListener('click', function() {
        const qty = parseInt(document.getElementById('quantity').value);
        if (qty < product.stock) {
            document.getElementById('quantity').value = qty + 1;
        }
    });
    
    // Add to cart button
    document.getElementById('addToCartBtn').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity').value);
        addProductToCart(product.id, quantity);
    });
    
    // Buy now button
    document.getElementById('buyNowBtn').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity').value);
        addProductToCart(product.id, quantity);
        window.location.href = 'client/cart.html';
    });
    
    // Load related products
    loadRelatedProducts(product.category, product.id);
}

/**
 * Add product to cart with quantity
 */
function addProductToCart(productId, quantity) {
    const products = window.products; // Assuming products are stored in window object
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        showNotification('error', 'Produit non trouvé');
        return;
    }
    
    if (product.stock === 0) {
        showNotification('error', 'Produit indisponible');
        return;
    }
    
    if (quantity > product.stock) {
        showNotification('error', `Seuls ${product.stock} produits sont disponibles`);
        return;
    }
    
    const cart = window.cart || []; // Assuming cart is stored in window object
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        if (cartItem.quantity + quantity <= product.stock) {
            cartItem.quantity += quantity;
        } else {
            showNotification('warning', `Seuls ${product.stock - cartItem.quantity} produits supplémentaires sont disponibles`);
            cartItem.quantity = product.stock;
        }
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.image,
            maxStock: product.stock
        });
    }
    
    window.cart = cart; // Update cart in window object
    updateCartCount();
    showNotification('success', `${quantity}x ${product.name} ajouté au panier`);
}

/**
 * Load related products
 */
function loadRelatedProducts(category, excludeProductId) {
    const products = window.products; // Assuming products are stored in window object
    const related = products.filter(p => 
        p.category === category && p.id !== excludeProductId
    ).slice(0, 4);
    
    const relatedContainer = document.getElementById('relatedProducts');
    
    if (related.length === 0) {
        relatedContainer.innerHTML = '<div class="col-12"><p class="text-muted">Aucun produit similaire trouvé</p></div>';
        return;
    }
    
    relatedContainer.innerHTML = related.map(product => `
        <div class="col-md-3 col-lg-3 mb-4">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title">${product.name}</h6>
                    <p class="card-text text-muted small mb-2">${product.category}</p>
                    ${product.rating ? `<div class="mb-2"><small class="text-warning"><i class="bi bi-star-fill"></i> ${product.rating}/5</small></div>` : ''}
                    <div class="mb-2">
                        <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}">
                            ${product.stock > 0 ? `${product.stock} en stock` : 'Indisponible'}
                        </span>
                    </div>
                    <p class="text-primary fw-bold mb-2">${product.price.toFixed(2)}€</p>
                    <div class="mt-auto">
                        <button class="btn btn-sm btn-primary w-100" onclick="addToCart(${product.id});" ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="bi bi-cart-plus"></i> Ajouter
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-sm btn-outline-secondary w-100 mt-2">
                            Détails
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProductDetail();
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
                window.location.href = 'search-results.html';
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

// Helper functions
function getProducts() {
    return window.products; // Assuming products are stored in window object
}

function getCategories() {
    return window.categories; // Assuming categories are stored in window object
}

function showNotification(type, message) {
    alert(`${type.toUpperCase()}: ${message}`);
}

function getCart() {
    return window.cart || []; // Assuming cart is stored in window object
}

function saveCart(cart) {
    window.cart = cart; // Update cart in window object
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = window.cart ? window.cart.length : 0;
    }
}

function loadCategories() {
    // Assuming categories are loaded and stored in window object
}

function addToCart(productId) {
    const quantity = 1; // Default quantity
    addProductToCart(productId, quantity);
}
