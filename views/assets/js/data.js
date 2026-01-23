// Mock Data - Products
const products = [
    {
        id: 1,
        name: 'Ordinateur portable Dell XPS 13',
        category: 'ordinateurs',
        price: 1299.99,
        image: 'https://via.placeholder.com/300x200?text=Dell+XPS+13',
        description: 'Ordinateur portable ultra-fin et puissant avec processeur Intel Core i7, 16GB RAM, SSD 512GB',
        stock: 5,
        rating: 4.8
    },
    {
        id: 2,
        name: 'MacBook Pro 16"',
        category: 'ordinateurs',
        price: 2499.99,
        image: 'https://via.placeholder.com/300x200?text=MacBook+Pro',
        description: 'Apple MacBook Pro 16" avec processeur Apple M2 Pro, 16GB RAM, SSD 512GB',
        stock: 3,
        rating: 4.9
    },
    {
        id: 3,
        name: 'iPhone 15 Pro',
        category: 'smartphones',
        price: 1199.99,
        image: 'https://via.placeholder.com/300x200?text=iPhone+15+Pro',
        description: 'iPhone 15 Pro avec caméra 48MP, processeur A17 Pro, écran OLED ProMotion',
        stock: 10,
        rating: 4.7
    },
    {
        id: 4,
        name: 'Samsung Galaxy S24 Ultra',
        category: 'smartphones',
        price: 1299.99,
        image: 'https://via.placeholder.com/300x200?text=Galaxy+S24',
        description: 'Samsung Galaxy S24 Ultra avec écran QHD, caméra 200MP, batterie 5000mAh',
        stock: 8,
        rating: 4.6
    },
    {
        id: 5,
        name: 'Google Pixel 8 Pro',
        category: 'smartphones',
        price: 999.99,
        image: 'https://via.placeholder.com/300x200?text=Pixel+8+Pro',
        description: 'Google Pixel 8 Pro avec IA Tensor, caméra intelligente, écran AMOLED',
        stock: 7,
        rating: 4.5
    },
    {
        id: 6,
        name: 'AirPods Pro 2',
        category: 'accessoires',
        price: 249.99,
        image: 'https://via.placeholder.com/300x200?text=AirPods+Pro+2',
        description: 'Apple AirPods Pro 2 avec suppression du bruit active, son spatial',
        stock: 20,
        rating: 4.8
    },
    {
        id: 7,
        name: 'Samsung Galaxy Buds 3',
        category: 'accessoires',
        price: 179.99,
        image: 'https://via.placeholder.com/300x200?text=Galaxy+Buds+3',
        description: 'Samsung Galaxy Buds 3 avec suppression du bruit, autonomie 26h',
        stock: 15,
        rating: 4.5
    },
    {
        id: 8,
        name: 'iPad Air 11"',
        category: 'ordinateurs',
        price: 799.99,
        image: 'https://via.placeholder.com/300x200?text=iPad+Air+11',
        description: 'iPad Air 11" avec M2, écran Liquid Retina, support Apple Pencil Pro',
        stock: 6,
        rating: 4.7
    },
    {
        id: 9,
        name: 'RTX 4080 Graphics Card',
        category: 'composants',
        price: 1199.99,
        image: 'https://via.placeholder.com/300x200?text=RTX+4080',
        description: 'NVIDIA GeForce RTX 4080 avec 16GB GDDR6X, ray tracing, DLSS 3',
        stock: 2,
        rating: 4.9
    },
    {
        id: 10,
        name: 'Intel Core i9-13900K',
        category: 'composants',
        price: 599.99,
        image: 'https://via.placeholder.com/300x200?text=Core+i9',
        description: 'Intel Core i9-13900K, 24 cores, 5.8GHz, socket LGA1700',
        stock: 4,
        rating: 4.8
    },
    {
        id: 11,
        name: 'Samsung 990 Pro 4TB SSD',
        category: 'composants',
        price: 349.99,
        image: 'https://via.placeholder.com/300x200?text=990+Pro+SSD',
        description: 'Samsung 990 Pro NVMe SSD 4TB, lecture 7450MB/s, M.2 avec dissipateur',
        stock: 12,
        rating: 4.7
    },
    {
        id: 12,
        name: 'Sony WH-1000XM5 Headphones',
        category: 'accessoires',
        price: 399.99,
        image: 'https://via.placeholder.com/300x200?text=WH-1000XM5',
        description: 'Sony WH-1000XM5 avec suppression du bruit leader, autonomie 30h',
        stock: 8,
        rating: 4.9
    }
];

// Mock Data - Categories
const categories = [
    { id: 1, name: 'Ordinateurs', slug: 'ordinateurs', icon: 'bi-laptop' },
    { id: 2, name: 'Smartphones', slug: 'smartphones', icon: 'bi-phone' },
    { id: 3, name: 'Accessoires', slug: 'accessoires', icon: 'bi-headphones' },
    { id: 4, name: 'Composants', slug: 'composants', icon: 'bi-cpu' }
];

// Mock Data - Users
const users = [
    {
        id: 1,
        name: 'Admin User',
        email: 'admin@electropro.com',
        password: 'admin123',
        role: 'admin'
    },
    {
        id: 2,
        name: 'Test Client',
        email: 'client@example.com',
        password: 'client123',
        role: 'client'
    }
];

// Helper functions for localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function saveUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function getOrders() {
    const orders = localStorage.getItem('orders');
    return orders ? JSON.parse(orders) : [];
}

function saveOrders(orders) {
    localStorage.setItem('orders', JSON.stringify(orders));
}

function getUsers() {
    const storedUsers = localStorage.getItem('users');
    return storedUsers ? JSON.parse(storedUsers) : users;
}

function saveUsers(userList) {
    localStorage.setItem('users', JSON.stringify(userList));
}

function getProducts() {
    const storedProducts = localStorage.getItem('products');
    return storedProducts ? JSON.parse(storedProducts) : products;
}

function saveProducts(productList) {
    localStorage.setItem('products', JSON.stringify(productList));
}

function getCategories() {
    const storedCategories = localStorage.getItem('categories');
    return storedCategories ? JSON.parse(storedCategories) : categories;
}

function saveCategories(categoryList) {
    localStorage.setItem('categories', JSON.stringify(categoryList));
}

// Initialize localStorage with mock data if empty
if (!localStorage.getItem('products')) {
    saveProducts(products);
}
if (!localStorage.getItem('categories')) {
    saveCategories(categories);
}
if (!localStorage.getItem('users')) {
    saveUsers(users);
}
