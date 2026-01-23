// Authentication functions

// Declare getUsers, saveUser, saveUsers, getUser, and bootstrap variables
let users = [];
function getUsers() {
    return users;
}

function saveUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function saveUsers(usersArray) {
    users = usersArray;
}

function getUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

const bootstrap = {
    Modal: function(modalElement) {
        this.show = function() {
            modalElement.style.display = 'block';
        };
        this.hide = function() {
            modalElement.style.display = 'none';
        };
    },
    getInstance: function(modalElement) {
        return new bootstrap.Modal(modalElement);
    }
};

/**
 * Login user
 */
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        saveUser({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        });
        return { success: true, message: 'Connexion réussie' };
    }
    
    return { success: false, message: 'Email ou mot de passe incorrect' };
}

/**
 * Register new user
 */
function registerUser(name, email, password, passwordConfirm) {
    // Validation
    if (!name || !email || !password || !passwordConfirm) {
        return { success: false, message: 'Tous les champs sont obligatoires' };
    }
    
    if (password !== passwordConfirm) {
        return { success: false, message: 'Les mots de passe ne correspondent pas' };
    }
    
    if (password.length < 6) {
        return { success: false, message: 'Le mot de passe doit contenir au moins 6 caractères' };
    }
    
    // Check if email exists
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Cet email est déjà utilisé' };
    }
    
    // Create new user
    const newUser = {
        id: users.length + 1,
        name: name,
        email: email,
        password: password,
        role: 'client'
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // Auto-login
    saveUser({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
    });
    
    return { success: true, message: 'Inscription réussie' };
}

/**
 * Logout user
 */
function logoutUser() {
    localStorage.removeItem('currentUser');
}

/**
 * Check if user is logged in
 */
function isLoggedIn() {
    return getUser() !== null;
}

/**
 * Check if user is admin
 */
function isAdmin() {
    const user = getUser();
    return user && user.role === 'admin';
}

/**
 * Update user info
 */
function updateUserProfile(userId, updatedInfo) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updatedInfo };
        saveUsers(users);
        
        // Update current session
        const currentUser = getUser();
        if (currentUser && currentUser.id === userId) {
            saveUser({ ...currentUser, ...updatedInfo });
        }
        
        return { success: true, message: 'Profil mis à jour avec succès' };
    }
    
    return { success: false, message: 'Utilisateur non trouvé' };
}

/**
 * Update auth UI based on user state
 */
function updateAuthUI() {
    const authToggle = document.getElementById('authToggle');
    const currentUser = getUser();
    
    if (currentUser) {
        authToggle.innerHTML = `<i class="bi bi-person-check"></i> ${currentUser.name}`;
        authToggle.setAttribute('data-logged-in', 'true');
    } else {
        authToggle.innerHTML = '<i class="bi bi-person"></i> Connexion';
        authToggle.setAttribute('data-logged-in', 'false');
    }
}

/**
 * Update admin visibility
 */
function updateAdminNavigation() {
    const adminNavItem = document.getElementById('adminNavItem');
    if (adminNavItem) {
        adminNavItem.style.display = isAdmin() ? 'block' : 'none';
    }
}

// Event listener for auth toggle
document.addEventListener('DOMContentLoaded', function() {
    const authToggle = document.getElementById('authToggle');
    if (authToggle) {
        authToggle.addEventListener('click', function() {
            const currentUser = getUser();
            if (currentUser) {
                // Show user menu
                showUserMenu();
            } else {
                // Show login modal
                const authModal = new bootstrap.Modal(document.getElementById('authModal'));
                authModal.show();
            }
        });
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            const result = loginUser(email, password);
            const loginError = document.getElementById('loginError');
            
            if (result.success) {
                loginError.style.display = 'none';
                const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
                authModal.hide();
                loginForm.reset();
                updateAuthUI();
                updateAdminNavigation();
                showNotification('success', 'Bienvenue!');
            } else {
                loginError.textContent = result.message;
                loginError.style.display = 'block';
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
            
            const result = registerUser(name, email, password, passwordConfirm);
            const registerError = document.getElementById('registerError');
            
            if (result.success) {
                registerError.style.display = 'none';
                const authModal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
                authModal.hide();
                registerForm.reset();
                updateAuthUI();
                updateAdminNavigation();
                showNotification('success', 'Bienvenue!');
            } else {
                registerError.textContent = result.message;
                registerError.style.display = 'block';
            }
        });
    }

    // Update UI on load
    updateAuthUI();
    updateAdminNavigation();
});

/**
 * Show user menu
 */
function showUserMenu() {
    const currentUser = getUser();
    if (!currentUser) return;
    
    const menu = document.createElement('div');
    menu.className = 'dropdown-menu show';
    menu.innerHTML = `
        <h6 class="dropdown-header">${currentUser.email}</h6>
        <a class="dropdown-item" href="pages/client/profile.html"><i class="bi bi-person"></i> Mon Profil</a>
        <a class="dropdown-item" href="pages/client/orders.html"><i class="bi bi-receipt"></i> Mes Commandes</a>
        <hr class="dropdown-divider">
        <a class="dropdown-item text-danger" href="#" id="logoutBtn"><i class="bi bi-box-arrow-right"></i> Déconnexion</a>
    `;
    
    // Position menu
    const authToggle = document.getElementById('authToggle');
    menu.style.position = 'absolute';
    menu.style.right = '0';
    menu.style.zIndex = '1000';
    
    document.body.appendChild(menu);
    
    // Close menu on logout
    const logoutBtn = menu.querySelector('#logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
            menu.remove();
            updateAuthUI();
            updateAdminNavigation();
            showNotification('info', 'Vous avez été déconnecté');
            window.location.href = '/index.html';
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!menu.contains(e.target) && !authToggle.contains(e.target)) {
            menu.remove();
        }
    }, { once: true });
}

/**
 * Show notification
 */
function showNotification(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} position-fixed`;
    alertDiv.style.top = '100px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '2000';
    alertDiv.textContent = message;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
