// Product Database
const products = [
    // Laptops
    { id: 1, name: 'MacBook Pro 16"', brand: 'Apple', category: 'laptops', price: 2499.00, originalPrice: 2699.00, rating: 4.9, reviews: 1243, stock: 15, image: '💻', description: 'M3 Max chip, 32GB RAM, 1TB SSD', featured: true, bestSeller: true, new: false },
    { id: 2, name: 'Dell XPS 15', brand: 'Dell', category: 'laptops', price: 1899.00, originalPrice: 2099.00, rating: 4.7, reviews: 856, stock: 23, image: '💻', description: 'Intel i9, 32GB RAM, 1TB SSD, RTX 4060', featured: true, bestSeller: false, new: false },
    { id: 3, name: 'Lenovo ThinkPad X1', brand: 'Lenovo', category: 'laptops', price: 1599.00, originalPrice: 1799.00, rating: 4.8, reviews: 632, stock: 18, image: '💻', description: 'Intel i7, 16GB RAM, 512GB SSD', featured: false, bestSeller: true, new: false },
    { id: 4, name: 'ASUS ROG Strix', brand: 'ASUS', category: 'laptops', price: 2199.00, originalPrice: 2399.00, rating: 4.6, reviews: 421, stock: 8, image: '🎮', description: 'Ryzen 9, 32GB RAM, RTX 4080', featured: true, bestSeller: false, new: true },
    { id: 5, name: 'HP Spectre x360', brand: 'HP', category: 'laptops', price: 1399.00, originalPrice: 1599.00, rating: 4.5, reviews: 378, stock: 12, image: '💻', description: 'Intel i7, 16GB RAM, 1TB SSD, 4K OLED', featured: false, bestSeller: false, new: true },
    
    // Smartphones
    { id: 6, name: 'iPhone 15 Pro Max', brand: 'Apple', category: 'smartphones', price: 1199.00, originalPrice: 1299.00, rating: 4.8, reviews: 2156, stock: 45, image: '📱', description: 'A17 Pro, 256GB, Titanium', featured: true, bestSeller: true, new: true },
    { id: 7, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'smartphones', price: 1299.00, originalPrice: 1399.00, rating: 4.7, reviews: 1876, stock: 32, image: '📱', description: 'Snapdragon 8 Gen 3, 512GB, 200MP Camera', featured: true, bestSeller: true, new: true },
    { id: 8, name: 'Google Pixel 8 Pro', brand: 'Google', category: 'smartphones', price: 999.00, originalPrice: 1099.00, rating: 4.6, reviews: 945, stock: 28, image: '📱', description: 'Tensor G3, 256GB, AI Features', featured: true, bestSeller: false, new: false },
    { id: 9, name: 'OnePlus 12', brand: 'OnePlus', category: 'smartphones', price: 799.00, originalPrice: 899.00, rating: 4.5, reviews: 634, stock: 20, image: '📱', description: 'Snapdragon 8 Gen 3, 256GB, 100W Charging', featured: false, bestSeller: false, new: true },
    { id: 10, name: 'Nothing Phone (2)', brand: 'Nothing', category: 'smartphones', price: 699.00, originalPrice: 749.00, rating: 4.4, reviews: 512, stock: 15, image: '📱', description: 'Snapdragon 8+ Gen 1, 256GB, Glyph Interface', featured: false, bestSeller: false, new: false },
    
    // Audio
    { id: 11, name: 'AirPods Pro 2', brand: 'Apple', category: 'audio', price: 249.00, originalPrice: 279.00, rating: 4.8, reviews: 3421, stock: 67, image: '🎧', description: 'Active Noise Cancellation, USB-C', featured: true, bestSeller: true, new: false },
    { id: 12, name: 'Sony WH-1000XM5', brand: 'Sony', category: 'audio', price: 349.00, originalPrice: 399.00, rating: 4.9, reviews: 2876, stock: 41, image: '🎧', description: 'Industry-leading Noise Canceling', featured: true, bestSeller: true, new: false },
    { id: 13, name: 'Bose QuietComfort Ultra', brand: 'Bose', category: 'audio', price: 429.00, originalPrice: 449.00, rating: 4.7, reviews: 1567, stock: 23, image: '🎧', description: 'Spatial Audio, Premium Comfort', featured: false, bestSeller: false, new: true },
    { id: 14, name: 'JBL Flip 6', brand: 'JBL', category: 'audio', price: 129.00, originalPrice: 149.00, rating: 4.6, reviews: 2345, stock: 56, image: '🔊', description: 'Portable Waterproof Speaker', featured: false, bestSeller: true, new: false },
    { id: 15, name: 'Marshall Stanmore III', brand: 'Marshall', category: 'audio', price: 379.00, originalPrice: 399.00, rating: 4.7, reviews: 789, stock: 14, image: '🔊', description: 'Classic Design, Powerful Sound', featured: true, bestSeller: false, new: false },
    
    // Accessories
    { id: 16, name: 'Apple Watch Series 9', brand: 'Apple', category: 'accessories', price: 399.00, originalPrice: 429.00, rating: 4.7, reviews: 1876, stock: 34, image: '⌚', description: '45mm, GPS + Cellular', featured: true, bestSeller: true, new: false },
    { id: 17, name: 'Samsung Galaxy Watch 6', brand: 'Samsung', category: 'accessories', price: 299.00, originalPrice: 329.00, rating: 4.5, reviews: 1234, stock: 29, image: '⌚', description: '44mm, Wear OS, Health Tracking', featured: false, bestSeller: true, new: false },
    { id: 18, name: 'Logitech MX Master 3S', brand: 'Logitech', category: 'accessories', price: 99.00, originalPrice: 119.00, rating: 4.8, reviews: 3456, stock: 52, image: '🖱️', description: 'Wireless Performance Mouse', featured: true, bestSeller: true, new: false },
    { id: 19, name: 'Keychron K3 Pro', brand: 'Keychron', category: 'accessories', price: 109.00, originalPrice: 129.00, rating: 4.6, reviews: 876, stock: 19, image: '⌨️', description: 'Low Profile Mechanical Keyboard', featured: false, bestSeller: false, new: true },
    { id: 20, name: 'Anker 737 Power Bank', brand: 'Anker', category: 'accessories', price: 149.00, originalPrice: 169.00, rating: 4.7, reviews: 1567, stock: 38, image: '🔋', description: '24000mAh, 140W Fast Charging', featured: false, bestSeller: true, new: false },
    
    // Gaming
    { id: 21, name: 'PlayStation 5 Slim', brand: 'Sony', category: 'gaming', price: 499.00, originalPrice: 549.00, rating: 4.8, reviews: 4567, stock: 12, image: '🎮', description: '1TB SSD, DualSense Controller', featured: true, bestSeller: true, new: true },
    { id: 22, name: 'Xbox Series X', brand: 'Microsoft', category: 'gaming', price: 499.00, originalPrice: 549.00, rating: 4.7, reviews: 3456, stock: 15, image: '🎮', description: '1TB SSD, 4K Gaming', featured: true, bestSeller: true, new: false },
    { id: 23, name: 'Nintendo Switch OLED', brand: 'Nintendo', category: 'gaming', price: 349.00, originalPrice: 379.00, rating: 4.9, reviews: 5678, stock: 27, image: '🎮', description: '7" OLED Screen, Enhanced Audio', featured: true, bestSeller: true, new: false },
    { id: 24, name: 'Steam Deck OLED', brand: 'Valve', category: 'gaming', price: 549.00, originalPrice: 599.00, rating: 4.8, reviews: 2345, stock: 9, image: '🎮', description: '1TB NVMe SSD, HDR OLED', featured: true, bestSeller: false, new: true },
    { id: 25, name: 'Meta Quest 3', brand: 'Meta', category: 'gaming', price: 499.00, originalPrice: 529.00, rating: 4.6, reviews: 1234, stock: 21, image: '🥽', description: '128GB, Mixed Reality Headset', featured: false, bestSeller: false, new: true },
    
    // Smart Home
    { id: 26, name: 'Amazon Echo Studio', brand: 'Amazon', category: 'smart home', price: 199.00, originalPrice: 229.00, rating: 4.5, reviews: 2345, stock: 43, image: '🔊', description: 'Spatial Audio, Smart Home Hub', featured: false, bestSeller: true, new: false },
    { id: 27, name: 'Google Nest Hub Max', brand: 'Google', category: 'smart home', price: 229.00, originalPrice: 249.00, rating: 4.6, reviews: 1876, stock: 31, image: '📺', description: '10" Smart Display, Camera', featured: false, bestSeller: false, new: false },
    { id: 28, name: 'Philips Hue Starter Kit', brand: 'Philips', category: 'smart home', price: 149.00, originalPrice: 179.00, rating: 4.7, reviews: 3456, stock: 47, image: '💡', description: '3 Color Bulbs + Bridge', featured: true, bestSeller: true, new: false },
    { id: 29, name: 'Ring Video Doorbell Pro 2', brand: 'Ring', category: 'smart home', price: 249.00, originalPrice: 269.00, rating: 4.6, reviews: 2345, stock: 26, image: '🚪', description: '1536p HD Video, 3D Motion Detection', featured: false, bestSeller: true, new: false },
    { id: 30, name: 'Ecobee Smart Thermostat', brand: 'Ecobee', category: 'smart home', price: 219.00, originalPrice: 249.00, rating: 4.7, reviews: 1567, stock: 18, image: '🌡️', description: 'Premium Smart Thermostat, Alexa Built-in', featured: false, bestSeller: false, new: true }
];

// Auth Storage Keys
const AUTH_USERS_KEY = 'techmart_users';
const AUTH_CURRENT_USER_KEY = 'techmart_current_user';

// Auth Helpers
function getStoredUsers() {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
}

function saveStoredUsers(users) {
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(AUTH_CURRENT_USER_KEY));
}

function setCurrentUser(user) {
    localStorage.setItem(AUTH_CURRENT_USER_KEY, JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email
    }));
}

function clearCurrentUser() {
    localStorage.removeItem(AUTH_CURRENT_USER_KEY);
}

function escapeHtml(value) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };
    return String(value || '').replace(/[&<>"']/g, char => map[char]);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Auth UI
function ensureUserMenuContainers() {
    const actionAreas = document.querySelectorAll('.header-actions');
    actionAreas.forEach(area => {
        if (!area.querySelector('.user-menu')) {
            const menu = document.createElement('div');
            menu.className = 'user-menu';
            area.appendChild(menu);
        }
    });
}

function updateUserMenu() {
    ensureUserMenuContainers();
    const user = getCurrentUser();
    const menus = document.querySelectorAll('.user-menu');

    menus.forEach(menu => {
        if (user) {
            menu.innerHTML = `
                <span class="user-greeting">Hi, ${escapeHtml(user.name)}</span>
                <a href="#" onclick="logout(event)">Logout</a>
            `;
        } else {
            menu.innerHTML = `
                <a href="#" onclick="openAuthModal('signin'); return false;">👤 Sign In</a>
                <a href="#" onclick="openAuthModal('register'); return false;">📝 Register</a>
            `;
        }
    });
}

function ensureAuthModal() {
    if (document.getElementById('authModal')) return;

    const modal = document.createElement('div');
    modal.className = 'modal auth-modal';
    modal.id = 'authModal';
    modal.innerHTML = `
        <div class="modal-content auth-modal-content">
            <button class="auth-close" onclick="closeAuthModal()">×</button>
            <div class="auth-tabs">
                <button id="signinTab" class="auth-tab active" onclick="switchAuthTab('signin')">Sign In</button>
                <button id="registerTab" class="auth-tab" onclick="switchAuthTab('register')">Register</button>
            </div>

            <form id="signinForm" class="auth-form" onsubmit="handleSignIn(event)">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="signinEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="signinPassword" required minlength="6">
                </div>
                <button type="submit" class="btn btn-primary auth-submit">Sign In</button>
            </form>

            <form id="registerForm" class="auth-form" style="display: none;" onsubmit="handleRegister(event)">
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="registerName" required minlength="2">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="registerEmail" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" id="registerPassword" required minlength="6">
                </div>
                <div class="form-group">
                    <label>Confirm Password</label>
                    <input type="password" id="registerConfirmPassword" required minlength="6">
                </div>
                <button type="submit" class="btn btn-primary auth-submit">Create Account</button>
            </form>
        </div>
    `;

    modal.addEventListener('click', function(event) {
        if (event.target.id === 'authModal') {
            closeAuthModal();
        }
    });

    document.body.appendChild(modal);
}

function switchAuthTab(mode) {
    const signInTab = document.getElementById('signinTab');
    const registerTab = document.getElementById('registerTab');
    const signInForm = document.getElementById('signinForm');
    const registerForm = document.getElementById('registerForm');

    if (!signInTab || !registerTab || !signInForm || !registerForm) return;

    if (mode === 'register') {
        signInTab.classList.remove('active');
        registerTab.classList.add('active');
        signInForm.style.display = 'none';
        registerForm.style.display = 'block';
    } else {
        registerTab.classList.remove('active');
        signInTab.classList.add('active');
        registerForm.style.display = 'none';
        signInForm.style.display = 'block';
    }
}

function openAuthModal(mode = 'signin') {
    ensureAuthModal();
    switchAuthTab(mode);
    document.getElementById('authModal')?.classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal')?.classList.remove('active');
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName')?.value.trim();
    const emailRaw = document.getElementById('registerEmail')?.value.trim();
    const email = emailRaw ? emailRaw.toLowerCase() : '';
    const password = document.getElementById('registerPassword')?.value;
    const confirmPassword = document.getElementById('registerConfirmPassword')?.value;

    if (!name || name.length < 2) {
        showToast('Enter a valid full name', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Enter a valid email address', 'error');
        return;
    }

    if (!password || password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    const users = getStoredUsers();
    const exists = users.some(user => user.email === email);

    if (exists) {
        showToast('An account with this email already exists', 'error');
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password
    };

    users.push(newUser);
    saveStoredUsers(users);
    setCurrentUser(newUser);
    updateUserMenu();
    closeAuthModal();
    showToast('Registration successful! You are now signed in.', 'success');
}

function handleSignIn(event) {
    event.preventDefault();

    const emailRaw = document.getElementById('signinEmail')?.value.trim();
    const email = emailRaw ? emailRaw.toLowerCase() : '';
    const password = document.getElementById('signinPassword')?.value;

    if (!isValidEmail(email)) {
        showToast('Enter a valid email address', 'error');
        return;
    }

    const users = getStoredUsers();
    const matchedUser = users.find(user => user.email === email && user.password === password);

    if (!matchedUser) {
        showToast('Invalid email or password', 'error');
        return;
    }

    setCurrentUser(matchedUser);
    updateUserMenu();
    closeAuthModal();
    showToast(`Welcome back, ${matchedUser.name}!`, 'success');
}

function logout(event) {
    if (event) {
        event.preventDefault();
    }
    clearCurrentUser();
    updateUserMenu();
    showToast('You have signed out', 'success');
}

function initializeAuth() {
    ensureAuthModal();
    updateUserMenu();
}

// Cart Functions
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('techmart_cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const countElements = document.querySelectorAll('#cartCount');
    countElements.forEach(el => el.textContent = count);
}

function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('techmart_cart')) || [];
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity = Math.min(existingItem.quantity + 1, 10);
    } else {
        cart.push({ productId, quantity: 1 });
    }
    
    localStorage.setItem('techmart_cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!', 'success');
}

function buyNow(productId) {
    addToCart(productId);
    window.location.href = 'checkout.html';
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Product Card Template
function renderProductCard(product) {
    const discount = product.originalPrice ? 
        Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    
    return `
        <div class="product-card" onclick="window.location.href='product-detail.html?id=${product.id}'" style="cursor: pointer;">
            ${discount > 0 ? `<span class="product-badge">-${discount}%</span>` : ''}
            ${product.new ? `<span class="product-badge" style="background: var(--success); left: auto; right: 10px;">NEW</span>` : ''}
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-category">${product.brand} • ${product.category}</p>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${discount > 0 ? `<span class="discount">Save $${(product.originalPrice - product.price).toFixed(2)}</span>` : ''}
                </div>
                <p style="font-size: 0.875rem; color: var(--secondary); margin-bottom: 0.5rem;">⭐ ${product.rating} (${product.reviews})</p>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                    <button class="btn-wishlist" onclick="event.stopPropagation(); showToast('Added to wishlist!')">❤️</button>
                </div>
            </div>
        </div>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initializeAuth();
});