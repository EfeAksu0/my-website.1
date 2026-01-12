// Profile Page Handler
document.addEventListener('DOMContentLoaded', async () => {
    // Verify authentication with Supabase (head script already checked, this is just verification)
    async function verifyAuth() {
        // Wait for Supabase to be ready
        if (typeof supabase !== 'undefined' && supabase) {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                return !!(session && session.user); // Return true if authenticated
            } catch(e) {
                console.error('Auth verification error:', e);
                return false;
            }
        }
        
        // Supabase not ready - wait a bit
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (typeof supabase !== 'undefined' && supabase) {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                return !!(session && session.user);
            } catch(e) {
                return false;
            }
        }
        
        return false; // No Supabase, assume not authenticated
    }
    
    // Verify authentication (head script already checked, this is just verification)
    const isAuthenticated = await verifyAuth();
    if (!isAuthenticated) {
        // Head script should have redirected already
        // But if we somehow get here, check one more time and redirect if needed
        if (!window.profileRedirected && !window.location.href.includes('login.html')) {
            window.profileRedirected = true;
            window.location.replace('login.html');
        }
        return;
    }
    
    // Clear redirect flags - we're authenticated and on profile page
    window.profileRedirected = false;
    
    // We're authenticated and on profile page - continue loading

    // Load user profile and orders
    await loadProfile();
    await loadOrders();
    await loadProfileStats();

    // Tab switching
    const tabItems = document.querySelectorAll('.profile-menu-item');
    const tabs = document.querySelectorAll('.profile-tab');

    tabItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = item.getAttribute('data-tab');

            // Update active states
            tabItems.forEach(i => i.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));

            item.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');

            // Load orders when orders tab is clicked
            if (targetTab === 'orders') {
                loadOrders();
            }
        });
    });

    // Profile form
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await updateProfile();
            await loadProfile(); // Reload to update display
        });
    }

    // Password form
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await updatePassword();
        });
    }
});

async function loadProfile() {
    try {
        const profile = await auth.getUserProfile();
        const user = await auth.getCurrentUser();

        let fullName = '';
        let email = '';
        let phone = '';
        let createdAt = '2024';

        if (profile) {
            fullName = profile.full_name || '';
            email = profile.email || user?.email || '';
            phone = profile.phone || '';
            if (profile.created_at) {
                const date = new Date(profile.created_at);
                createdAt = date.getFullYear().toString();
            }
        } else if (user) {
            fullName = user.user_metadata?.full_name || '';
            email = user.email || '';
            if (user.created_at) {
                const date = new Date(user.created_at);
                createdAt = date.getFullYear().toString();
            }
        }

        // Update form fields
        document.getElementById('profileFullName').value = fullName;
        document.getElementById('profileEmail').value = email;
        document.getElementById('profilePhone').value = phone;

        // Update display
        document.getElementById('profileDisplayName').textContent = fullName || 'User';
        document.getElementById('profileDisplayEmail').textContent = email;
        document.getElementById('memberSince').textContent = createdAt;
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

async function updateProfile() {
    const fullName = document.getElementById('profileFullName').value.trim();
    const phone = document.getElementById('profilePhone').value.trim();
    const errorDiv = document.getElementById('profileError');
    const successDiv = document.getElementById('profileSuccess');

    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';

    try {
        const { error } = await auth.updateProfile({
            full_name: fullName,
            phone: phone,
            updated_at: new Date().toISOString()
        });

        if (error) {
            errorDiv.textContent = error.message || 'Failed to update profile';
            errorDiv.style.display = 'block';
        } else {
            successDiv.textContent = 'Profile updated successfully!';
            successDiv.style.display = 'block';
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 3000);
        }
    } catch (error) {
        errorDiv.textContent = 'An unexpected error occurred';
        errorDiv.style.display = 'block';
    }
}

async function updatePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmNewPassword').value;
    const errorDiv = document.getElementById('passwordError');
    const successDiv = document.getElementById('passwordSuccess');

    errorDiv.style.display = 'none';
    successDiv.style.display = 'none';

    if (newPassword !== confirmPassword) {
        errorDiv.textContent = 'New passwords do not match';
        errorDiv.style.display = 'block';
        return;
    }

    if (newPassword.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters';
        errorDiv.style.display = 'block';
        return;
    }

    try {
        if (!supabase) {
            throw new Error('Supabase not initialized');
        }
        // Update password in Supabase
        const { error } = await supabase.auth.updateUser({
            password: newPassword
        });

        if (error) {
            errorDiv.textContent = error.message || 'Failed to update password';
            errorDiv.style.display = 'block';
        } else {
            successDiv.textContent = 'Password updated successfully!';
            successDiv.style.display = 'block';
            document.getElementById('passwordForm').reset();
            setTimeout(() => {
                successDiv.style.display = 'none';
            }, 3000);
        }
    } catch (error) {
        errorDiv.textContent = 'An unexpected error occurred';
        errorDiv.style.display = 'block';
    }
}

async function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    try {
        const user = await auth.getCurrentUser();
        if (!user || !supabase) {
            ordersList.innerHTML = '<p class="empty-state">Unable to load orders. Please try again.</p>';
            return;
        }

        // Fetch orders from database
        const { data: orders, error } = await supabase
            .from('orders')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error loading orders:', error);
            ordersList.innerHTML = '<p class="empty-state">Error loading orders. Please try again.</p>';
            return;
        }

        if (!orders || orders.length === 0) {
            ordersList.innerHTML = '<p class="empty-state">No orders yet. Start shopping to see your orders here!</p>';
            return;
        }

        // Fetch order items for each order
        const ordersWithItems = await Promise.all(
            orders.map(async (order) => {
                const { data: items } = await supabase
                    .from('order_items')
                    .select('*')
                    .eq('order_id', order.id);

                return {
                    ...order,
                    items: items || []
                };
            })
        );

        // Display orders
        ordersList.innerHTML = ordersWithItems.map(order => {
            const orderDate = new Date(order.created_at).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            const statusClass = order.status === 'completed' ? 'status-completed' : 
                              order.status === 'shipped' ? 'status-shipped' : 
                              order.status === 'processing' ? 'status-processing' : 'status-pending';

            return `
                <div class="order-card">
                    <div class="order-header">
                        <div class="order-info">
                            <h3 class="order-number">Order #${order.id.substring(0, 8)}</h3>
                            <p class="order-date">${orderDate}</p>
                        </div>
                        <div class="order-status">
                            <span class="status-badge ${statusClass}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
                            <span class="order-total">${parseFloat(order.total_amount).toFixed(2).replace('.', ',')} TL</span>
                        </div>
                    </div>
                    <div class="order-items">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <div class="order-item-info">
                                    <span class="order-item-name">${item.product_name}</span>
                                    <span class="order-item-quantity">x${item.quantity}</span>
                                </div>
                                <span class="order-item-price">${parseFloat(item.product_price).toFixed(2).replace('.', ',')} TL</span>
                            </div>
                        `).join('')}
                    </div>
                    ${order.shipping_address ? `
                        <div class="order-shipping">
                            <strong>Shipping Address:</strong>
                            <p>${JSON.parse(order.shipping_address).full_name || ''}<br>
                            ${JSON.parse(order.shipping_address).address_line1 || ''}<br>
                            ${JSON.parse(order.shipping_address).city || ''}, ${JSON.parse(order.shipping_address).postal_code || ''}</p>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    } catch (error) {
        console.error('Error loading orders:', error);
        ordersList.innerHTML = '<p class="empty-state">Error loading orders. Please try again.</p>';
    }
}

async function loadProfileStats() {
    try {
        const user = await auth.getCurrentUser();
        if (!user || !supabase) return;

        // Fetch orders for stats
        const { data: orders, error } = await supabase
            .from('orders')
            .select('total_amount, status')
            .eq('user_id', user.id);

        if (error) {
            console.error('Error loading stats:', error);
            return;
        }

        const totalOrders = orders ? orders.length : 0;
        const totalSpent = orders ? orders.reduce((sum, order) => sum + parseFloat(order.total_amount || 0), 0) : 0;
        const pendingOrders = orders ? orders.filter(o => o.status === 'pending' || o.status === 'processing').length : 0;

        document.getElementById('totalOrders').textContent = totalOrders;
        document.getElementById('totalSpent').textContent = totalSpent.toFixed(2).replace('.', ',') + ' TL';
        document.getElementById('pendingOrders').textContent = pendingOrders;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}


