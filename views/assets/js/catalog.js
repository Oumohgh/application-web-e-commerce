// Catalog page functionality

const ITEMS_PER_PAGE = 12;
let currentPage = 1;
let filteredProducts = [];
let sortOrder = 'name-asc';

// Declare necessary functions
function getCategories() {
    // Dummy implementation for demonstration purposes
    return [
        { name: 'Category 1', slug: 'cat1' },
        { name: 'Category 2', slug: 'cat2' },
        { name: 'Category 3', slug: 'cat3' }
    ];
}

function getProducts() {
    // Dummy implementation for demonstration purposes
    return [
        { id: 1, name: 'Product 1', category: 'cat1', price: 19.99, stock: 5, rating: 4.5 },
        { id: 2, name: 'Product 2', category: 'cat2', price: 29.99, stock: 0, rating: 3.5 },
        { id: 3, name: 'Product 3', category: 'cat3', price: 9.99, stock: 10, rating: 4.0 }
    ];
}

function updateCartCount() {
    // Dummy implementation for demonstration purposes
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = '0'; // Example cart count
    }
}

/**
 * Initialize catalog page
 */
function initCatalog() {
    loadCategories();
    updateCartCount();
    applyFilters();
    setupEventListeners();
}

/**
 * Load category filters
 */
function loadCategories() {
    const categoryFilter = document.getElementById('categoryFilter');
    const categoryDropdownMenu = document.getElementById('categoryDropdownMenu');
    
    const categories = getCategories();
    
    // Load filter checkboxes
    if (categoryFilter) {
        categoryFilter.innerHTML = `
            <div class="form-check">
                <input class="form-check-input category-checkbox" type="checkbox" value="" id="allCategories" checked>
                <label class="form-check-label" for="allCategories">
                    Toutes les catégories
                </label>
            </div>
            ${categories.map(cat => `
                <div class="form-check">
                    <input class="form-check-input category-checkbox" type="checkbox" value="${cat.slug}" id="cat-${cat.slug}">
                    <label class="form-check-label" for="cat-${cat.slug}">
                        ${cat.name}
                    </label>
                </div>
            `).join('')}
        `;
        
        // Add event listeners to category checkboxes
        document.querySelectorAll('.category-checkbox').forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                if (this.id === 'allCategories') {
                    if (this.checked) {
                        document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);
                        this.checked = true;
                    }
                } else {
                    document.getElementById('allCategories').checked = false;
                }
            });
        });
    }
    
    // Load dropdown menu
    if (categoryDropdownMenu) {
        categoryDropdownMenu.innerHTML = categories.map(category => `
            <li><a class="dropdown-item" href="catalog.html?category=${category.slug}">${category.name}</a></li>
        `).join('');
    }
}

/**
 * Get selected categories
 */
function getSelectedCategories() {
    const checkboxes = document.querySelectorAll('.category-checkbox:checked');
    const categories = [];
    
    checkboxes.forEach(checkbox => {
        if (checkbox.value) { // Exclude "all" checkbox
            categories.push(checkbox.value);
        }
    });
    
    return categories;
}

/**
 * Apply all filters
 */
function applyFilters() {
    const products = getProducts();
    const selectedCategories = getSelectedCategories();
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const inStockOnly = document.getElementById('inStock').checked;
    
    // Get category from URL if exists
    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get('category');
    
    filteredProducts = products.filter(product => {
        // Category filter
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const urlCategoryMatch = !urlCategory || product.category === urlCategory;
        
        // Price filter
        const priceMatch = product.price >= minPrice && product.price <= maxPrice;
        
        // Stock filter
        const stockMatch = !inStockOnly || product.stock > 0;
        
        return categoryMatch && urlCategoryMatch && priceMatch && stockMatch;
    });
    
    // Apply sorting
    sortProducts();
    
    // Reset pagination
    currentPage = 1;
    
    // Render products
    renderProducts();
    renderPagination();
}

/**
 * Sort products
 */
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value || sortOrder;
    
    switch (sortValue) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            break;
    }
}

/**
 * Render products on current page
 */
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    if (paginatedProducts.length === 0) {
        productsGrid.innerHTML = '<div class="col-12"><div class="alert alert-info">Aucun produit trouvé.</div></div>';
        return;
    }
    
    productsGrid.innerHTML = paginatedProducts.map(product => `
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
                        <button class="btn btn-sm btn-primary w-100" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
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

/**
 * Render pagination
 */
function renderPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage - 1}); return false;">Précédent</a>
        </li>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `
                <li class="page-item ${currentPage === i ? 'active' : ''}">
                    <a class="page-link" href="#" onclick="goToPage(${i}); return false;">${i}</a>
                </li>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="goToPage(${currentPage + 1}); return false;">Suivant</a>
        </li>
    `;
    
    pagination.innerHTML = paginationHTML;
}

/**
 * Go to specific page
 */
function goToPage(page) {
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderProducts();
        renderPagination();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    const filterBtn = document.getElementById('filterBtn');
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    const sortSelect = document.getElementById('sortSelect');
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (filterBtn) {
        filterBtn.addEventListener('click', applyFilters);
    }
    
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', function() {
            document.getElementById('allCategories').checked = true;
            document.querySelectorAll('.category-checkbox:not(#allCategories)').forEach(cb => cb.checked = false);
            document.getElementById('minPrice').value = '';
            document.getElementById('maxPrice').value = '';
            document.getElementById('inStock').checked = true;
            document.getElementById('sortSelect').value = 'name-asc';
            applyFilters();
        });
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortOrder = this.value;
            currentPage = 1;
            sortProducts();
            renderProducts();
            renderPagination();
        });
    }
    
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
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initCatalog();
});

// Update cart count on storage change
window.addEventListener('storage', function() {
    updateCartCount();
});

// Dummy function for addToCart
function addToCart(productId) {
    // Dummy implementation for demonstration purposes
    console.log(`Product ${productId} added to cart.`);
}
