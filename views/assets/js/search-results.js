// Search Results Page Functionality

/**
 * Get search query from sessionStorage
 */
function getSearchQuery() {
    return sessionStorage.getItem('searchQuery') || '';
}

/**
 * Perform search
 */
function performSearch() {
    const query = getSearchQuery();
    if (!query) {
        document.getElementById('searchResults').innerHTML = `
            <div class="col-12">
                <div class="alert alert-info">
                    <i class="bi bi-info-circle"></i> Entrez un terme de recherche
                </div>
            </div>
        `;
        return;
    }
    
    const results = window.searchProducts(query); // Assuming searchProducts is a global function
    const searchTitle = document.getElementById('searchTitle');
    searchTitle.textContent = `Résultats pour "${query}" (${results.length})`;
    
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="col-12">
                <div class="alert alert-warning">
                    <i class="bi bi-search"></i> Aucun produit trouvé pour "${query}"
                </div>
                <a href="catalog.html" class="btn btn-primary">Parcourir le catalogue</a>
            </div>
        `;
        return;
    }
    
    searchResults.innerHTML = results.map(product => `
        <div class="col-md-4 col-lg-3 mb-4">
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
    performSearch();
    window.loadCategories(); // Assuming loadCategories is a global function
    window.updateCartCount(); // Assuming updateCartCount is a global function
    
    // Populate search input with current query
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.value = getSearchQuery();
    }
    
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim();
            if (query) {
                sessionStorage.setItem('searchQuery', query);
                performSearch();
                document.getElementById('searchTitle').textContent = `Résultats pour "${query}"`;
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
