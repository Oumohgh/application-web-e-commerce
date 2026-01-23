// Admin Users Management

let editingUserId = null;

function loadUsersTable() {
    const users = window.getUsers(); // Assuming getUsers is a global function
    const table = document.getElementById('usersTable');
    
    if (users.length === 0) {
        table.innerHTML = `<thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Action</th></tr></thead>
                          <tbody><tr><td colspan="4" class="text-center text-muted">Aucun utilisateur</td></tr></tbody>`;
        return;
    }
    
    table.innerHTML = `<thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Action</th></tr></thead>
                      <tbody>${users.map(user => `
                          <tr>
                              <td>${user.name}</td>
                              <td>${user.email}</td>
                              <td><span class="badge ${user.role === 'admin' ? 'bg-danger' : 'bg-secondary'}">${user.role}</span></td>
                              <td>
                                  <button class="btn btn-sm btn-outline-primary" onclick="showRoleModal(${user.id}, '${user.role}')">
                                      <i class="bi bi-pencil"></i> Rôle
                                  </button>
                              </td>
                          </tr>
                      `).join('')}</tbody>`;
}

function showRoleModal(userId, currentRole) {
    editingUserId = userId;
    document.getElementById('roleSelect').value = currentRole;
    const modal = new window.bootstrap.Modal(document.getElementById('roleModal')); // Assuming bootstrap is a global object
    modal.show();
}

function updateUserRole() {
    const newRole = document.getElementById('roleSelect').value;
    const users = window.getUsers(); // Assuming getUsers is a global function
    const userIndex = users.findIndex(u => u.id === editingUserId);
    
    if (userIndex !== -1) {
        users[userIndex].role = newRole;
        window.saveUsers(users); // Assuming saveUsers is a global function
        loadUsersTable();
        const modal = window.bootstrap.Modal.getInstance(document.getElementById('roleModal')); // Assuming bootstrap is a global object
        modal.hide();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const currentUser = window.getUser(); // Assuming getUser is a global function
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
        return;
    }
    
    loadUsersTable();
    document.getElementById('saveRoleBtn').addEventListener('click', updateUserRole);
});
