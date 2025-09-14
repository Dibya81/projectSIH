import { supabase } from './supabase.js'; // CORRECTED PATH

// --- DOM Elements ---
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const googleBtn = document.getElementById('google-btn');
const authMsg = document.getElementById('auth-msg');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// --- Event Listeners ---
loginBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    authMsg.textContent = '';

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        authMsg.textContent = error.message;
    } else {
        window.location.href = 'dashboard.html';
    }
    
    loginBtn.disabled = false;
    loginBtn.textContent = 'Login';
});

signupBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    signupBtn.disabled = true;
    signupBtn.textContent = 'Signing up...';
    authMsg.textContent = '';

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
        authMsg.textContent = error.message;
    } else {
        authMsg.textContent = 'Sign-up successful! Please check your email to verify.';
    }
    
    signupBtn.disabled = false;
    signupBtn.textContent = 'Sign Up';
});

googleBtn.addEventListener('click', async () => {
    authMsg.textContent = ''; // Clear previous messages
    const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
    if (error) {
        authMsg.textContent = error.message;
    }
    // Redirect happens automatically on success
});
