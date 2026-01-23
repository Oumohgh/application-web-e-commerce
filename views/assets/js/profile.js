// User Profile Page Functionality

// Declare necessary variables or import them here
function getUser() {
    // Implementation of getUser
}

function getUsers() {
    // Implementation of getUsers
}

function showNotification(type, message) {
    // Implementation of showNotification
}

function saveUsers(users) {
    // Implementation of saveUsers
}

function saveUser(user) {
    // Implementation of saveUser
}

function updateAuthUI() {
    // Implementation of updateAuthUI
}

function loadCategories() {
    // Implementation of loadCategories
}

function updateCartCount() {
    // Implementation of updateCartCount
}

function logoutUser() {
    // Implementation of logoutUser
}

function updateAdminNavigation() {
    // Implementation of updateAdminNavigation
}

/**
 * Load user profile
 */
function loadUserProfile() {
    const currentUser = getUser();
    
    if (!currentUser) {
        window.location.href = 'cart.html';
        return;
    }
    
    document.getElementById('nameInput').value = currentUser.name;
    document.getElementById('emailInput').value = currentUser.email;
    document.getElementById('connectedAs').textContent = currentUser.email;
    
    // Load additional profile info if available
    const users = getUsers();
    const user = users.find(u => u.id === currentUser.id);
    
    if (user) {
        if (user.phone) document.getElementById('phoneInput').value = user.phone;
        if (user.address) document.getElementById('addressInput').value = user.address;
    }
}

/**
 * Update profile
 */
function updateProfile(e) {
    e.preventDefault();
    
    const currentUser = getUser();
    const name = document.getElementById('nameInput').value.trim();
    const phone = document.getElementById('phoneInput').value.trim();
    const address = document.getElementById('addressInput').value.trim();
    
    if (!name) {
        showNotification('error', 'Veuillez entrer un nom');
        return;
    }
    
    // Update user
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex].name = name;
        if (phone) users[userIndex].phone = phone;
        if (address) users[userIndex].address = address;
        saveUsers(users);
        
        // Update current session
        const updatedUser = { ...currentUser, name };
        saveUser(updatedUser);
        updateAuthUI();
        
        // Show success message
        document.getElementById('profileSuccess').style.display = 'block';
        document.getElementById('profileError').style.display = 'none';
        setTimeout(() => {
            document.getElementById('profileSuccess').style.display = 'none';
        }, 3000);
        
        showNotification('success', 'Profil mis à jour avec succès');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getUser();
    
    if (!currentUser) {
        window.location.href = 'cart.html';
        return;
    }
    
    loadUserProfile();
    loadCategories();
    updateCartCount();
    
    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', updateProfile);
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
            updateAuthUI();
            updateAdminNavigation();
            showNotification('info', 'Vous avez été déconnecté');
            window.location.href = '../../index.html';
        });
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

// Update cart count on storage change
window.addEventListener('storage', function() {
    updateCartCount();
});
