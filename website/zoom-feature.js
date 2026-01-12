// Product Image Zoom/Close Look Feature
document.addEventListener('DOMContentLoaded', () => {
    // Add zoom button to all product images
    const productImages = document.querySelectorAll('.product-image');
    
    productImages.forEach(productImage => {
        const img = productImage.querySelector('img');
        if (!img) return;
        
        // Create zoom button
        const zoomBtn = document.createElement('button');
        zoomBtn.className = 'btn-zoom';
        zoomBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
                <path d="M11 8v6M8 11h6"></path>
            </svg>
            <span>Close Look</span>
        `;
        zoomBtn.setAttribute('aria-label', 'Zoom product image');
        
        // Add click handler
        zoomBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const imageSrc = img.src || img.getAttribute('data-src') || img.getAttribute('src');
            openZoomView(imageSrc, img.alt);
        });
        
        // Add zoom button to product image container
        productImage.appendChild(zoomBtn);
        
        // Also allow clicking on image to zoom
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            const imageSrc = img.src || img.getAttribute('data-src') || img.getAttribute('src');
            openZoomView(imageSrc, img.alt);
        });
        
        // Handle image load errors
        img.addEventListener('error', function() {
            // If image fails to load, try fallback
            const productCard = this.closest('.product-card');
            if (productCard) {
                const productName = productCard.querySelector('.product-name')?.textContent || 'Product';
                // Use a placeholder with product name
                this.src = `https://placehold.co/400x500/f8e8e8/2c2c2c?text=${encodeURIComponent(productName)}`;
            }
        });
    });
});

// Open zoom modal
function openZoomView(imageSrc, imageAlt) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'zoom-modal';
    modal.innerHTML = `
        <div class="zoom-modal-content">
            <button class="zoom-close" aria-label="Close zoom">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
            <div class="zoom-image-container">
                <img src="${imageSrc}" alt="${imageAlt}" class="zoom-image" id="zoomImage">
                <div class="zoom-controls">
                    <button class="zoom-btn zoom-in" aria-label="Zoom in">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="16"></line>
                            <line x1="8" y1="12" x2="16" y2="12"></line>
                        </svg>
                    </button>
                    <button class="zoom-btn zoom-out" aria-label="Zoom out">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="8" y1="12" x2="16" y2="12"></line>
                        </svg>
                    </button>
                    <button class="zoom-btn zoom-reset" aria-label="Reset zoom">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                            <path d="M21 3v5h-5"></path>
                            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                            <path d="M3 21v-5h5"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Zoom functionality
    let currentZoom = 1;
    const zoomImage = modal.querySelector('#zoomImage');
    const zoomInBtn = modal.querySelector('.zoom-in');
    const zoomOutBtn = modal.querySelector('.zoom-out');
    const zoomResetBtn = modal.querySelector('.zoom-reset');
    
    function updateZoom() {
        zoomImage.style.transform = `scale(${currentZoom})`;
    }
    
    zoomInBtn.addEventListener('click', () => {
        if (currentZoom < 3) {
            currentZoom += 0.25;
            updateZoom();
        }
    });
    
    zoomOutBtn.addEventListener('click', () => {
        if (currentZoom > 0.5) {
            currentZoom -= 0.25;
            updateZoom();
        }
    });
    
    zoomResetBtn.addEventListener('click', () => {
        currentZoom = 1;
        updateZoom();
    });
    
    // Mouse wheel zoom
    zoomImage.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY < 0 && currentZoom < 3) {
            currentZoom += 0.1;
        } else if (e.deltaY > 0 && currentZoom > 0.5) {
            currentZoom -= 0.1;
        }
        updateZoom();
    });
    
    // Pan functionality (drag to move zoomed image)
    let isDragging = false;
    let startX, startY, scrollLeft, scrollTop;
    
    zoomImage.parentElement.addEventListener('mousedown', (e) => {
        if (currentZoom > 1) {
            isDragging = true;
            startX = e.pageX - zoomImage.parentElement.offsetLeft;
            startY = e.pageY - zoomImage.parentElement.offsetTop;
            scrollLeft = zoomImage.parentElement.scrollLeft;
            scrollTop = zoomImage.parentElement.scrollTop;
        }
    });
    
    zoomImage.parentElement.addEventListener('mouseleave', () => {
        isDragging = false;
    });
    
    zoomImage.parentElement.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    zoomImage.parentElement.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - zoomImage.parentElement.offsetLeft;
        const y = e.pageY - zoomImage.parentElement.offsetTop;
        const walkX = (x - startX) * 2;
        const walkY = (y - startY) * 2;
        zoomImage.parentElement.scrollLeft = scrollLeft - walkX;
        zoomImage.parentElement.scrollTop = scrollTop - walkY;
    });
    
    // Close modal
    const closeBtn = modal.querySelector('.zoom-close');
    const closeModal = () => {
        modal.remove();
        document.body.style.overflow = '';
    };
    
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
    
    // Prevent image drag
    zoomImage.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
};

