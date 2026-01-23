// Admin Categories Management

let editingCategoryId = null;

function getCategories() {
    // Dummy implementation for demonstration purposes
    return [
        { id: 1, name: 'Category 1', slug: 'category-1', icon: 'icon1' },
        { id: 2, name: 'Category 2', slug: 'category-2', icon: 'icon2' }
    ];
}

function saveCategories(categories) {
    // Dummy implementation for demonstration purposes
    console.log(categories);
}

function getUser() {
    // Dummy implementation for demonstration purposes
    return { role: 'admin' };
}

function loadCategoriesTable() {
    const categories = getCategories();
    const table = document.getElementById('categoriesTable');
    
    if (categories.length === 0) {
        table.innerHTML = `<thead><tr><th>Nom</th><th>Slug</th><th>Action</th></tr></thead>
                          <tbody><tr><td colspan="3" class="text-center text-muted">Aucune catégorie</td></tr></tbody>`;
        return;
    }
    
    table.innerHTML = `<thead><tr><th>Nom</th><th>Slug</th><th>Action</th></tr></thead>
                      <tbody>${categories.map(cat => `
                          <tr>
                              <td>${cat.name}</td>
                              <td><code>${cat.slug}</code></td>
                              <td>
                                  <button class="btn btn-sm btn-outline-primary" onclick="editCategory(${cat.id})">
                                      <i class="bi bi-pencil"></i>
                                  </button>
                                  <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory(${cat.id})">
                                      <i class="bi bi-trash"></i>
                                  </button>
                              </td>
                          </tr>
                      `).join('')}</tbody>`;
}

function showAddModal() {
    editingCategoryId = null;
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryModalTitle').textContent = 'Ajouter une catégorie';
    const modal = new window.bootstrap.Modal(document.getElementById('categoryModal'));
    modal.show();
}

function editCategory(catId) {
    const categories = getCategories();
    const cat = categories.find(c => c.id === catId);
    if (!cat) return;
    
    editingCategoryId = catId;
    document.getElementById('categoryName').value = cat.name;
    document.getElementById('categorySlug').value = cat.slug;
    document.getElementById('categoryIcon').value = cat.icon;
    document.getElementById('categoryModalTitle').textContent = 'Modifier la catégorie';
    
    const modal = new window.bootstrap.Modal(document.getElementById('categoryModal'));
    modal.show();
}

function saveCategory(e) {
    e.preventDefault();
    const name = document.getElementById('categoryName').value.trim();
    const slug = document.getElementById('categorySlug').value.trim();
    const icon = document.getElementById('categoryIcon').value.trim();
    
    const categories = getCategories();
    
    if (editingCategoryId) {
        const idx = categories.findIndex(c => c.id === editingCategoryId);
        if (idx !== -1) {
            categories[idx] = { ...categories[idx], name, slug, icon };
        }
    } else {
        categories.push({
            id: Math.max(...categories.map(c => c.id), 0) + 1,
            name,
            slug,
            icon
        });
    }
    
    saveCategories(categories);
    loadCategoriesTable();
    const modal = window.bootstrap.Modal.getInstance(document.getElementById('categoryModal'));
    modal.hide();
}

function deleteCategory(catId) {
    if (confirm('Êtes-vous sûr?')) {
        const categories = getCategories();
        const filtered = categories.filter(c => c.id !== catId);
        saveCategories(filtered);
        loadCategoriesTable();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
        return;
    }
    
    loadCategoriesTable();
    document.getElementById('addCategoryBtn').addEventListener('click', showAddModal);
    document.getElementById('categoryForm').addEventListener('submit', saveCategory);
});
