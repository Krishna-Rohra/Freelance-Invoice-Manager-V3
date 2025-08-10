const apiBase = window.location.origin + '/api';
const $ = (s) => document.querySelector(s);

async function api(path, opts = {}) {
  const res = await fetch(apiBase + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

async function loadClients() {
  try {
    const clients = await api('/clients');
    const list = $('#clients-list');
    list.innerHTML = '';
    const sel = $('#service-client');
    sel.innerHTML = '';
    clients.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `<span>${c.name} — ${c.email}</span><small>ID: ${c.id}</small>`;
      list.appendChild(li);

      const opt = document.createElement('option');
      opt.value = c.id;
      opt.text = c.name;
      sel.appendChild(opt);
    });
  } catch (e) {
    console.error(e);
  }
}



$('#client-form').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const name = $('#client-name').value.trim();
  const email = $('#client-email').value.trim();
  try {
    const response = await fetch(apiBase + '/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      alert('Error: ' + errorText);
      return;
    }
    
    $('#client-name').value = '';
    $('#client-email').value = '';
    await loadClients();
  } catch (err) {
    alert('Failed to add client: ' + err.message);
    console.error(err);
  }
});

$('#service-form').addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const dto = {
    client: { id: Number($('#service-client').value) },
    description: $('#service-desc').value.trim(),
    hours: Number($('#service-hours').value),
    rate: Number($('#service-rate').value),
    date: $('#service-date').value
  };
  try {
    const response = await fetch(apiBase + '/services', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      alert('Error: ' + errorText);
      return;
    }
    
    $('#service-desc').value = '';
    $('#service-hours').value = '';
    $('#service-rate').value = '';
    $('#service-date').value = '';
    setDefaultDate();
  } catch (err) {
    alert('Failed to add service: ' + err.message);
    console.error(err);
  }
});

// PDF download functionality
$('#download-pdf').addEventListener('click', async () => {
  try {
    const response = await fetch(apiBase + '/services/pdf');
    if (!response.ok) throw new Error('Failed to generate PDF');
    
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'invoice.pdf';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (err) {
    alert('Failed to download PDF');
    console.error(err);
  }
});

// Set default date to today
function setDefaultDate() {
  const today = new Date().toISOString().split('T')[0];
  $('#service-date').value = today;
}

// Load clients when page starts
window.addEventListener('load', () => {
  setDefaultDate();
  loadClients();
});
