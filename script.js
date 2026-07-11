document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile menu toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the mobile menu after a link is tapped
    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Smooth scrolling for in-page links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerOffset = document.querySelector('.site-header')?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset - 10;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Back-to-top button ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const toggleVisibility = () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Header shadow on scroll (subtle polish) ---------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 14px rgba(43,33,24,0.08)' : 'none';
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  /* ---------- Contact form (submits to Formspree) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      if (!name) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;

      formStatus.classList.remove('success', 'error');
      formStatus.textContent = 'Sending...';
      submitBtn.disabled = true;

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          formStatus.classList.add('success');
          formStatus.textContent = `Thanks, ${name}! We'll get back to you shortly to confirm your reservation.`;
          contactForm.reset();
        } else {
          throw new Error('Formspree responded with an error');
        }
      } catch (err) {
        formStatus.classList.add('error');
        formStatus.textContent = "Something went wrong sending your message — please try again, or call us directly.";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }

  /* ---------- Order Online: cart logic ---------- */
  const orderCards = document.querySelectorAll('.order-card');
  const summaryItems = document.getElementById('summaryItems');
  const summaryEmpty = document.getElementById('summaryEmpty');
  const summaryTotal = document.getElementById('summaryTotal');
  const orderForm = document.getElementById('orderForm');
  const orderStatus = document.getElementById('orderStatus');

  // cart is keyed by item id: { name, price, qty }
  const cart = {};

  const formatPrice = (n) => `$${n.toFixed(2)}`;

  function renderSummary() {
    const ids = Object.keys(cart);
    summaryItems.innerHTML = '';

    if (ids.length === 0) {
      summaryItems.appendChild(summaryEmpty);
      summaryTotal.textContent = formatPrice(0);
      return;
    }

    let total = 0;

    ids.forEach((id) => {
      const item = cart[id];
      const lineTotal = item.price * item.qty;
      total += lineTotal;

      const li = document.createElement('li');
      li.className = 'summary-item';
      li.innerHTML = `
        <div>
          <div class="summary-item-name">${item.name}</div>
          <div class="summary-item-qty">Qty ${item.qty} × ${formatPrice(item.price)}</div>
        </div>
        <span class="summary-item-price">${formatPrice(lineTotal)}</span>
        <button type="button" class="summary-item-remove" aria-label="Remove ${item.name}" data-remove="${id}">✕</button>
      `;
      summaryItems.appendChild(li);
    });

    summaryTotal.textContent = formatPrice(total);
  }

  if (orderCards.length) {
    orderCards.forEach((card) => {
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);
      const qtyValue = card.querySelector('.qty-value');
      const minusBtn = card.querySelector('.qty-minus');
      const plusBtn = card.querySelector('.qty-plus');
      const addBtn = card.querySelector('.btn-add');

      let qty = 1;

      minusBtn.addEventListener('click', () => {
        qty = Math.max(1, qty - 1);
        qtyValue.textContent = qty;
      });

      plusBtn.addEventListener('click', () => {
        qty = Math.min(20, qty + 1);
        qtyValue.textContent = qty;
      });

      addBtn.addEventListener('click', () => {
        if (cart[id]) {
          cart[id].qty += qty;
        } else {
          cart[id] = { name, price, qty };
        }
        renderSummary();

        // brief visual confirmation
        addBtn.textContent = 'Added ✓';
        addBtn.disabled = true;
        setTimeout(() => {
          addBtn.textContent = 'Add to Order';
          addBtn.disabled = false;
        }, 700);

        // reset the card's stepper back to 1
        qty = 1;
        qtyValue.textContent = qty;
      });
    });
  }

  // remove item from cart (event delegation on the summary list)
  if (summaryItems) {
    summaryItems.addEventListener('click', (e) => {
      const removeId = e.target.getAttribute('data-remove');
      if (!removeId) return;
      delete cart[removeId];
      renderSummary();
    });
  }

  // submit order
  if (orderForm && orderStatus) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const itemCount = Object.keys(cart).length;
      const name = orderForm.orderName.value.trim();
      const phone = orderForm.orderPhone.value.trim();

      orderStatus.classList.remove('success');

      if (itemCount === 0) {
        orderStatus.textContent = 'Please add at least one item to your order.';
        return;
      }
      if (!name || !phone) {
        orderStatus.textContent = 'Please add your name and phone number.';
        return;
      }

      const fulfillment = orderForm.querySelector('input[name="fulfillment"]:checked').value;

      orderStatus.classList.add('success');
      orderStatus.textContent = `Thanks, ${name}! Your ${fulfillment} order has been received. We'll call ${phone} shortly to confirm.`;

      // reset cart and form
      Object.keys(cart).forEach((id) => delete cart[id]);
      renderSummary();
      orderForm.reset();
    });
  }

  renderSummary();

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
