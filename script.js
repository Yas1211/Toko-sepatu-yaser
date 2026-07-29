// DATABASE SEPATU YASER
const productsDatabase = [
    {
        id: 1,
        nama: 'Adidas Samba Bram',
        kategori: 'sneaker',
        harga: 3400000,
        deskripsi: 'Sepatu ini punya bramm',
        emoji: '👟',
        rating: 4.8,
        reviews: 156
    },
    {
        id: 2,
        nama: 'Adidas Ultraboost',
        kategori: 'sport',
        harga: 1500000,
        deskripsi: 'Sepatu olahraga dengan teknologi boost terbaik',
        emoji: '🏃',
        rating: 4.7,
        reviews: 203
    },
    {
        id: 3,
        nama: 'Puma Running Pro',
        kategori: 'sport',
        harga: 950000,
        deskripsi: 'Sepatu lari profesional dengan bantalan empuk',
        emoji: '⚡',
        rating: 4.6,
        reviews: 124
    },
    {
        id: 4,
        nama: 'New Balance 574',
        kategori: 'casual',
        harga: 1100000,
        deskripsi: 'Sepatu casual nyaman untuk penggunaan sehari-hari',
        emoji: '👟',
        rating: 4.9,
        reviews: 287
    },
    {
        id: 5,
        nama: 'Converse Chuck Taylor',
        kategori: 'casual',
        harga: 650000,
        deskripsi: 'Sepatu canvas klasik dengan desain sederhana',
        emoji: '🎨',
        rating: 4.5,
        reviews: 412
    },
    {
        id: 6,
        nama: 'Formal Brown Oxford',
        kategori: 'formal',
        harga: 2000000,
        deskripsi: 'Sepatu formal kulit asli untuk acara resmi',
        emoji: '💼',
        rating: 4.9,
        reviews: 98
    },
    {
        id: 7,
        nama: 'Saucony Jazz Original',
        kategori: 'casual',
        harga: 850000,
        deskripsi: 'Sepatu vintage dengan kenyamanan maksimal',
        emoji: '🎵',
        rating: 4.6,
        reviews: 175
    },
    {
        id: 8,
        nama: 'Vans Old Skool',
        kategori: 'sneaker',
        harga: 900000,
        deskripsi: 'Sepatu skateboard klasik dengan sol kuat',
        emoji: '🛹',
        rating: 4.7,
        reviews: 334
    },
    {
        id: 9,
        nama: 'Brooks Ghost Pro',
        kategori: 'sport',
        harga: 1800000,
        deskripsi: 'Sepatu lari premium dengan teknologi terdepan',
        emoji: '👻',
        rating: 4.8,
        reviews: 89
    },
    {
        id: 10,
        nama: 'Fila Disruptor',
        kategori: 'casual',
        harga: 1050000,
        deskripsi: 'Sepatu casual trendy dengan desain bold',
        emoji: '💥',
        rating: 4.5,
        reviews: 201
    },
    {
        id: 11,
        nama: 'Reebok Classic',
        kategori: 'casual',
        harga: 800000,
        deskripsi: 'Sepatu klasik dengan desain retro',
        emoji: '👟',
        rating: 4.6,
        reviews: 145
    },
    {
        id: 12,
        nama: 'Timberland Boots',
        kategori: 'formal',
        harga: 2500000,
        deskripsi: 'Sepatu boot hiking dengan material premium',
        emoji: '🥾',
        rating: 4.8,
        reviews: 167
    }
];

// State aplikasi
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let allProducts = [...productsDatabase];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(allProducts);
    updateCartCount();
    setupEventListeners();
    updateUserSection();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('search-input').addEventListener('input', filterProducts);
    document.getElementById('category-filter').addEventListener('change', filterProducts);
    document.getElementById('sort-filter').addEventListener('change', filterProducts);
    document.getElementById('shipping-cost').addEventListener('change', updateCartSummary);
}

// ==================== AUTH FUNCTIONS ====================

function toggleLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.toggle('active');
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showNotification('⚠️ Email dan password harus diisi!');
        return;
    }

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification(`✓ Selamat datang, ${user.name}!`);
        updateUserSection();
        toggleLoginModal();
        document.getElementById('login-form').reset();
    } else {
        showNotification('❌ Email atau password salah!');
    }
}

function handleRegister() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const phone = document.getElementById('register-phone').value;

    if (!name || !email || !password || !phone) {
        showNotification('⚠️ Semua field harus diisi!');
        return;
    }

    if (password.length < 6) {
        showNotification('⚠️ Password minimal 6 karakter!');
        return;
    }

    const emailExists = users.some(u => u.email === email);
    if (emailExists) {
        showNotification('❌ Email sudah terdaftar!');
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        phone: phone,
        address: '',
        createdAt: new Date().toLocaleString('id-ID')
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('✓ Pendaftaran berhasil! Silakan login.');
    document.getElementById('register-form').reset();
    
    setTimeout(() => {
        switchTab('login-tab');
    }, 1500);
}

function handleLogout() {
    if (confirm('Yakin ingin logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        showNotification('✓ Anda telah logout');
        updateUserSection();
        toggleUserDashboard();
    }
}

function updateUserSection() {
    const userSection = document.getElementById('user-section');
    
    if (currentUser) {
        userSection.innerHTML = `
            <div class="user-menu" onclick="toggleUserDashboard()">
                👤 ${currentUser.name}
            </div>
        `;
    } else {
        userSection.innerHTML = `
            <button class="btn-login" onclick="toggleLoginModal()">🔐 Login</button>
        `;
    }
}

function toggleUserDashboard() {
    if (!currentUser) {
        showNotification('⚠️ Silakan login terlebih dahulu!');
        toggleLoginModal();
        return;
    }
    
    const modal = document.getElementById('user-dashboard-modal');
    modal.classList.toggle('active');
    
    if (modal.classList.contains('active')) {
        loadDashboard();
    }
}

function loadDashboard() {
    // Load Profile
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-phone').textContent = currentUser.phone || '-';

    // Load Settings Form
    document.getElementById('settings-name').value = currentUser.name;
    document.getElementById('settings-email').value = currentUser.email;
    document.getElementById('settings-phone').value = currentUser.phone || '';
    document.getElementById('settings-address').value = currentUser.address || '';

    // Load Orders
    loadUserOrders();

    // Load Wishlist
    loadUserWishlist();
}

function loadUserOrders() {
    const userOrders = orders.filter(o => o.userId === currentUser.id);
    const ordersList = document.getElementById('orders-list');

    if (userOrders.length === 0) {
        ordersList.innerHTML = '<p class="empty-message">Belum ada pesanan</p>';
        return;
    }

    ordersList.innerHTML = userOrders.map(order => `
        <div class="order-item">
            <div class="order-details">
                <h4>Pesanan #${order.id}</h4>
                <p>${order.date}</p>
                <p>${order.items.length} item</p>
            </div>
            <div>
                <div class="order-status ${order.status}">${order.status === 'pending' ? '⏳ Pending' : '✓ Selesai'}</div>
                <p style="margin-top: 0.5rem; font-weight: bold;">Rp ${order.total.toLocaleString('id-ID')}</p>
            </div>
        </div>
    `).join('');
}

function loadUserWishlist() {
    const wishlistDiv = document.getElementById('wishlist-items');

    if (wishlist.length === 0) {
        wishlistDiv.innerHTML = '<p class="empty-message">Wishlist kosong</p>';
        return;
    }

    wishlistDiv.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div>
                <h4>${item.emoji} ${item.nama}</h4>
                <p style="color: #ff1493; font-weight: bold;">Rp ${item.harga.toLocaleString('id-ID')}</p>
            </div>
            <button class="btn-add" onclick="addToCart(${item.id})" style="padding: 0.5rem 1rem; font-size: 0.9rem;">
                🛒 Tambah
            </button>
        </div>
    `).join('');
}

function updateProfile() {
    const name = document.getElementById('settings-name').value;
    const phone = document.getElementById('settings-phone').value;
    const address = document.getElementById('settings-address').value;

    if (!name) {
        showNotification('⚠️ Nama tidak boleh kosong!');
        return;
    }

    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.address = address;

    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));

    updateUserSection();
    loadDashboard();
    showNotification('✓ Profil berhasil diperbarui!');
}

function switchDashboardTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.dashboard-tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.dashboard-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

// ==================== PRODUCT FUNCTIONS ====================

// Display Products
function displayProducts(products) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #ff1493; font-size: 1.2rem;">Tidak ada produk yang cocok 😞</p>';
        return;
    }

    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const isWishlisted = wishlist.some(item => item.id === product.id);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.emoji}
        </div>
        <div class="product-info">
            <span class="product-category">${product.kategori.toUpperCase()}</span>
            <h3 class="product-name">${product.nama}</h3>
            <p class="product-description">${product.deskripsi}</p>
            <div class="product-rating">
                ⭐ ${product.rating} (${product.reviews} ulasan)
            </div>
            <div class="product-price">Rp ${product.harga.toLocaleString('id-ID')}</div>
            <div class="product-actions">
                <button class="btn-add" onclick="addToCart(${product.id})">
                    🛒 Tambah
                </button>
                <button class="btn-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                    ${isWishlisted ? '❤️' : '🤍'}
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter Products
function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const sort = document.getElementById('sort-filter').value;

    let filtered = productsDatabase.filter(product => {
        const matchesSearch = product.nama.toLowerCase().includes(searchTerm) || 
                            product.deskripsi.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || product.kategori === category;
        return matchesSearch && matchesCategory;
    });

    // Sorting
    if (sort === 'harga-asc') {
        filtered.sort((a, b) => a.harga - b.harga);
    } else if (sort === 'harga-desc') {
        filtered.sort((a, b) => b.harga - a.harga);
    } else if (sort === 'nama') {
        filtered.sort((a, b) => a.nama.localeCompare(b.nama));
    }

    displayProducts(filtered);
}

// ==================== CART FUNCTIONS ====================

// Add to Cart
function addToCart(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification(`✓ ${product.nama} ditambahkan ke keranjang!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    displayCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartCount();
            displayCart();
        }
    }
}

// Clear Cart
function clearCart() {
    if (confirm('Yakin ingin mengosongkan keranjang?')) {
        cart = [];
        saveCart();
        updateCartCount();
        displayCart();
        showNotification('Keranjang sudah dikosongkan');
    }
}

// Toggle Cart Modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('active');
    if (modal.classList.contains('active')) {
        displayCart();
    }
}

// Display Cart
function displayCart() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<div class="empty-cart">🛒 Keranjang kosong</div>';
        updateCartSummary();
        return;
    }

    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-header">
                <span class="cart-item-name">${item.emoji} ${item.nama}</span>
                <span class="cart-item-price">Rp ${(item.harga * item.quantity).toLocaleString('id-ID')}</span>
            </div>
            <div class="cart-item-details">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

// Update Cart Summary
function updateCartSummary() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.harga * item.quantity), 0);
    const shipping = parseInt(document.getElementById('shipping-cost').value) || 0;
    const total = subtotal + shipping;

    document.getElementById('total-items').textContent = totalItems;
    document.getElementById('subtotal').textContent = 'Rp ' + subtotal.toLocaleString('id-ID');
    document.getElementById('shipping').textContent = 'Rp ' + shipping.toLocaleString('id-ID');
    document.getElementById('total').textContent = 'Rp ' + total.toLocaleString('id-ID');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('⚠️ Keranjang masih kosong!');
        return;
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.harga * item.quantity), 0);
    const shipping = parseInt(document.getElementById('shipping-cost').value) || 0;
    const total = subtotal + shipping;

    // Save order jika user sudah login
    if (currentUser) {
        const order = {
            id: Date.now(),
            userId: currentUser.id,
            items: [...cart],
            subtotal: subtotal,
            shipping: shipping,
            total: total,
            date: new Date().toLocaleString('id-ID'),
            status: 'pending'
        };
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    const message = `Pesanan dari Yaser - Yogyakarta\n\n📋 DETAIL PESANAN:\n${cart.map(item => `${item.nama} x${item.quantity} = Rp ${(item.harga * item.quantity).toLocaleString('id-ID')}`).join('\n')}\n\n💰 TOTAL:\nSubtotal: Rp ${subtotal.toLocaleString('id-ID')}\nOngkos Kirim: Rp ${shipping.toLocaleString('id-ID')}\nTOTAL: Rp ${total.toLocaleString('id-ID')}\n\n${currentUser ? `\n👤 Nama: ${currentUser.name}\n📞 No. HP: ${currentUser.phone}` : ''}\n\n✓ Terima kasih sudah berbelanja di Toko Sepatu Yaser!`;

    // WhatsApp link
    const whatsappNumber = '088989833992'; // Nomor WhatsApp Yaser
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    showNotification('✓ Pesanan dikirim ke WhatsApp! Silakan tunggu konfirmasi dari admin.');
    
    // Clear cart after checkout
    setTimeout(() => {
        cart = [];
        saveCart();
        updateCartCount();
        displayCart();
        toggleCart();
    }, 1000);
}

// Toggle Wishlist
function toggleWishlist(productId) {
    const product = productsDatabase.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`❤️ ${product.nama} dihapus dari wishlist`);
    } else {
        wishlist.push(product);
        showNotification(`❤️ ${product.nama} ditambahkan ke wishlist!`);
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    displayProducts(allProducts);
}

// Save & Load Cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// ==================== UTILITY FUNCTIONS ====================

// Show Notification
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Modal close when clicking outside
document.addEventListener('click', (e) => {
    const cartModal = document.getElementById('cart-modal');
    const loginModal = document.getElementById('login-modal');
    const dashboardModal = document.getElementById('user-dashboard-modal');

    if (!e.target.closest('.cart-modal') && !e.target.closest('.btn-cart')) {
        if (cartModal.classList.contains('active')) {
            toggleCart();
        }
    }

    if (!e.target.closest('.modal-content') && e.target.classList.contains('modal')) {
        if (loginModal.classList.contains('active')) {
            toggleLoginModal();
        }
        if (dashboardModal.classList.contains('active')) {
            toggleUserDashboard();
        }
    }
});
