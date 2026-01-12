// Authentication Functions
class Auth {
    constructor() {
        this.user = null;
        // Wait for Supabase to be initialized
        if (typeof supabase !== 'undefined' && supabase) {
            this.init();
        } else {
            // Retry after a short delay
            setTimeout(() => {
                if (typeof supabase !== 'undefined' && supabase) {
                    this.init();
                }
            }, 100);
        }
    }

    async init() {
        if (!supabase) return;
        
        // Check if user is already logged in
        const { data: { session } } = await supabase.auth.getSession();
        if (session && session.user) {
            this.user = session.user;
            this.updateUI();
            
            // DO NOT redirect here - let the head script handle it
            // This prevents multiple redirects and flickering
        }

        // Listen for auth changes
        if (supabase) {
            let isInitialLoad = true;
            supabase.auth.onAuthStateChange((event, session) => {
                // Skip on initial load
                if (isInitialLoad) {
                    isInitialLoad = false;
                    if (event === 'SIGNED_IN' && session) {
                        this.user = session.user;
                        this.updateUI();
                    }
                    return;
                }
                
                if (event === 'SIGNED_IN') {
                    this.user = session.user;
                    this.updateUI();
                    // Only redirect on SIGN_IN event (not initial load) and only if on login/register
                    // But check if we're already redirecting to prevent flickering
                    if (!window.authRedirecting) {
                        const currentPath = window.location.pathname || window.location.href;
                        if ((currentPath.includes('login.html') || currentPath.includes('register.html'))) {
                            window.authRedirecting = true;
                            window.location.replace('profile.html');
                        }
                    }
                } else if (event === 'SIGNED_OUT') {
                    this.user = null;
                    this.updateUI();
                    window.authRedirecting = false;
                }
            });
        }
    }

    async signUp(email, password, fullName) {
        try {
            if (!supabase) {
                throw new Error('Supabase not initialized. Please check your config.js');
            }
            
            // Check if email already exists in profiles table
            const { data: existingProfile, error: checkError } = await supabase
                .from('profiles')
                .select('email')
                .eq('email', email.toLowerCase().trim())
                .maybeSingle();
            
            if (existingProfile) {
                throw new Error('This email address is already registered. Please use a different email or try logging in.');
            }
            
            // Also check in auth users by attempting to sign in (this will fail if user doesn't exist)
            // But we'll let Supabase handle the duplicate check during signUp
            
            // Sign up the user WITHOUT email confirmation requirement
            // We'll handle verification with OTP code instead
            const normalizedEmail = email.toLowerCase().trim();
            
            const { data, error } = await supabase.auth.signUp({
                email: normalizedEmail,
                password: password,
                options: {
                    data: {
                        full_name: fullName
                    },
                    emailRedirectTo: `${window.location.origin}/verify.html`
                }
            });

            if (error) {
                // Check for duplicate email error
                if (error.message && (error.message.includes('already registered') || 
                    error.message.includes('already exists') || 
                    error.message.includes('User already registered'))) {
                    throw new Error('This email address is already registered. Please use a different email or try logging in.');
                }
                throw error;
            }

            // After signup, send OTP code for email verification
            // signInWithOtp sends an 8-digit code (if Email OTP is enabled in Supabase settings)
            // Wait a moment for user to be fully created
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Try to send OTP code - don't fail registration if this fails
            const { error: otpError } = await supabase.auth.signInWithOtp({
                email: normalizedEmail,
                options: {
                    shouldCreateUser: false, // User already exists from signup
                    emailRedirectTo: `${window.location.origin}/verify.html`
                }
            });

            if (otpError) {
                console.error('OTP send error:', otpError);
                // Don't throw error - registration succeeded, OTP is optional
                // User can still verify via email link or resend OTP on verify page
            }

            // Insert user profile into database (even if not verified yet)
            if (data.user) {
                const { error: profileError } = await supabase
                    .from('profiles')
                    .insert([
                        {
                            id: data.user.id,
                            email: normalizedEmail,
                            full_name: fullName,
                            created_at: new Date().toISOString()
                        }
                    ]);

                if (profileError && profileError.code !== '23505') {
                    console.error('Profile creation error:', profileError);
                }
            }

            return { data, error: null };
        } catch (error) {
            return { data: null, error };
        }
    }

    async verifyEmail(email, code) {
        try {
            if (!supabase) {
                throw new Error('Supabase not initialized. Please check your config.js');
            }

            // Verify the OTP code
            // Use 'email' type for OTP verification
            const { data, error } = await supabase.auth.verifyOtp({
                email: email.toLowerCase().trim(),
                token: code,
                type: 'email'
            });

            if (error) throw error;

            // After successful OTP verification, also confirm the user's email
            // This ensures the user is marked as email_confirmed in Supabase
            if (data.user && !data.user.email_confirmed_at) {
                // The OTP verification should have confirmed the email, but let's make sure
                // by updating the user's email confirmation status
                const { error: updateError } = await supabase.auth.updateUser({
                    data: { email_verified: true }
                });
                
                if (updateError) {
                    console.error('Email confirmation update error:', updateError);
                }
            }

            return { data, error: null };
        } catch (error) {
            return { data: null, error };
        }
    }

    async resendVerificationCode(email) {
        try {
            if (!supabase) {
                throw new Error('Supabase not initialized. Please check your config.js');
            }

            // Resend OTP code using signInWithOtp
            const { data, error } = await supabase.auth.signInWithOtp({
                email: email.toLowerCase().trim(),
                options: {
                    shouldCreateUser: false // Don't create user, just send OTP
                }
            });

            if (error) throw error;

            return { data, error: null };
        } catch (error) {
            return { data: null, error };
        }
    }

    async signIn(email, password) {
        try {
            if (!supabase) {
                throw new Error('Supabase not initialized. Please check your config.js');
            }
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (error) throw error;
            return { data, error: null };
        } catch (error) {
            return { data: null, error };
        }
    }

    async signOut() {
        try {
            // Set logout flag to prevent redirects
            window.justLoggedOut = true;
            window.loginAuthCheckDone = false;
            window.profileAuthCheckDone = false;
            
            if (!supabase) {
                throw new Error('Supabase not initialized. Please check your config.js');
            }
            
            // Sign out from Supabase
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            
            // Clear all Supabase session data from localStorage
            try {
                const projectRef = 'sdknihhietwdfzzdxteg';
                const sessionKey = `sb-${projectRef}-auth-token`;
                localStorage.removeItem(sessionKey);
                
                // Clear any other Supabase auth keys
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.includes('sb-') && (key.includes('auth') || key.includes('token'))) {
                        localStorage.removeItem(key);
                    }
                });
            } catch(e) {
                console.error('Error clearing localStorage:', e);
            }
            
            // Clear user data
            this.user = null;
            this.updateUI();
            
            // Clear any auth flags
            window.authRedirecting = false;
            window.authRedirected = false;
            
            // Clear cart (optional - you might want to keep it)
            // localStorage.removeItem('cart');
            
            // Redirect to login page immediately
            window.location.replace('login.html');
            return { error: null };
        } catch (error) {
            console.error('Logout error:', error);
            // Even if there's an error, clear data and redirect
            window.justLoggedOut = true;
            this.user = null;
            
            // Clear localStorage
            try {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.includes('sb-') && (key.includes('auth') || key.includes('token'))) {
                        localStorage.removeItem(key);
                    }
                });
            } catch(e) {}
            
            window.location.replace('login.html');
            return { error };
        }
    }

    async getCurrentUser() {
        if (!supabase) return null;
        const { data: { user } } = await supabase.auth.getUser();
        return user;
    }

    async getUserProfile() {
        if (!this.user || !supabase) return null;
        
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', this.user.id)
            .single();

        if (error) {
            console.error('Error fetching profile:', error);
            return null;
        }

        return data;
    }

    async updateProfile(updates) {
        if (!this.user || !supabase) return { error: 'Not authenticated or Supabase not initialized' };

        const { data, error } = await supabase
            .from('profiles')
            .update(updates)
            .eq('id', this.user.id);

        return { data, error };
    }

    updateUI() {
        const accountBtn = document.querySelector('.icon-btn[aria-label="Account"]') || 
                          document.querySelector('.account-btn');
        const userMenu = document.querySelector('.user-menu');
        const loginLink = document.querySelector('.login-link');
        const logoutBtn = document.querySelector('.logout-btn');

        if (accountBtn) {
            // Remove existing click handlers by replacing the button
            const newBtn = accountBtn.cloneNode(true);
            accountBtn.parentNode.replaceChild(newBtn, accountBtn);
            
            newBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                // Prevent multiple clicks
                if (newBtn.disabled) return;
                newBtn.disabled = true;
                
                // Get current page
                const currentPage = window.location.pathname || window.location.href;
                const isOnProfile = currentPage.includes('profile.html');
                const isOnLogin = currentPage.includes('login.html');
                
                // Check auth state with Supabase
                let isAuthenticated = false;
                
                if (typeof supabase !== 'undefined' && supabase) {
                    try {
                        const { data: { session } } = await supabase.auth.getSession();
                        isAuthenticated = !!(session && session.user);
                    } catch(error) {
                        console.error('Auth check error:', error);
                        // Fallback to auth object
                        isAuthenticated = !!(this.user);
                    }
                } else if (this.user) {
                    isAuthenticated = true;
                }
                
                // Only redirect if needed and not already on correct page
                if (isAuthenticated && !isOnProfile) {
                    // User is logged in - go to profile
                    window.location.href = 'profile.html';
                } else if (!isAuthenticated && !isOnLogin) {
                    // User is not logged in - go to login
                    window.location.href = 'login.html';
                }
                
                // Re-enable button after a delay
                setTimeout(() => {
                    newBtn.disabled = false;
                }, 1000);
            });
        }

        if (userMenu) userMenu.style.display = this.user ? 'block' : 'none';
        if (loginLink) loginLink.style.display = this.user ? 'none' : 'block';
        if (logoutBtn) logoutBtn.style.display = this.user ? 'block' : 'none';
    }

    isAuthenticated() {
        return this.user !== null;
    }
}

// Initialize auth instance
const auth = new Auth();
window.auth = auth; // Make it globally accessible

