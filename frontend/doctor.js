// THE FIX: Import from the correct 'supabase.js' file in the same folder.
import { supabase } from './supabase.js';

// --- SECURITY GUARD ---
// This runs first to protect the page.
supabase.auth.onAuthStateChange(async (event, session) => {
    if (!session) {
        window.location.href = 'doctor-login.html';
        return;
    }
    const { data: profile, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

    if (error || !profile || profile.role !== 'doctor') {
        await supabase.auth.signOut();
        window.location.href = 'doctor-login.html';
    } else {
        // If the user is a doctor, load the dashboard data.
        loadPatientConversations();
    }
});


// --- DOM ELEMENTS ---
const logoutBtn = document.getElementById('logout-btn');
const patientListContent = document.getElementById('patient-list-content');
const doctorChatBox = document.getElementById('doctor-chat-box');
const currentPatientIdHeader = document.getElementById('current-patient-id');
const generateSummaryBtn = document.getElementById('generate-summary-btn');
const reportView = document.getElementById('report-view');
const reportContent = document.getElementById('report-content');
const reportGeneratedAt = document.getElementById('report-generated-at');

let allChats = [];
let selectedUserId = null;


// --- EVENT LISTENERS ---
logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut();
    // The security guard will automatically redirect
});

generateSummaryBtn.addEventListener('click', async () => {
    if (!selectedUserId) return;

    // UI feedback
    generateSummaryBtn.disabled = true;
    generateSummaryBtn.textContent = 'Generating...';
    reportView.style.display = 'none';

    try {
        // Call the secure backend function
        const { data, error } = await supabase.functions.invoke('generate-summary', {
            body: { userId: selectedUserId },
        });

        if (error) throw new Error(error.message);
        
        // Display the new report
        displayReport(data.report);

    } catch (err) {
        console.error('Error generating summary:', err);
        reportContent.textContent = 'Failed to generate summary.';
        reportView.style.display = 'flex';
    } finally {
        generateSummaryBtn.disabled = false;
        generateSummaryBtn.textContent = 'Generate AI Summary';
    }
});


// --- CORE FUNCTIONS ---

async function loadPatientConversations() {
    const { data, error } = await supabase.from('chats').select('*');
    if (error) {
        console.error('Error fetching chats:', error);
        return;
    }
    allChats = data;
    const conversations = allChats.reduce((acc, chat) => {
        if (!acc[chat.user_id]) acc[chat.user_id] = [];
        acc[chat.user_id].push(chat);
        return acc;
    }, {});
    displayPatientList(Object.keys(conversations));
}

function displayPatientList(patientIds) {
    patientListContent.innerHTML = '';
    patientIds.forEach(userId => {
        const item = document.createElement('div');
        item.className = 'patient-item';
        item.textContent = `User: ${userId.substring(0, 8)}...`;
        item.dataset.userId = userId;
        item.addEventListener('click', () => {
            document.querySelectorAll('.patient-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            selectedUserId = userId;
            displayChatForUser(userId);
            fetchAndDisplayLatestReport(userId);
        });
        patientListContent.appendChild(item);
    });
}

async function displayChatForUser(userId) {
    doctorChatBox.innerHTML = '';
    currentPatientIdHeader.textContent = `Conversation with: ${userId.substring(0, 8)}...`;
    
    const { data, error } = await supabase
        .from('messages')
        .select('content, sender, created_at')
        .in('chat_id', allChats.filter(c => c.user_id === userId).map(c => c.id))
        .order('created_at', { ascending: true });

    if (error) {
        console.error("Error fetching messages:", error);
        return;
    }

    data.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', msg.sender === 'user' ? 'user-message' : 'bot-message');
        msgDiv.textContent = msg.content;
        doctorChatBox.appendChild(msgDiv);
    });
    doctorChatBox.scrollTop = doctorChatBox.scrollHeight;
    generateSummaryBtn.style.display = 'block'; // Show the summary button
}

async function fetchAndDisplayLatestReport(userId) {
    const { data, error } = await supabase
        .from('reports')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1);

    if (error) {
        console.error("Error fetching report:", error);
        reportView.style.display = 'none';
        return;
    }

    if (data && data.length > 0) {
        displayReport(data[0]);
    } else {
        reportView.style.display = 'none';
    }
}

function displayReport(report) {
    reportContent.textContent = `Risk Level: ${report.risk_level}\n\nSummary:\n${report.summary}`;
    reportGeneratedAt.textContent = `Generated on: ${new Date(report.created_at).toLocaleString()}`;
    reportView.style.display = 'flex';
}

