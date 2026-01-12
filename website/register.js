// Register Form Handler
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    // Real-time password validation
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', () => {
            if (confirmPasswordInput.value && passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordInput.setCustomValidity('Passwords do not match');
            } else {
                confirmPasswordInput.setCustomValidity('');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Hide previous messages
            errorMessage.style.display = 'none';
            successMessage.style.display = 'none';

            const fullName = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;
            const terms = document.getElementById('terms').checked;
            const submitBtn = registerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Validate inputs
            if (!fullName || !email || !password || !confirmPassword) {
                showError('Please fill in all fields');
                return;
            }

            if (password.length < 6) {
                showError('Password must be at least 6 characters long');
                return;
            }

            if (password !== confirmPassword) {
                showError('Passwords do not match');
                return;
            }

            if (!terms) {
                showError('Please agree to the Terms & Conditions');
                return;
            }

            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.textContent = 'Creating account...';

            try {
                // Wait for auth to be ready
                let authInstance = window.auth || auth;
                if (!authInstance) {
                    // Wait a bit for auth to initialize
                    await new Promise(resolve => setTimeout(resolve, 500));
                    authInstance = window.auth || auth;
                }
                
                if (!authInstance) {
                    showError('Authentication system not ready. Please refresh the page and try again.');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    return;
                }

                const { data, error } = await authInstance.signUp(email, password, fullName);

                if (error) {
                    // Show user-friendly error messages
                    let errorMessage = error.message || 'Registration failed. Please try again.';
                    
                    // Handle specific duplicate email errors
                    if (errorMessage.includes('already registered') || 
                        errorMessage.includes('already exists') ||
                        errorMessage.includes('User already registered')) {
                        errorMessage = 'This email address is already registered. Please use a different email or try logging in.';
                    }
                    
                    showError(errorMessage);
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                } else {
                    // Store email in sessionStorage for verification page
                    sessionStorage.setItem('pendingVerificationEmail', email);
                    
                    showSuccess('Account created! Check your email for the 8-digit verification code.');
                    setTimeout(() => {
                        window.location.href = 'verify.html';
                    }, 1500);
                }
            } catch (err) {
                console.error('Registration error:', err);
                showError(err.message || 'An unexpected error occurred. Please try again.');
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function showSuccess(message) {
        successMessage.textContent = message;
        successMessage.style.display = 'block';
    }
});

