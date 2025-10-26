// Ajio-Style Fashion E-commerce JavaScript

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const categoryToggle = document.getElementById('category-toggle');
const categoryDropdown = document.getElementById('category-dropdown');
const mainSearch = document.getElementById('main-search');
const searchSuggestions = document.getElementById('search-suggestions');
const cartToggle = document.getElementById('cart-toggle');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const wishlistBtn = document.querySelector('.action-link[href="#"]');
const wishlistSidebar = document.getElementById('wishlist-sidebar');
const closeWishlist = document.getElementById('close-wishlist');
const wishlistItems = document.getElementById('wishlist-items');
const wishlistCount = document.getElementById('wishlist-count');
const productModal = document.getElementById('product-modal');
const closeModal = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');
const productsGrid = document.getElementById('products-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const sortSelect = document.getElementById('sort-select');
const loadMoreBtn = document.getElementById('load-more-btn');
const newsletterEmail = document.getElementById('newsletter-email');
const subscribeBtn = document.getElementById('subscribe-btn');

// Hero slider elements
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');

// Sample product data (Ajio-style)
const products = [
    {
        id: 1,
        title: "Women's Floral Summer Dress",
        brand: "StyleHub",
        category: "women",
        subcategory: "dresses",
        price: 1299,
        originalPrice: 1999,
        image: "https://www.ordinaree.com/cdn/shop/files/IMG_2404_a8da29ab-4d95-42b0-8833-37717ca07045.jpg?v=1756703360",
        rating: 4.5,
        reviews: 124,
        badge: "New",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Red", "Blue", "Black"],
        description: "Beautiful floral summer dress perfect for any occasion. Made with premium cotton blend for comfort and style.",
        inStock: true,
        discount: 35
    },
    {
        id: 2,
        title: "Men's Classic White Shirt",
        brand: "StyleHub",
        category: "men",
        subcategory: "shirts",
        price: 899,
        originalPrice: 1299,
        image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/17091614/2022/2/18/779ac019-8b8c-48f7-9c5e-b3e2fe3004b01645166457327-Men-White-Casual-Shirt-5731645166456476-1.jpg",
        rating: 4.3,
        reviews: 89,
        badge: "Sale",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["White", "Blue", "Gray"],
        description: "Classic white shirt made with premium cotton. Perfect for business or casual wear.",
        inStock: true,
        discount: 31
    },
    {
        id: 3,
        title: "Women's Denim Jacket",
        brand: "StyleHub",
        category: "women",
        subcategory: "outerwear",
        price: 1599,
        originalPrice: null,
        image: "https://i.pinimg.com/736x/44/e9/b3/44e9b3d87eec9850a62dd027f0afde82.jpg",
        rating: 4.7,
        reviews: 156,
        badge: "Bestseller",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue", "Black", "Light Blue"],
        description: "Stylish denim jacket with modern cut and comfortable fit. Perfect for layering.",
        inStock: true,
        discount: 0
    },
    {
        id: 4,
        title: "Men's Casual Sneakers",
        brand: "StyleHub",
        category: "men",
        subcategory: "shoes",
        price: 1999,
        originalPrice: 2999,
        image: "https://images-static.nykaa.com/uploads/5738bcfe-9072-4151-899b-21b2ac61a669.jpg?tr=cm-pad_resize,w-300",
        rating: 4.8,
        reviews: 203,
        badge: "Sale",
        sizes: ["6", "7", "8", "9", "10", "11"],
        colors: ["White", "Black", "Gray"],
        description: "Comfortable and stylish sneakers perfect for everyday wear. Made with breathable materials.",
        inStock: true,
        discount: 33
    },
    {
        id: 5,
        title: "Kids Colorful T-Shirt",
        brand: "StyleHub",
        category: "kids",
        subcategory: "boys",
        price: 399,
        originalPrice: null,
        image: "https://www.limelightdesignandprint.com/wp-content/uploads/2023/11/SOL-S_Sporty_T-shirt_PDP.png",
        rating: 4.2,
        reviews: 67,
        badge: "New",
        sizes: ["2T", "3T", "4T", "5T", "6T"],
        colors: ["Red", "Blue", "Green", "Yellow"],
        description: "Fun and colorful t-shirt for kids. Made with soft, comfortable cotton.",
        inStock: true,
        discount: 0
    },
    {
        id: 6,
        title: "Women's Luxury Handbag",
        brand: "StyleHub",
        category: "women",
        subcategory: "bags",
        price: 2999,
        originalPrice: 4999,
        image: "https://image.made-in-china.com/202f0j00qCWYgnMkZioG/Wholesale-Handbag-Small-Shoulder-Bag-Purses-Ladies-Luxury-Bags-Women-Handbags-for-Lady-Wholesales-Distributor.webp",
        rating: 4.6,
        reviews: 89,
        badge: "Premium",
        sizes: ["One Size"],
        colors: ["Black", "Brown", "Tan"],
        description: "Luxury handbag made with premium leather. Perfect for special occasions.",
        inStock: true,
        discount: 40
    },
    {
        id: 7,
        title: "Men's Formal Business Suit",
        brand: "StyleHub",
        category: "men",
        subcategory: "suits",
        price: 4999,
        originalPrice: 7999,
        image: "https://sbnri.com/blog/wp-content/uploads/2022/08/MEN-LINEN-SUIT-Beige-2-Piece-Formal-Fashion-Party-Wear-Groom-Dinner-Prom-Suit.jpeg",
        rating: 4.4,
        reviews: 45,
        badge: "Sale",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Navy", "Black", "Gray"],
        description: "Professional business suit made with high-quality wool blend.",
        inStock: true,
        discount: 38
    },
    {
        id: 8,
        title: "Women's Elegant Evening Gown",
        brand: "StyleHub",
        category: "accessories",
        subcategory: "dresses",
        price: 2999,
        originalPrice: null,
        image: "https://img.freepik.com/free-photo/top-view-accessoires-travel-with-women-clothing-concept-white-mobilephone-watch-bag-hat-map-camera-necklace-trousers-sunglasses-white-wood-table_1921-106.jpg",
        rating: 4.9,
        reviews: 78,
        badge: "New",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Red", "Navy"],
        description: "Stunning evening gown perfect for special occasions. Made with luxurious fabric.",
        inStock: true,
        discount: 0
    },
        {
        id: 9,
        title: "Women's Elegant Evening Gown",
        brand: "StyleHub",
        category: "women",
        subcategory: "dresses",
        price: 3999,
        originalPrice: null,
        image: "https://ae01.alicdn.com/kf/S0f17ac8d82cc482da743d6056e225c1cj.jpg",
        rating: 4.9,
        reviews: 78,
        badge: "New",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Red", "Navy"],
        description: "Stunning evening gown perfect for special occasions. Made with luxurious fabric.",
        inStock: true,
        discount: 0
    }
];

// Shopping cart and wishlist
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let currentSlide = 0;
let slideInterval;
let currentFilter = 'all';
let currentSort = 'popularity';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Hide loading screen
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);

    // Initialize event listeners
    setupEventListeners();
    
    // Initialize hero slider
    initializeHeroSlider();
    
    // Initialize products
    initializeProducts();
    
    // Update cart and wishlist counts
    updateCartCount();
    updateWishlistCount();
    
    // Initialize scroll animations
    setupScrollAnimations();
}

function setupEventListeners() {
    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Category dropdown
    if (categoryToggle) {
        categoryToggle.addEventListener('click', toggleCategoryDropdown);
    }
    
    // Navigation links
    setupNavigationLinks();
    
    // Search functionality
    if (mainSearch) {
        mainSearch.addEventListener('input', handleSearchInput);
        mainSearch.addEventListener('focus', showSearchSuggestions);
        mainSearch.addEventListener('blur', hideSearchSuggestions);
    }
    
    // Cart functionality
    if (cartToggle) {
        cartToggle.addEventListener('click', toggleCartSidebar);
    }
    if (closeCart) {
        closeCart.addEventListener('click', closeCartSidebar);
    }
    
    // Wishlist functionality
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', toggleWishlistSidebar);
    }
    if (closeWishlist) {
        closeWishlist.addEventListener('click', closeWishlistSidebar);
    }
    
    // Product modal
    if (closeModal) {
        closeModal.addEventListener('click', closeProductModal);
    }
    
    // Filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', handleFilterClick);
    });
    
    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSortChange);
    }
    
    // Load more button
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }
    
    // Newsletter subscription
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', handleNewsletterSubscription);
    }
    
    // Hero slider controls
    if (prevBtn) prevBtn.addEventListener('click', previousSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Hero slider indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });
    
    // Click outside to close modals
    document.addEventListener('click', function(e) {
        if (categoryDropdown && !categoryToggle.contains(e.target) && !categoryDropdown.contains(e.target)) {
            categoryDropdown.classList.remove('active');
        }
        
        if (e.target === productModal) {
            closeProductModal();
        }
    });
    
    // Scroll events
    window.addEventListener('scroll', handleScroll);
}

function toggleMobileMenu() {
    // Mobile menu functionality
    console.log('Mobile menu toggled');
}

function toggleCategoryDropdown() {
    categoryDropdown.classList.toggle('active');
}

function handleSearchInput(e) {
    const query = e.target.value.trim();
    
    if (query.length > 2) {
        showSearchSuggestions();
        // Filter suggestions based on query
        const suggestions = products.filter(product => 
            product.title.toLowerCase().includes(query.toLowerCase()) ||
            product.brand.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );
        
        displaySearchSuggestions(suggestions);
    } else {
        hideSearchSuggestions();
    }
}

function showSearchSuggestions() {
    searchSuggestions.classList.add('active');
}

function hideSearchSuggestions() {
    setTimeout(() => {
        searchSuggestions.classList.remove('active');
    }, 200);
}

function displaySearchSuggestions(suggestions) {
    if (suggestions.length === 0) {
        searchSuggestions.innerHTML = `
            <div class="no-suggestions">
                <p>No products found</p>
            </div>
        `;
        return;
    }
    
    searchSuggestions.innerHTML = suggestions.slice(0, 5).map(product => `
        <div class="suggestion-item" onclick="selectSuggestion('${product.title}')">
            <img src="${product.image}" alt="${product.title}">
            <div class="suggestion-details">
                <h4>${product.title}</h4>
                <p>₹${product.price}</p>
            </div>
        </div>
    `).join('');
}

function selectSuggestion(title) {
    mainSearch.value = title;
    hideSearchSuggestions();
    performSearch(title);
}

function performSearch(query) {
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(query.toLowerCase()) ||
        product.brand.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    
    displayProducts(filteredProducts, productsGrid);
}

function toggleCartSidebar() {
    cartSidebar.classList.toggle('active');
    updateCartDisplay();
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
}

function toggleWishlistSidebar() {
    wishlistSidebar.classList.toggle('active');
    updateWishlistDisplay();
}

function closeWishlistSidebar() {
    wishlistSidebar.classList.remove('active');
}

function addToCart(productId, size = 'M', color = 'Default') {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => 
        item.id === productId && item.size === size && item.color === color
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            size,
            color,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    showNotification('Added to cart!', 'success');
}

function removeFromCart(productId, size, color) {
    cart = cart.filter(item => 
        !(item.id === productId && item.size === size && item.color === color)
    );
    
    updateCartCount();
    updateCartDisplay();
    saveCart();
}

function updateCartQuantity(productId, size, color, newQuantity) {
    const item = cart.find(item => 
        item.id === productId && item.size === size && item.color === color
    );
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId, size, color);
        } else {
            item.quantity = newQuantity;
            updateCartDisplay();
            saveCart();
        }
    }
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (!wishlist.find(item => item.id === productId)) {
        wishlist.push(product);
        updateWishlistCount();
        updateWishlistDisplay();
        saveWishlist();
        showNotification('Added to wishlist!', 'success');
    } else {
        showNotification('Already in wishlist!', 'info');
    }
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    updateWishlistCount();
    updateWishlistDisplay();
    saveWishlist();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <h3>Your cart is empty</h3>
                <p>Add some items to get started</p>
            </div>
        `;
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, '${item.size}', '${item.color}', ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, '${item.size}', '${item.color}', ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}', '${item.color}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function updateWishlistDisplay() {
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Add some items you love</p>
            </div>
        `;
        return;
    }
    
    wishlistItems.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div class="wishlist-item-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="wishlist-item-details">
                <div class="wishlist-item-title">${item.title}</div>
                <div class="wishlist-item-price">₹${item.price}</div>
                <div class="wishlist-item-actions">
                    <button class="btn-primary" onclick="addToCart(${item.id})">Add to Cart</button>
                    <button class="btn-outline" onclick="removeFromWishlist(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    modalBody.innerHTML = `
        <div class="product-modal-content">
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-modal-details">
                <h2>${product.title}</h2>
                <div class="product-modal-rating">
                    ${generateStars(product.rating)}
                    <span>${product.rating} (${product.reviews} reviews)</span>
                </div>
                <div class="product-modal-price">
                    <span class="current-price">₹${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                    ${product.discount > 0 ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <p class="product-modal-description">${product.description}</p>
                <div class="product-modal-options">
                    <div class="size-options">
                        <label>Size:</label>
                        <div class="size-buttons">
                            ${product.sizes.map(size => `<button class="size-btn" data-size="${size}">${size}</button>`).join('')}
                        </div>
                    </div>
                    <div class="color-options">
                        <label>Color:</label>
                        <div class="color-buttons">
                            ${product.colors.map(color => `<button class="color-btn" data-color="${color}" style="background-color: ${getColorValue(color)}"></button>`).join('')}
                        </div>
                    </div>
                </div>
                <div class="product-modal-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="btn btn-outline" onclick="addToWishlist(${product.id})">Add to Wishlist</button>
                </div>
            </div>
        </div>
    `;
    
    productModal.classList.add('active');
}

function closeProductModal() {
    productModal.classList.remove('active');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function getColorValue(color) {
    const colorMap = {
        'Red': '#ff0000',
        'Blue': '#0000ff',
        'Black': '#000000',
        'White': '#ffffff',
        'Gray': '#808080',
        'Green': '#008000',
        'Yellow': '#ffff00',
        'Navy': '#000080',
        'Brown': '#8b4513',
        'Tan': '#d2b48c'
    };
    return colorMap[color] || '#cccccc';
}

function handleFilterClick(e) {
    const filter = e.target.getAttribute('data-filter');
    
    // Update active filter
    filterTabs.forEach(tab => tab.classList.remove('active'));
    e.target.classList.add('active');
    
    currentFilter = filter;
    
    // Filter and display products
    filterAndDisplayProducts();
}

function handleSortChange(e) {
    currentSort = e.target.value;
    filterAndDisplayProducts();
}

function filterAndDisplayProducts() {
    let filteredProducts = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(p => p.category === currentFilter);
    }
    
    // Apply sorting
    switch(currentSort) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => b.id - a.id);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        default: // popularity
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
    }
    
    displayProducts(filteredProducts, productsGrid);
}

function initializeProducts() {
    // Display featured products
    displayProducts(products, productsGrid);
    
    // Display category-specific products
    displayProducts(products.filter(p => p.category === 'women'), document.getElementById('women-products'));
    displayProducts(products.filter(p => p.category === 'men'), document.getElementById('men-products'));
    displayProducts(products.filter(p => p.category === 'kids'), document.getElementById('kids-products'));
    displayProducts(products.filter(p => p.category === 'accessories'), document.getElementById('accessories-products'));
}

function displayProducts(productsToShow, container) {
    if (!container) return;
    
    container.innerHTML = productsToShow.map(product => `
        <div class="product-card animate-on-scroll" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                <div class="product-actions">
                    <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="showProductModal(${product.id})" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-content">
                <div class="product-title">${product.title}</div>
                <div class="product-brand">${product.brand}</div>
                <div class="product-price">
                    <span class="current-price">₹${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                    ${product.discount > 0 ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function loadMoreProducts() {
    // Simulate loading more products
    const currentProducts = Array.from(productsGrid.children);
    const remainingProducts = products.slice(currentProducts.length, currentProducts.length + 4);
    
    if (remainingProducts.length === 0) {
        loadMoreBtn.style.display = 'none';
        return;
    }
    
    remainingProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card animate-on-scroll';
    card.setAttribute('data-product-id', product.id);
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-actions">
                <button class="action-btn" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                    <i class="fas fa-heart"></i>
                </button>
                <button class="action-btn" onclick="showProductModal(${product.id})" title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
        </div>
        <div class="product-content">
            <div class="product-title">${product.title}</div>
            <div class="product-brand">${product.brand}</div>
            <div class="product-price">
                <span class="current-price">₹${product.price}</span>
                ${product.originalPrice ? `<span class="original-price">₹${product.originalPrice}</span>` : ''}
                ${product.discount > 0 ? `<span class="discount">${product.discount}% OFF</span>` : ''}
            </div>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span class="rating-text">(${product.reviews})</span>
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i>
                Add to Cart
            </button>
        </div>
    `;
    return card;
}

function initializeHeroSlider() {
    // Auto-advance slides
    slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
        heroBanner.addEventListener('mouseenter', () => clearInterval(slideInterval));
        heroBanner.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
}

function previousSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlide();
}

function updateSlide() {
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

function handleNewsletterSubscription() {
    const email = newsletterEmail.value.trim();
    
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate subscription
    showNotification('Thank you for subscribing!', 'success');
    newsletterEmail.value = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}-circle"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add stagger effect for grid items
                if (entry.target.classList.contains('stagger-item')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Observe all animation elements
    document.querySelectorAll('.animate-on-scroll, .fade-in, .slide-in-left, .slide-in-right, .scale-in, .rotate-in, .bounce-in, .stagger-item').forEach(el => {
        observer.observe(el);
    });
    
    // Add parallax effect to hero elements
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

function handleScroll() {
    const scrollY = window.scrollY;
    
    // Add scroll effects here if needed
}

// Navigation Functions
function setupNavigationLinks() {
    // Main navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);
        });
    });
    
    // Category dropdown links
    const categoryLinks = document.querySelectorAll('.category-section a');
    categoryLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);
        });
    });
}

function navigateToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
        
        // Close category dropdown if open
        if (categoryDropdown && categoryDropdown.classList.contains('active')) {
            categoryDropdown.classList.remove('active');
        }
        
        // Smooth scroll to section
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Update active nav link
        updateActiveNavLink(sectionId);
    }
}

function navigateToCategory(category) {
    const section = document.getElementById(category);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Update active nav link
        updateActiveNavLink(category);
        
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    }
}

function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${activeId}`) {
            link.classList.add('active');
        }
    });
}

// Local storage functions
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Add CSS for notifications and other dynamic elements
const dynamicCSS = `
@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes slideOutRight {
    from {
        opacity: 1;
        transform: translateX(0);
    }
    to {
        opacity: 0;
        transform: translateX(100px);
    }
}

.suggestion-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.suggestion-item:hover {
    background: var(--bg-secondary);
}

.suggestion-item img {
    width: 50px;
    height: 50px;
    object-fit: cover;
    border-radius: 4px;
}

.suggestion-details h4 {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--text-primary);
}

.suggestion-details p {
    font-size: 12px;
    color: var(--primary-color);
    font-weight: 600;
}

.no-suggestions {
    padding: 20px;
    text-align: center;
    color: var(--text-secondary);
}

.product-modal-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 2rem;
}

.product-modal-image img {
    width: 100%;
    height: 500px;
    object-fit: cover;
    border-radius: 8px;
}

.product-modal-details h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--text-primary);
    font-weight: 700;
}

.product-modal-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 1rem;
}

.product-modal-price {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.current-price {
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--text-primary);
}

.original-price {
    font-size: 1rem;
    color: var(--text-light);
    text-decoration: line-through;
}

.discount {
    color: var(--primary-color);
    font-size: 0.875rem;
    font-weight: 600;
    background: rgba(255, 61, 113, 0.1);
    padding: 2px 6px;
    border-radius: 4px;
}

.product-modal-description {
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
    line-height: 1.6;
}

.product-modal-options {
    margin-bottom: 1.5rem;
}

.size-options,
.color-options {
    margin-bottom: 1rem;
}

.size-options label,
.color-options label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--text-primary);
}

.size-buttons,
.color-buttons {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.size-btn {
    padding: 8px 16px;
    border: 1px solid var(--border-light);
    background: var(--bg-primary);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 14px;
    min-width: 40px;
    text-align: center;
}

.size-btn:hover,
.size-btn.active {
    background: var(--primary-color);
    color: var(--text-white);
    border-color: var(--primary-color);
}

.color-btn {
    width: 32px;
    height: 32px;
    border: 2px solid var(--border-light);
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.2s ease;
}

.color-btn:hover,
.color-btn.active {
    border-color: var(--primary-color);
    transform: scale(1.1);
}

.product-modal-actions {
    display: flex;
    gap: 1rem;
}

.btn {
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
}

.btn-primary {
    background: var(--primary-color);
    color: var(--text-white);
}

.btn-primary:hover {
    background: var(--primary-dark);
    transform: translateY(-1px);
}

.btn-outline {
    background: transparent;
    color: var(--primary-color);
    border: 2px solid var(--primary-color);
}

.btn-outline:hover {
    background: var(--primary-color);
    color: var(--text-white);
}

@media (max-width: 768px) {
    .product-modal-content {
        grid-template-columns: 1fr;
    }
    
    .product-modal-actions {
        flex-direction: column;
    }
}
`;

// Inject dynamic CSS
const style = document.createElement('style');
style.textContent = dynamicCSS;
document.head.appendChild(style);