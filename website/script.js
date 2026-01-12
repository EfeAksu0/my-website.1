// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to Top Button
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Cart Functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartCount = document.querySelector('.cart-count');
const cartBtn = document.querySelector('.cart-btn');

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Add to Cart
const addToCartButtons = document.querySelectorAll('.btn-add-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        
        const existingItem = cart.find(item => item.name === productName);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        // Show feedback
        button.textContent = 'Added!';
        button.style.background = '#4CAF50';
        button.style.color = 'white';
        
        setTimeout(() => {
            button.textContent = 'Add to Cart';
            button.style.background = '';
            button.style.color = '';
        }, 1500);
    });
});

// Initialize cart count on page load
updateCartCount();

// Setup account button click handler (fallback if auth.js hasn't loaded yet)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const accountBtn = document.querySelector('.icon-btn[aria-label="Account"]') || 
                          document.querySelector('.account-btn');
        if (accountBtn && !accountBtn.hasAttribute('data-listener-added')) {
            accountBtn.setAttribute('data-listener-added', 'true');
            accountBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                // Check auth status
                if (auth && auth.isAuthenticated && auth.isAuthenticated()) {
                    window.location.href = 'profile.html';
                } else {
                    // Double check by getting current user
                    try {
                        if (supabase) {
                            const { data: { user } } = await supabase.auth.getUser();
                            if (user) {
                                window.location.href = 'profile.html';
                            } else {
                                window.location.href = 'login.html';
                            }
                        } else {
                            window.location.href = 'login.html';
                        }
                    } catch (error) {
                        window.location.href = 'login.html';
                    }
                }
            });
        }
    }, 500);
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Product image lazy loading
const productImages = document.querySelectorAll('.product-image img');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            observer.unobserve(img);
        }
    });
});

productImages.forEach(img => {
    if (img.dataset.src) {
        imageObserver.observe(img);
    }
});

// Quick View functionality (placeholder)
const quickViewButtons = document.querySelectorAll('.btn-quick-view');
quickViewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        alert(`Quick view for ${productName} - Feature coming soon!`);
    });
});

// Search functionality - redirect to search page
const searchBtn = document.querySelector('.icon-btn[aria-label="Search"]');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        window.location.href = 'search.html';
    });
}

// Account button - handled by auth.js
// The auth.js file will update the account button behavior based on login state

// Cart button click - navigate to cart page
if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        window.location.href = 'cart.html';
    });
}

