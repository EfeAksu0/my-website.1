// Email Verification Handler
document.addEventListener('DOMContentLoaded', () => {
    const verifyForm = document.getElementById('verifyForm');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const verificationCodeInput = document.getElementById('verificationCode');
    const verifyEmailDisplay = document.getElementById('verifyEmail');
    const resendCodeLink = document.getElementById('resendCode');

    // Get email from sessionStorage (set during registration)
    const email = sessionStorage.getItem('pendingVerificationEmail');
    
    if (!email) {
        // No email found, redirect to register
        showError('No pending verification found. Please register again.');
        setTimeout(() => {
            window.location.href = 'register.html';
        }, 2000);
        return;
    }

    // Display email (partially masked)
    const maskedEmail = maskEmail(email);
    verifyEmailDisplay.textContent = maskedEmail;

    // Format verification code input (only numbers, max 8 digits)
    verificationCodeInput.addEventListener('input', (e) => {
        // Remove any non-numeric characters
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 8);
    });

    // Auto-submit when 8 digits are entered
    verificationCodeInput.addEventListener('input', (e) => {
        if (e.target.value.length === 8) {
            // Small delay before auto-submit for better UX
            setTimeout(() => {
                verifyForm.dispatchEvent(new Event('submit'));
            }, 300);
        }
    });

    // Verify form submission
    if (verifyForm) {
        verifyForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Hide previous messages
            errorMessage.style.display = 'none';
            successMessage.style.display = 'none';

            const code = verificationCodeInput.value.trim();
            const submitBtn = verifyForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Validate code
            if (!code || code.length !== 8) {
                showError('Please enter a valid 8-digit code');
                return;
            }

            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.textContent = 'Verifying...';

            try {
                // Wait for auth to be ready
                let authInstance = window.auth || auth;
                if (!authInstance) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                    authInstance = window.auth || auth;
                }
                
                if (!authInstance) {
                    showError('Authentication system not ready. Please refresh the page and try again.');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    return;
                }

                // Verify the code using Supabase
                const { data, error } = await authInstance.verifyEmail(email, code);

                if (error) {
                    showError(error.message || 'Invalid verification code. Please try again.');
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    // Clear input on error
                    verificationCodeInput.value = '';
                    verificationCodeInput.focus();
                } else {
                    showSuccess('Email verified successfully! Redirecting to login...');
                    // Clear session storage
                    sessionStorage.removeItem('pendingVerificationEmail');
                    setTimeout(() => {
                        window.location.href = 'login.html';
                    }, 1500);
                }
            } catch (err) {
                console.error('Verification error:', err);
                showError('An unexpected error occurred. Please try again.');
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                verificationCodeInput.value = '';
                verificationCodeInput.focus();
            }
        });
    }

    // Resend code
    if (resendCodeLink) {
        resendCodeLink.addEventListener('click', async (e) => {
            e.preventDefault();
            
            errorMessage.style.display = 'none';
            successMessage.style.display = 'none';

            const originalText = resendCodeLink.textContent;
            resendCodeLink.textContent = 'Sending...';
            resendCodeLink.style.pointerEvents = 'none';

            try {
                let authInstance = window.auth || auth;
                if (!authInstance) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                    authInstance = window.auth || auth;
                }

                if (!authInstance) {
                    showError('Authentication system not ready. Please refresh the page.');
                    resendCodeLink.textContent = originalText;
                    resendCodeLink.style.pointerEvents = 'auto';
                    return;
                }

                // Resend verification code
                const { error } = await authInstance.resendVerificationCode(email);

                if (error) {
                    showError(error.message || 'Failed to resend code. Please try again.');
                } else {
                    showSuccess('Verification code has been resent to your email!');
                }

                resendCodeLink.textContent = originalText;
                resendCodeLink.style.pointerEvents = 'auto';
            } catch (err) {
                console.error('Resend error:', err);
                showError('Failed to resend code. Please try again.');
                resendCodeLink.textContent = originalText;
                resendCodeLink.style.pointerEvents = 'auto';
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

    function maskEmail(email) {
        const [localPart, domain] = email.split('@');
        if (localPart.length <= 2) {
            return email; // Don't mask very short emails
        }
        const maskedLocal = localPart[0] + '*'.repeat(Math.min(localPart.length - 2, 4)) + localPart[localPart.length - 1];
        return `${maskedLocal}@${domain}`;
    }
});

