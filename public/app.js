const API_BASE = 'https://discord.com/api/v9';

let sessionToken = null;
let selectedHouse = null;

// DOM elements
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// Set status message
function setStatus(message = '', type = '') {
  const status = $('#status');
  status.textContent = message;
  status.className = `status-message ${type}`;
  
  if (message) {
    status.classList.add('show');
    setTimeout(() => {
      status.classList.remove('show');
    }, 4000);
  }
}

// Set UI state
function setBusy(busy) {
  $$('button').forEach(btn => {
    btn.disabled = busy || (btn.id === 'apply' && !selectedHouse);
  });
}

// Show login view
function showLogin() {
  $('#loginView').classList.add('active');
  $('#dashboardView').classList.remove('active');
  $('#logout').classList.add('hidden');
  $('#token').value = '';
  selectedHouse = null;
  $$('.house-card').forEach(card => card.classList.remove('selected'));
}

// Show dashboard view
function showDashboard() {
  $('#loginView').classList.remove('active');
  $('#dashboardView').classList.add('active');
  $('#logout').classList.remove('hidden');
}

// Discord API call through proxy
async function discordRequest(endpoint, options = {}) {
  if (!sessionToken) throw new Error('Sign in for this session first.');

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
      throw new Error(data.error || `API error: ${response.status}`);
    }

    return data;
  } catch (error) {
    throw new Error(error.message || 'Network error');
  }
}

// Token toggle
$('#toggleToken').addEventListener('click', () => {
  const input = $('#token');
  input.type = input.type === 'password' ? 'text' : 'password';
  $('#toggleToken').textContent = input.type === 'password' ? 'Show' : 'Hide';
});

// Login
$('#login').addEventListener('click', async () => {
  const input = $('#token');
  const token = String(input.value || '').trim();

  if (!token || /\s/.test(token)) {
    setStatus('Enter a valid Discord token.', 'error');
    return;
  }

  setBusy(true);
  setStatus('Authenticating…', 'info');

  try {
    sessionToken = token;
    const user = await discordRequest('/users/@me');

    input.value = '';
    $('#displayName').textContent = user.global_name || user.username;
    $('#handle').textContent = `@${user.username}`;
    $('#avatar').src = user.avatar
      ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
      : 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"%3E%3Ccircle cx="40" cy="40" r="40" fill="%235865f2"/%3E%3C/svg%3E';

    showDashboard();
    setStatus('Session ready. Choose a house.', 'success');
  } catch (error) {
    sessionToken = null;
    setStatus(error.message, 'error');
  } finally {
    setBusy(false);
  }
});

// House selection
$$('.house-card').forEach(card => {
  card.addEventListener('click', () => {
    if (!card.disabled) {
      selectedHouse = {
        id: Number(card.dataset.house),
        name: card.dataset.name
      };
      $$('.house-card').forEach(item => {
        item.classList.toggle('selected', item === card);
      });
      $('#apply').disabled = false;
      setStatus(`${selectedHouse.name} selected.`, 'info');
    }
  });
});

// Apply house
$('#apply').addEventListener('click', async () => {
  if (!selectedHouse) return;

  setBusy(true);
  setStatus(`Switching to ${selectedHouse.name}…`, 'info');

  try {
    await discordRequest('/hypesquad/online', {
      method: 'POST',
      body: { house_id: selectedHouse.id }
    });
    setStatus(`${selectedHouse.name} is now active.`, 'success');
  } catch (error) {
    setStatus(error.message, 'error');
  } finally {
    setBusy(false);
  }
});

// Remove house
$('#remove').addEventListener('click', async () => {
  if (!confirm('Remove your HypeSquad house?')) return;

  setBusy(true);
  setStatus('Removing HypeSquad house…', 'info');

  try {
    await discordRequest('/hypesquad/online', { method: 'DELETE' });
    setStatus('HypeSquad house removed.', 'success');
    selectedHouse = null;
    $$('.house-card').forEach(card => card.classList.remove('selected'));
    $('#apply').disabled = true;
  } catch (error) {
    setStatus(error.message, 'error');
  } finally {
    setBusy(false);
  }
});

// Logout
$('#logout').addEventListener('click', () => {
  if (confirm('Sign out and clear session?')) {
    sessionToken = null;
    showLogin();
    setStatus('Session data cleared.', 'success');
  }
});

// Enter key on token input
$('#token').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    $('#login').click();
  }
});

// Clear session on page unload
window.addEventListener('beforeunload', () => {
  sessionToken = null;
});

// Initialize
showLogin();
