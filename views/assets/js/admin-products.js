// Admin Products Management Functionality

let editingProductId = null;
let deleteProductId = null;

// Declare variables before using them
function getProducts() {
    // Mock implementation
    return [
        { id: 1, name: 'Product 1', category: 'Category 1', price: 19.99, stock: 10, rating: 4.5, description: 'Description 1', image: 'image1.jpg' },
        { id: 2, name: 'Product 2', category: 'Category 2', price: 29.99, stock: 5, rating: 3.5, description: 'Description 2', image: 'image2.jpg' }
    ];
}

function getCategories() {
    // Mock implementation
    return [
        { slug: 'category1', name: 'Category 1' },
        { slug: 'category2', name: 'Category 2' }
    ];
}

function saveProducts(products) {
    // Mock implementation
    console.log('Products saved:', products);
}

function showNotification(type, message) {
    // Mock implementation
    console.log(`Notification (${type}): ${message}`);
}

function getUser() {
    // Mock implementation
    return { role: 'admin' };
}

const bootstrap = {
    Modal: function(element) {
        // Mock implementation
        this.show = function() {
            console.log('Modal shown:', element);
        };
        this.hide = function() {
            console.log('Modal hidden:', element);
        };
    },
    Modal getInstance: function(element) {
        // Mock implementation
        return new bootstrap.Modal(element);
    }
};

/**
 * Load products table
 */
function loadProductsTable() {
    const products = getProducts();
    const productsTable = document.getElementById('productsTable');
    
    if (products.length === 0) {
        productsTable.innerHTML = `
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Catégorie</th>
                    <th>Prix</th>
                    <th>Stock</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td colspan="5" class="text-center text-muted">Aucun produit</td>
                </tr>
            </tbody>
        `;
        return;
    }
    
    productsTable.innerHTML = `
        <thead>
            <tr>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            ${products.map(product => `
                <tr>
                    <td>${product.name}</td>
                    <td><span class="badge bg-secondary">${product.category}</span></td>
                    <td>${product.price.toFixed(2)}€</td>
                    <td>
                        <span class="badge ${product.stock > 5 ? 'bg-success' : 'bg-warning text-dark'}">
                            ${product.stock}
                        </span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary" onclick="editProduct(${product.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="showDeleteConfirm(${product.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

/**
 * Load categories dropdown
 */
function loadCategoriesDropdown() {
    const categories = getCategories();
    const categorySelect = document.getElementById('productCategory');
    
    categorySelect.innerHTML = `
        <option value="">-- Sélectionner une catégorie --</option>
        ${categories.map(cat => `<option value="${cat.slug}">${cat.name}</option>`).join('')}
    `;
}

/**
 * Show add product modal
 */
function showAddProductModal() {
    editingProductId = null;
    document.getElementById('productForm').reset();
    document.getElementById('productModalTitle').textContent = 'Ajouter un produit';
    document.getElementById('submitProductBtn').textContent = 'Ajouter';
    document.getElementById('productError').style.display = 'none';
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

/**
 * Edit product
 */
function editProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    editingProductId = productId;
    document.getElementById('productName').value = product.name;
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productRating').value = product.rating || '';
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productImage').value = product.image || '';
    
    document.getElementById('productModalTitle').textContent = 'Modifier un produit';
    document.getElementById('submitProductBtn').textContent = 'Mettre à jour';
    document.getElementById('productError').style.display = 'none';
    
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

/**
 * Save product
 */
function saveProduct(e) {
    e.preventDefault();
    
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const rating = parseFloat(document.getElementById('productRating').value) || 0;
    const description = document.getElementById('productDescription').value.trim();
    const image = document.getElementById('productImage').value.trim();
    
    // Validation
    if (!name || !category || !price || stock === '') {
        document.getElementById('productError').textContent = 'Veuillez remplir tous les champs obligatoires';
        document.getElementById('productError').style.display = 'block';
        return;
    }
    
    const products = getProducts();
    
    if (editingProductId) {
        // Update existing product
        const productIndex = products.findIndex(p => p.id === editingProductId);
        if (productIndex !== -1) {
            products[productIndex] = {
                ...products[productIndex],
                name,
                category,
                price,
                stock,
                rating,
                description,
                image
            };
        }
    } else {
        // Add new product
        const newProduct = {
            id: Math.max(...products.map(p => p.id), 0) + 1,
            name,
            category,
            price,
            stock,
            rating,
            description,
            image: image || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(name)
        };
        products.push(newProduct);
    }
    
    saveProducts(products);
    loadProductsTable();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
    modal.hide();
    
    const message = editingProductId ? 'Produit mis à jour' : 'Produit ajouté';
    showNotification('success', message);
}

/**
 * Show delete confirmation
 */
function showDeleteConfirm(productId) {
    deleteProductId = productId;
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
}

/**
 * Delete product
 */
function deleteProduct() {
    const products = getProducts();
    const filteredProducts = products.filter(p => p.id !== deleteProductId);
    saveProducts(filteredProducts);
    loadProductsTable();
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    modal.hide();
    
    showNotification('success', 'Produit supprimé');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getUser();
    
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
        return;
    }
    
    loadProductsTable();
    loadCategoriesDropdown();
    
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', showAddProductModal);
    }
    
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', saveProduct);
    }
    
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', deleteProduct);
    }
});
