(() => {
  'use strict';

  // gallery thumbnail switcher
  const main = document.getElementById('ccGalleryMain');
  const thumbs = document.querySelectorAll('#ccGalleryThumbs .cc-gallery__thumb');
  if (main && thumbs.length) {
    thumbs.forEach((t) => {
      t.addEventListener('click', () => {
        thumbs.forEach((x) => x.classList.remove('is-active'));
        t.classList.add('is-active');
        main.src = t.dataset.src;
      });
    });
  }

  // qty radio → updates display + hidden quantity input that posts to /cart/add
  const prices = { '1': 190, '2': 300, '3': 400 };
  const subEl = document.getElementById('ccSubtotal');
  const totEl = document.getElementById('ccTotal');
  const qtyInput = document.getElementById('ccQtyInput');
  const qtyRadios = document.querySelectorAll('input[name="cc_qty"]');

  const updateTotals = () => {
    const checked = document.querySelector('input[name="cc_qty"]:checked');
    if (!checked) return;
    const q = checked.value;
    if (qtyInput) qtyInput.value = q;
    if (subEl) subEl.textContent = `Q ${prices[q]}`;
    if (totEl) totEl.textContent = `Q ${prices[q]}`;
  };
  qtyRadios.forEach((i) => i.addEventListener('change', updateTotals));
  updateTotals();
})();
