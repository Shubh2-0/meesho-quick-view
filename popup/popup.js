const st = document.getElementById('st');
const dg = document.getElementById('dg');
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const t = tabs[0];
  if (!t || !/^https:\/\/supplier\.meesho\.com\//.test(t.url || '')) {
    st.className = 'st warn'; st.textContent = 'Open the Meesho Supplier Panel (supplier.meesho.com) to use this extension.'; return;
  }
  chrome.tabs.sendMessage(t.id, { cmd: 'count' }, (r) => {
    void chrome.runtime.lastError;
    if (!r) { st.className = 'st warn'; st.textContent = 'Reload this Meesho tab once so the extension can start.'; return; }
    if (r.buttons > 0) { st.className = 'st ok'; st.textContent = 'Working — ' + r.buttons + ' product button' + (r.buttons > 1 ? 's' : '') + ' on this page.'; }
    else { st.className = 'st warn'; st.textContent = 'No product buttons yet. Open a page with product images (Catalogs / Products), wait for images to load, or reload.'; }
    dg.textContent = 'Images seen: ' + r.images + (r.samples && r.samples.length ? '\n' + r.samples.join('\n') : '');
  });
});
