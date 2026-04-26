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
  const prices = { '1': 299, '2': 499, '3': 699 };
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

  // form submit → WhatsApp prefilled message (prototype: no real backend)
  const form = document.getElementById('orderForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const qty = data.get('qty');
    const total = totEl.textContent;
    const msg = [
      '🛒 *Nuevo pedido — Candida Cleanse®*',
      '',
      `*Producto:* Candida Cleanse® x${qty}`,
      `*Total:* ${total} (envío gratis)`,
      '',
      `*Nombre:* ${data.get('name')}`,
      `*Teléfono:* ${data.get('phone')}`,
      `*Departamento:* ${data.get('department')}`,
      `*Municipio/Zona:* ${data.get('city')}`,
      `*Dirección:* ${data.get('address')}`,
      `*Notas:* ${data.get('notes') || '—'}`,
    ].join('\n');
    const url = `https://wa.me/50200000000?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  });

  // current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();
})();
