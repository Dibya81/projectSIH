import { supabase } from './supabase.js';

const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const googleBtn = document.getElementById('google-btn');
const authMsg = document.getElementById('auth-msg');

loginBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) authMsg.textContent = error.message;
    else window.location.href = 'dashboard.html';
});

signupBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) authMsg.textContent = error.message;
    else authMsg.textContent = 'Sign-up successful! Please verify your email.';
});

googleBtn.addEventListener('click', async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
    if (error) authMsg.textContent = error.message;
});
