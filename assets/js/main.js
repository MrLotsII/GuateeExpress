(() => {
  'use strict';

  // gallery thumbnail switcher
  const main = document.getElementById('galleryMain');
  const thumbs = document.querySelectorAll('#galleryThumbs .gallery__thumb');
  thumbs.forEach((t) => {
    t.addEventListener('click', () => {
      thumbs.forEach((x) => x.classList.remove('is-active'));
      t.classList.add('is-active');
      main.src = t.dataset.src;
    });
  });

  // qty → totals
  const prices = { '1': 190, '2': 300, '3': 400 };
  const subEl = document.getElementById('subtotal');
  const totEl = document.getElementById('total');
  const qtyInputs = document.querySelectorAll('input[name="qty"]');
  const updateTotals = () => {
    const selected = document.querySelector('input[name="qty"]:checked').value;
    const p = prices[selected];
    subEl.textContent = `Q ${p}`;
    totEl.textContent = `Q ${p}`;
  };
  qtyInputs.forEach((i) => i.addEventListener('change', updateTotals));

  // form submit — prototype: shows confirmation overlay.
  // In production (.liquid) this posts to Shopify /cart/add and redirects to /checkout.
  const form = document.getElementById('orderForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const qtyMap = { '1': '1 frasco', '2': '2 frascos', '3': '3 frascos' };
    const summary = `
      <h3>✅ ¡Pedido recibido!</h3>
      <p>Gracias <strong>${data.get('name')}</strong>. Estamos preparando tu pedido:</p>
      <ul>
        <li>Producto: <strong>Candida Cleanse — ${qtyMap[data.get('qty')]}</strong></li>
        <li>Total: <strong>${totEl.textContent}</strong> (envío gratis)</li>
        <li>Entrega a: ${data.get('address')}, ${data.get('city')}, ${data.get('department')}</li>
        <li>Tiempo estimado: 1–3 días hábiles</li>
      </ul>
      <p class="confirm__note">Te contactaremos al ${data.get('phone')} para coordinar la entrega.<br><small>(Vista previa — el flujo real se procesa en el checkout de Shopify.)</small></p>
    `;
    document.getElementById('confirmContent').innerHTML = summary;
    document.getElementById('confirmOverlay').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });

  const closeBtn = document.getElementById('confirmClose');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      document.getElementById('confirmOverlay').classList.remove('is-open');
      document.body.style.overflow = '';
    });
  }

  // current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
})();
