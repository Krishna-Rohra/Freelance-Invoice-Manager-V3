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

async function loadServices() {
  try {
    const services = await api('/services');
    const list = $('#services-list');
    list.innerHTML = '';
    services.forEach(s => {
      const li = document.createElement('li');
      li.innerHTML = `<div><b>${s.description}</b> — ${s.hours}h @ ₹${s.rate} on ${s.date}</div>
                      <div>Client: ${s.client.name}</div>`;
      list.appendChild(li);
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
    await api('/clients', { method: 'POST', body: JSON.stringify({ name, email }) });
    $('#client-name').value = '';
    $('#client-email').value = '';
    await loadClients();
  } catch (err) {
    alert('Failed to add client');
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
    await api('/services', { method: 'POST', body: JSON.stringify(dto) });
    $('#service-desc').value = '';
    $('#service-hours').value = '';
    $('#service-rate').value = '';
    $('#service-date').value = '';
    await loadServices();
  } catch (err) {
    alert('Failed to add service');
    console.error(err);
  }
});

// Load clients and services when page starts
window.addEventListener('load', () => {
  loadClients();
  loadServices();
});
