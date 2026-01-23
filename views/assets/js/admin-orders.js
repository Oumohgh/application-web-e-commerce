// Admin Orders Management

let editingOrderId = null;

function loadOrdersTable() {
    const orders = window.getOrders(); // Assuming getOrders is a global function
    const ordersTable = document.getElementById('ordersTable');
    
    if (orders.length === 0) {
        ordersTable.innerHTML = `
            <thead><tr><th>ID</th><th>Date</th><th>Total</th><th>Statut</th><th>Action</th></tr></thead>
            <tbody><tr><td colspan="5" class="text-center text-muted">Aucune commande</td></tr></tbody>
        `;
        return;
    }
    
    ordersTable.innerHTML = `
        <thead><tr><th>ID</th><th>Date</th><th>Total</th><th>Statut</th><th>Action</th></tr></thead>
        <tbody>
            ${orders.map(order => `
                <tr>
                    <td><strong>#${order.id}</strong></td>
                    <td>${new Date(order.date).toLocaleDateString('fr-FR')}</td>
                    <td>${order.total.toFixed(2)}€</td>
                    <td><span class="badge bg-info">${order.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary" onclick="showStatusModal('${order.id}', '${order.status}')">
                            <i class="bi bi-pencil"></i> Statut
                        </button>
                    </td>
                </tr>
            `).join('')}
        </tbody>
    `;
}

function showStatusModal(orderId, currentStatus) {
    editingOrderId = orderId;
    document.getElementById('statusSelect').value = currentStatus;
    const modal = new window.bootstrap.Modal(document.getElementById('statusModal')); // Assuming bootstrap is a global object
    modal.show();
}

function updateOrderStatus() {
    const newStatus = document.getElementById('statusSelect').value;
    const orders = window.getOrders(); // Assuming getOrders is a global function
    const orderIndex = orders.findIndex(o => o.id === editingOrderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        window.saveOrders(orders); // Assuming saveOrders is a global function
        loadOrdersTable();
        const modal = window.bootstrap.Modal.getInstance(document.getElementById('statusModal')); // Assuming bootstrap is a global object
        modal.hide();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const currentUser = window.getUser(); // Assuming getUser is a global function
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
        return;
    }
    
    loadOrdersTable();
    document.getElementById('saveStatusBtn').addEventListener('click', updateOrderStatus);
});
