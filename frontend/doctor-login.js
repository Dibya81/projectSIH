import { supabase } from './supabase.js';

// Get elements from the doctor-login.html page
const loginBtn = document.getElementById('doc-login-btn');
const emailInput = document.getElementById('doc-email');
const passwordInput = document.getElementById('doc-password');
const docMsg = document.getElementById('doc-msg');

loginBtn.addEventListener('click', async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    // 1. Add UI feedback to prevent multiple clicks
    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';
    docMsg.textContent = ''; // Clear previous errors

    // 2. Attempt to sign in with Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        // If there's an error, display it
        docMsg.textContent = error.message;
    } else {
        // 3. If login is successful, redirect to the dashboard
        window.location.href = 'doctor-dashboard.html';
    }

    // 4. Reset the button state
    loginBtn.disabled = false;
    loginBtn.textContent = 'Login';
});
