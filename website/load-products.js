// Load products dynamically from products-data.js
document.addEventListener('DOMContentLoaded', () => {
    // Function to create product card HTML
    function createProductCard(product) {
        // Use fallback image if main image fails to load
        const fallback = product.fallbackImage || `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(product.name)}`;
        const imageSrc = product.image || fallback;
        
        return `
            <div class="product-card">
                <div class="product-image">
                    <img src="${imageSrc}" 
                         alt="${product.name}" 
                         loading="lazy"
                         onerror="if(this.src !== '${fallback}') { this.src = '${fallback}'; }">
                    <div class="product-overlay">
                        <button class="btn-quick-view" onclick="quickView(${product.id})">Quick View</button>
                        <button class="btn-add-cart" onclick="addToCart('${product.name}', '${product.price}')">Add to Cart</button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">${product.price}</p>
                </div>
            </div>
        `;
    }

    // Load products on index.html (show first 4)
    const indexProductsGrid = document.querySelector('#collections .products-grid');
    if (indexProductsGrid && typeof productsData !== 'undefined') {
        const firstFourProducts = productsData.slice(0, 4);
        indexProductsGrid.innerHTML = firstFourProducts.map(product => createProductCard(product)).join('');
    }

    // Load all products on fall-winter.html
    const fallWinterProductsGrid = document.querySelector('#fallWinterProductsGrid') || 
                                   document.querySelector('.collection-products .products-grid');
    if (fallWinterProductsGrid && typeof productsData !== 'undefined') {
        const fallWinterProducts = productsData.filter(p => p.category === 'Fall/Winter');
        fallWinterProductsGrid.innerHTML = fallWinterProducts.map(product => createProductCard(product)).join('');
    }

    // Load bridal products on bridal.html
    const bridalProductsGrid = document.querySelector('#bridalProductsGrid');
    if (bridalProductsGrid && typeof productsData !== 'undefined') {
        const bridalProducts = productsData.filter(p => p.category === 'Bridal');
        bridalProductsGrid.innerHTML = bridalProducts.map(product => {
            const fallback = product.fallbackImage || `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(product.name)}`;
            const imageSrc = product.image || fallback;
            const soldOutBadge = product.soldOut ? '<div class="sold-out-badge">Hepsi satıldı</div>' : '';
            return `
                <div class="product-card ${product.soldOut ? 'sold-out' : ''}">
                    ${soldOutBadge}
                    <div class="product-image">
                        <img src="${imageSrc}" 
                             alt="${product.name}" 
                             loading="lazy"
                             onerror="if(this.src !== '${fallback}') { this.src = '${fallback}'; }">
                        <div class="product-overlay">
                            <button class="btn-quick-view" onclick="quickView(${product.id})">Quick View</button>
                            <button class="btn-add-cart" onclick="addToCart('${product.name}', '${product.price}')" ${product.soldOut ? 'disabled' : ''}>Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Load all products on all-products.html
    const allProductsGrid = document.querySelector('#allProductsGrid');
    if (allProductsGrid && typeof productsData !== 'undefined') {
        // Show all products from all categories
        allProductsGrid.innerHTML = productsData.map(product => {
            const fallback = product.fallbackImage || `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(product.name)}`;
            const imageSrc = product.image || fallback;
            const soldOutBadge = product.soldOut ? '<div class="sold-out-badge">Hepsi satıldı</div>' : '';
            return `
                <div class="product-card ${product.soldOut ? 'sold-out' : ''}">
                    ${soldOutBadge}
                    <div class="product-image">
                        <img src="${imageSrc}" 
                             alt="${product.name}" 
                             loading="lazy"
                             onerror="if(this.src !== '${fallback}') { this.src = '${fallback}'; }">
                        <div class="product-overlay">
                            <button class="btn-quick-view" onclick="quickView(${product.id})">Quick View</button>
                            <button class="btn-add-cart" onclick="addToCart('${product.name}', '${product.price}')" ${product.soldOut ? 'disabled' : ''}>Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Re-initialize zoom feature after products are loaded
    if (typeof openZoomView !== 'undefined') {
        // Zoom feature will be initialized by zoom-feature.js
        setTimeout(() => {
            // Trigger zoom feature initialization if needed
            const event = new Event('productsLoaded');
            document.dispatchEvent(event);
        }, 100);
    }
});

// Open product detail modal
function openProductDetail(productId) {
    if (typeof productsData === 'undefined') {
        alert('Product details coming soon!');
        return;
    }
    
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productDetailModal');
    const productImage = document.getElementById('detailProductImage');
    const productName = document.getElementById('detailProductName');
    const productPrice = document.getElementById('detailProductPrice');
    const productInfo = document.getElementById('detailProductInfo');
    const addToCartBtn = document.getElementById('detailAddToCart');
    
    // Set product details
    productImage.src = product.image || product.fallbackImage || '';
    productImage.alt = product.name;
    productName.textContent = product.name.toUpperCase();
    productPrice.textContent = product.price;
    
    // Set product information
    const productDetails = `
        Ürün teslim süresi 6-7 iş günüdür.<br>
        Kumaş türü: %100 Pamuk Modal.<br>
        Ürün body olarak teslim edilir.<br>
        Ürünün ön kısmında nakış detayı bulunmaktadır.<br>
        Ürünler tam kalıptır. Ürününüzü makinada 30 derece düşük ısıda yıkayınız.
    `;
    productInfo.innerHTML = productDetails;
    
    // Reset size selection
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    document.querySelector('.size-btn[data-size="S"]')?.classList.add('selected');
    
    // Update add to cart button
    addToCartBtn.onclick = () => {
        const selectedSize = document.querySelector('.size-btn.selected')?.dataset.size || 'S';
        addToCartWithSize(product.name, product.price, selectedSize);
        closeProductDetail();
    };
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close product detail modal
function closeProductDetail() {
    const modal = document.getElementById('productDetailModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 6L9 17l-5-5"></path>
            </svg>
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    // Add to body
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Hide and remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add to cart function with size
function addToCartWithSize(productName, productPrice, size) {
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product with same size already exists in cart
    const existingItem = cart.find(item => item.name === productName && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1,
            size: size
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
    
    // Show success message
    showToast(`${productName} (Beden: ${size}) sepete eklendi!`, 'success');
}

// Add to cart function (opens detail modal)
function addToCart(productName, productPrice) {
    // Find product by name
    if (typeof productsData !== 'undefined') {
        const product = productsData.find(p => p.name === productName);
        if (product) {
            openProductDetail(product.id);
            return;
        }
    }
    
    // Fallback: add directly if product not found
    addToCartWithSize(productName, productPrice, 'S');
}

// Quick view function
function quickView(productId) {
    openProductDetail(productId);
}

