// Search Page Handler
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    // Check for search query in URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    if (query) {
        searchInput.value = query;
        performSearch();
    } else {
        // Show all products by default
        showAllProducts();
    }

    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search as user types (with debounce)
    let searchTimeout;
    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (searchInput.value.trim() !== '') {
                performSearch();
            } else {
                // Show all products when search is cleared
                showAllProducts();
            }
        }, 300);
    });
});

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    const query = searchInput.value.trim();

    if (!query) {
        showPlaceholder();
        return;
    }

    // Perform search
    const results = searchProducts(query);

    // Display results
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="no-results">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <h2>No products found</h2>
                <p>Try searching with different keywords</p>
            </div>
        `;
    } else {
        searchResults.innerHTML = `
            <div class="results-header">
                <h2>Found ${results.length} product${results.length !== 1 ? 's' : ''}</h2>
            </div>
            <div class="products-grid">
                ${results.map(product => {
                const fallback = product.fallbackImage || `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(product.name)}`;
                const imageSrc = product.image || fallback;
                return `
                    <div class="product-card">
                        <div class="product-image">
                            <img src="${imageSrc}" 
                                 alt="${product.name}"
                                 onerror="this.onerror=null; this.src='${fallback}';">
                            <div class="product-overlay">
                                <button class="btn-quick-view" onclick="quickView(${product.id})">Quick View</button>
                                <button class="btn-add-cart" onclick="addToCartFromSearch('${product.name}', '${product.price}')">Add to Cart</button>
                            </div>
                        </div>
                        <div class="product-info">
                            <h3 class="product-name">${product.name}</h3>
                            <p class="product-price">${product.price}</p>
                            <p class="product-category">${product.category}</p>
                        </div>
                    </div>
                `;
            }).join('')}
            </div>
        `;
    }
}

function showAllProducts() {
    const searchResults = document.getElementById('searchResults');
    const allProducts = productsData;

    searchResults.innerHTML = `
        <div class="results-header">
            <h2>All Products (${allProducts.length})</h2>
        </div>
        <div class="products-grid">
            ${allProducts.map(product => {
                const fallback = product.fallbackImage || `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(product.name)}`;
                const imageSrc = product.image || fallback;
                return `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${imageSrc}" 
                             alt="${product.name}"
                             onerror="this.onerror=null; this.src='${fallback}';">
                        <div class="product-overlay">
                            <button class="btn-quick-view" onclick="quickView(${product.id})">Quick View</button>
                            <button class="btn-add-cart" onclick="addToCartFromSearch('${product.name}', '${product.price}')">Add to Cart</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-price">${product.price}</p>
                        <p class="product-category">${product.category}</p>
                    </div>
                </div>
            `;
            }).join('')}
        </div>
    `;
}

function showPlaceholder() {
    const searchResults = document.getElementById('searchResults');
    searchResults.innerHTML = `
        <div class="search-placeholder">
            <p>Enter a search term to find products</p>
        </div>
    `;
}

function addToCartFromSearch(productName, productPrice) {
    // Find product by name and open detail modal
    if (typeof productsData !== 'undefined') {
        const product = productsData.find(p => p.name === productName);
        if (product && typeof openProductDetail === 'function') {
            openProductDetail(product.id);
            return;
        }
    }
    
    // Fallback: add directly if product not found
    if (typeof addToCartWithSize === 'function') {
        addToCartWithSize(productName, productPrice, 'S');
    }
}

function quickView(productId) {
    if (typeof openProductDetail === 'function') {
        openProductDetail(productId);
    } else {
        const product = productsData.find(p => p.id === productId);
        if (product) {
            alert(`${product.name}\n\n${product.description}\n\nPrice: ${product.price}\nCategory: ${product.category}`);
        }
    }
}

