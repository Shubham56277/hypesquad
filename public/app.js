const API_BASE = 'https://discord.com/api/v9';

let sessionToken = null;
let selectedHouse = null;

// DOM Utilities
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== TOAST SYSTEM =====
class Toast {
  constructor(title, message, type = 'info', duration = 4000) {
    this.title = title;
    this.message = message;
    this.type = type;
    this.duration = duration;
    this.element = null;
  }

  show() {
    const container = $('#toastContainer');
    this.element = document.createElement('div');
    this.element.className = `toast toast-${this.type}`;

    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    this.element.innerHTML = `
      <div class="toast-icon">${icons[this.type] || '•'}</div>
      <div class="toast-content">
        <div class="toast-title">${this.title}</div>
        ${this.message ? `<p class="toast-message">${this.message}</p>` : ''}
      </div>
      <button class="toast-close" aria-label="Close notification">×</button>
    `;

    const closeBtn = this.element.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => this.remove());

    container.appendChild(this.element);

    if (this.duration > 0) {
      setTimeout(() => this.remove(), this.duration);
    }
  }

  remove() {
    if (!this.element) return;
    this.element.classList.add('removing');
    setTimeout(() => this.element?.remove?.(), 300);
  }
}

function showToast(title, message = '', type = 'info', duration = 4000) {
  new Toast(title, message, type, duration).show();
}

// ===== VIEW MANAGEMENT =====
function switchView(viewName) {
  $$('.view').forEach(view => view.classList.remove('active'));
  $(`#${viewName}View`).classList.add('active');

  $$('.nav-item').forEach(item => item.classList.remove('active'));
  $(`.nav-item[data-view="${viewName}"]`)?.classList.add('active');
}

function showLoginView() {
  switchView('login');
  $('#logout-btn').classList.add('hidden');
  $('#logout-top').classList.add('hidden');
  $('#token').value = '';
  selectedHouse = null;
  $$('.house-card').forEach(card => card.classList.remove('selected'));
}

function showDashboardView() {
  switchView('dashboard');
  $('#logout-btn').classList.remove('hidden');
  $('#logout-top').classList.remove('hidden');
}

// ===== DISCORD API =====
async function discordRequest(endpoint, options = {}) {
  if (!sessionToken) {
    throw new Error('Authentication required');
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

// ===== UTILITY FUNCTIONS =====
function setButtonLoading(button, loading = true) {
  if (loading) {
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.innerHTML = '<span style="opacity: 0.6;">Loading…</span>';
  } else {
    button.disabled = false;
    button.textContent = button.dataset.originalText || 'Continue';
  }
}

// ===== EVENT LISTENERS =====

// Token Visibility Toggle
$('#toggleToken')?.addEventListener('click', () => {
  const input = $('#token');
  const isPassword = input.type === 'password';
  input.type = isPassword ? 'text' : 'password';
});

// Navigation
$$('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const view = item.dataset.view;
    if (view === 'login') {
      showLoginView();
    } else if (view === 'dashboard' && sessionToken) {
      showDashboardView();
    }
  });
});

// Sidebar Toggle (Mobile)
$('.sidebar-toggle')?.addEventListener('click', () => {
  $('.sidebar').classList.toggle('open');
});

// Close sidebar on nav click (Mobile)
$$('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      $('.sidebar').classList.remove('open');
    }
  });
});

// Login Form
$('#loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();

  const token = String($('#token').value || '').trim();
  const loginBtn = $('#login');

  if (!token) {
    showToast('Error', 'Please enter your Discord token', 'error');
    return;
  }

  if (/\s/.test(token)) {
    showToast('Error', 'Token cannot contain spaces', 'error');
    return;
  }

  setButtonLoading(loginBtn);
  showToast('Authenticating', 'Please wait…', 'info', 10000);

  try {
    sessionToken = token;
    const user = await discordRequest('/users/@me');

    $('#displayName').textContent = user.global_name || user.username;
    $('#handle').textContent = `@${user.username}`;

    if (user.avatar) {
      $('#avatar').src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`;
    } else {
      $('#avatar').src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="50" fill="%235865f2"/%3E%3C/svg%3E';
    }

    showDashboardView();
    showToast('Success', `Welcome, ${user.username}!`, 'success');
  } catch (error) {
    sessionToken = null;
    showToast('Error', error.message, 'error');
  } finally {
    setButtonLoading(loginBtn, false);
  }
});

// House Selection
$$('.house-card').forEach(card => {
  card.addEventListener('click', () => {
    if (!sessionToken) {
      showToast('Error', 'Please authenticate first', 'error');
      return;
    }

    selectedHouse = {
      id: Number(card.dataset.house),
      name: card.dataset.name
    };

    $$('.house-card').forEach(item => {
      item.classList.toggle('selected', item === card);
    });

    $('#apply').disabled = false;
    showToast('Selected', `${selectedHouse.name}`, 'info');
  });
});

// Apply House
$('#apply')?.addEventListener('click', async () => {
  if (!selectedHouse) {
    showToast('Error', 'Please select a house first', 'error');
    return;
  }

  const applyBtn = $('#apply');
  setButtonLoading(applyBtn);
  showToast('Applying', `Switching to ${selectedHouse.name}…`, 'info', 10000);

  try {
    await discordRequest('/hypesquad/online', {
      method: 'POST',
      body: { house_id: selectedHouse.id }
    });
    showToast('Success', `${selectedHouse.name} has been applied`, 'success');
  } catch (error) {
    showToast('Error', error.message, 'error');
  } finally {
    setButtonLoading(applyBtn, false);
  }
});

// Remove House
$('#remove')?.addEventListener('click', async () => {
  if (!confirm('Remove your HypeSquad house?')) return;

  const removeBtn = $('#remove');
  setButtonLoading(removeBtn);
  showToast('Removing', 'Please wait…', 'info', 10000);

  try {
    await discordRequest('/hypesquad/online', { method: 'DELETE' });
    showToast('Success', 'House removed', 'success');
    selectedHouse = null;
    $$('.house-card').forEach(card => card.classList.remove('selected'));
    $('#apply').disabled = true;
  } catch (error) {
    showToast('Error', error.message, 'error');
  } finally {
    setButtonLoading(removeBtn, false);
  }
});

// Logout
function logout() {
  if (confirm('Sign out?')) {
    sessionToken = null;
    showLoginView();
    showToast('Logged out', '', 'success');
  }
}

$('#logout-btn')?.addEventListener('click', logout);
$('#logout-top')?.addEventListener('click', logout);

// Enter Key on Token Input
$('#token')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    $('#loginForm')?.dispatchEvent(new Event('submit'));
  }
});

// Clear Session on Unload
window.addEventListener('beforeunload', () => {
  sessionToken = null;
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  showLoginView();
  showToast('Ready', 'Enter your Discord token to continue', 'info', 3000);
});
