// ========================================
// STATE MANAGEMENT
// ========================================

let sessionToken = null;
let selectedHouse = null;

// ========================================
// DOM UTILITIES
// ========================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// ========================================
// TOAST NOTIFICATION SYSTEM
// ========================================

class Toast {
  constructor(title, message = '', type = 'info', duration = 4000) {
    this.title = title;
    this.message = message;
    this.type = type;
    this.duration = duration;
  }

  show() {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';

    const icons = {
      success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
      error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
      info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`
    };

    toast.innerHTML = `
      <div class="toast-icon">${icons[this.type] || icons.info}</div>
      <div class="toast-content">
        <div class="toast-title">${this.title}</div>
        ${this.message ? `<div class="toast-message">${this.message}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Close notification">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    `;

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => this.remove(toast));

    container.appendChild(toast);

    if (this.duration > 0) {
      setTimeout(() => this.remove(toast), this.duration);
    }
  }

  remove(toast) {
    if (!toast || !toast.parentElement) return;
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 200);
  }
}

function showToast(title, message = '', type = 'info', duration = 4000) {
  new Toast(title, message, type, duration).show();
}

// ========================================
// VIEW MANAGEMENT
// ========================================

function switchView(viewName) {
  // Update views
  $$('.view').forEach(view => view.classList.remove('active'));
  $(`#${viewName}View`)?.classList.add('active');

  // Update navigation
  $$('.nav-link').forEach(link => link.classList.remove('active'));
  $(`.nav-link[data-view="${viewName}"]`)?.classList.add('active');

  // Update logout buttons visibility
  const isAuthenticated = viewName === 'dashboard';
  const logoutBtns = ['#sidebarLogout', '#headerLogout'];
  
  logoutBtns.forEach(selector => {
    const btn = $(selector);
    if (btn) {
      if (isAuthenticated) {
        btn.classList.remove('hidden');
      } else {
        btn.classList.add('hidden');
      }
    }
  });
}

function showLoginView() {
  switchView('login');
  $('#tokenInput').value = '';
  selectedHouse = null;
  $$('.house-card').forEach(card => card.classList.remove('selected'));
  $('#applyBtn').disabled = true;
}

function showDashboardView() {
  switchView('dashboard');
}

// ========================================
// DISCORD API
// ========================================

async function discordRequest(endpoint, options = {}) {
  if (!sessionToken) {
    throw new Error('Authentication required. Please sign in first.');
  }

  try {
    const response = await fetch('/api/discord', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        endpoint,
        token: sessionToken,
        method: options.method || 'GET',
        body: options.body
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `API Error: ${response.status}`);
    }

    return data;
  } catch (error) {
    throw error;
  }
}

// ========================================
// UI HELPERS
// ========================================

function setButtonLoading(button, loading = true) {
  if (loading) {
    button.disabled = true;
    button.dataset.originalText = button.innerHTML;
    button.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite;">
        <line x1="12" y1="2" x2="12" y2="6"></line>
        <line x1="12" y1="18" x2="12" y2="22"></line>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
        <line x1="2" y1="12" x2="6" y2="12"></line>
        <line x1="18" y1="12" x2="22" y2="12"></line>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
      </svg>
      <span>Loading...</span>
    `;
  } else {
    button.disabled = false;
    button.innerHTML = button.dataset.originalText || 'Continue';
  }
}

// ========================================
// EVENT HANDLERS
// ========================================

// Mobile Menu Toggle
const mobileMenuBtn = $('#mobileMenuBtn');
const sidebar = $('#sidebar');
const sidebarOverlay = $('#sidebarOverlay');

function toggleMobileMenu() {
  sidebar?.classList.toggle('open');
}

mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
sidebarOverlay?.addEventListener('click', toggleMobileMenu);

// Token Visibility Toggle
$('#toggleVisibility')?.addEventListener('click', function() {
  const input = $('#tokenInput');
  const iconEye = this.querySelector('.icon-eye');
  const iconEyeOff = this.querySelector('.icon-eye-off');
  
  if (input.type === 'password') {
    input.type = 'text';
    iconEye.classList.add('hidden');
    iconEyeOff.classList.remove('hidden');
  } else {
    input.type = 'password';
    iconEye.classList.remove('hidden');
    iconEyeOff.classList.add('hidden');
  }
});

// Navigation Links
$$('.nav-link').forEach(link => {
  link.addEventListener('click', function() {
    const view = this.dataset.view;
    
    // Close mobile menu
    if (window.innerWidth <= 768) {
      sidebar?.classList.remove('open');
    }
    
    if (view === 'login') {
      showLoginView();
    } else if (view === 'dashboard' && sessionToken) {
      showDashboardView();
    } else if (view === 'dashboard' && !sessionToken) {
      showToast('Authentication Required', 'Please sign in to access the dashboard', 'warning');
    }
  });
});

// Authentication Form
$('#authForm')?.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const tokenInput = $('#tokenInput');
  const token = tokenInput.value.trim();
  const submitBtn = $('#signInBtn');
  
  if (!token) {
    showToast('Validation Error', 'Please enter your Discord token', 'error');
    tokenInput.focus();
    return;
  }
  
  if (/\s/.test(token)) {
    showToast('Validation Error', 'Token cannot contain spaces', 'error');
    tokenInput.focus();
    return;
  }
  
  setButtonLoading(submitBtn, true);
  
  try {
    sessionToken = token;
    const user = await discordRequest('/users/@me');
    
    // Update profile
    $('#userName').textContent = user.global_name || user.username;
    $('#userHandle').textContent = `@${user.username}`;
    
    // Set avatar
    const avatarUrl = user.avatar 
      ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
      : `https://cdn.discordapp.com/embed/avatars/${user.discriminator % 5}.png`;
    
    $('#userAvatar').src = avatarUrl;
    
    // Show dashboard
    showDashboardView();
    showToast('Welcome!', `Signed in as ${user.username}`, 'success');
    
    // Close mobile menu if open
    if (window.innerWidth <= 768) {
      sidebar?.classList.remove('open');
    }
    
  } catch (error) {
    sessionToken = null;
    showToast('Authentication Failed', error.message, 'error');
  } finally {
    setButtonLoading(submitBtn, false);
  }
});

// House Selection
$$('.house-card').forEach(card => {
  card.addEventListener('click', function() {
    if (!sessionToken) {
      showToast('Authentication Required', 'Please sign in first', 'warning');
      return;
    }
    
    selectedHouse = {
      id: parseInt(this.dataset.house),
      name: this.dataset.name
    };
    
    // Update selection UI
    $$('.house-card').forEach(c => c.classList.remove('selected'));
    this.classList.add('selected');
    
    // Enable apply button
    $('#applyBtn').disabled = false;
    
    showToast('House Selected', `You selected ${selectedHouse.name}`, 'info', 2000);
  });
});

// Apply House
$('#applyBtn')?.addEventListener('click', async function() {
  if (!selectedHouse) {
    showToast('Selection Required', 'Please select a house first', 'warning');
    return;
  }
  
  setButtonLoading(this, true);
  
  try {
    await discordRequest('/hypesquad/online', {
      method: 'POST',
      body: { house_id: selectedHouse.id }
    });
    
    showToast('Success!', `You've joined House ${selectedHouse.name}`, 'success');
  } catch (error) {
    showToast('Request Failed', error.message, 'error');
  } finally {
    setButtonLoading(this, false);
  }
});

// Remove House
$('#removeBtn')?.addEventListener('click', async function() {
  if (!confirm('Are you sure you want to remove your current HypeSquad house?')) {
    return;
  }
  
  setButtonLoading(this, true);
  
  try {
    await discordRequest('/hypesquad/online', { method: 'DELETE' });
    
    // Reset selection
    selectedHouse = null;
    $$('.house-card').forEach(card => card.classList.remove('selected'));
    $('#applyBtn').disabled = true;
    
    showToast('House Removed', 'Successfully removed your HypeSquad house', 'success');
  } catch (error) {
    showToast('Request Failed', error.message, 'error');
  } finally {
    setButtonLoading(this, false);
  }
});

// Logout Handlers
function logout() {
  if (!confirm('Are you sure you want to sign out?')) {
    return;
  }
  
  sessionToken = null;
  selectedHouse = null;
  showLoginView();
  showToast('Signed Out', 'You have been signed out successfully', 'info');
}

$('#sidebarLogout')?.addEventListener('click', logout);
$('#headerLogout')?.addEventListener('click', logout);

// Enter Key Support
$('#tokenInput')?.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    $('#authForm').dispatchEvent(new Event('submit'));
  }
});

// Clear Session on Page Unload
window.addEventListener('beforeunload', () => {
  sessionToken = null;
  selectedHouse = null;
});

// Add spin animation
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  showLoginView();
  showToast('Welcome to HypeDeck', 'Sign in with your Discord token to get started', 'info', 5000);
});
