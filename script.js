// =========================================================
// CLOVER — Simple Vanilla JavaScript Interactions
// =========================================================

const CART_KEY = 'clover_cart_items_v1';

const COLOR_FILTERS = {
  red: 'hue-rotate(95deg) saturate(1.5) brightness(1.05)',
  orange: 'hue-rotate(128deg) saturate(1.5) brightness(1.1)',
  yellow: 'hue-rotate(158deg) saturate(1.5) brightness(1.25)',
  green: 'hue-rotate(215deg) saturate(1.25) brightness(1.05)',
  teal: 'hue-rotate(255deg) saturate(1.25)',
  cyan: 'hue-rotate(280deg) saturate(1.3) brightness(1.1)',
  blue: 'hue-rotate(318deg) saturate(1.3)',
  purple: 'none',
  magenta: 'hue-rotate(38deg) saturate(1.3) brightness(1.05)',
  pink: 'hue-rotate(65deg) saturate(1.4) brightness(1.15)',
  brown: 'hue-rotate(125deg) saturate(0.6) brightness(0.75)',
};

const TIKTOK_POSTS = [
  {
    title: 'Cute Clay Keychain Charms at Campus!',
    caption: 'Look how lightweight our handmade air-dry clay charms look — zero cracks and super easy to shape!',
    image: './assets/clover/tiktok-1.jpg',
    likes: '1.4K · 0:24',
  },
  {
    title: 'Sculpting a Mini Pink Tulip in 60s',
    caption: 'Using just two CLOVER individual clay packets (Coral Pink + Mint Green) for a quick beginner flower.',
    image: './assets/clover/tiktok-2.jpg',
    likes: '2.9K · 0:42',
  },
  {
    title: 'CLOVER Clay Kit Unboxing & Mini Dessert Craft',
    caption: 'Creating tiny ice cream cones and cake slices with the RM 8.00 Clay Clover Kit Set!',
    image: './assets/clover/tiktok-3.jpg',
    likes: '2.1K · 0:35',
  },
];

const INFO_DATA = {
  contact: {
    title: 'Contact Us',
    subtitle: 'Have a question about colours, bulk orders, or campus pickup?',
    rows: [
      ['Team Name', 'CLOVER · UiTM Cawangan Melaka, Alor Gajah Campus'],
      ['Program', 'Diploma in Digital Media Communication Technology (Sem 3)'],
      ['TikTok', '@clovers.clay'],
      ['Instagram', '@cloversclayofficial'],
      ['Threads', 'Account coming soon — be on the lookout for further info!'],
      ['Response Hours', 'Monday – Saturday, 9:00 AM – 8:00 PM'],
    ],
  },
  booth: {
    title: 'CLOVER Campus Booth',
    subtitle: 'Visit our pop-up booth to pick up your clay sets in person!',
    rows: [
      ['Location', 'Faculty of Communication & Media Studies Concourse, UiTM Alor Gajah'],
      ['Self-Pickup Fee', 'FREE (PM us to reserve your colours)'],
      ['Booth Hours', 'Weekdays 10:00 AM – 4:30 PM'],
      ['Available Stock', 'Individual Clay Packets & Clay Clover Kit Sets'],
    ],
  },
  shipping: {
    title: 'Shipping & Delivery',
    subtitle: 'Fast and affordable campus delivery or self-pickup options.',
    rows: [
      ['Campus Delivery (UiTM Alor Gajah)', 'RM 0.50 (50 sen) per order'],
      ['Campus Self-Pickup', 'FREE — collect directly at our booth'],
      ['Colour Allocation', 'Individual Clay by colour choice; Clay Kits packed with assorted colours while stocks last'],
      ['Care Note', 'Keep unused packets sealed tight so air-dry clay stays soft and ready to sculpt'],
    ],
  },
};

// ---------- Cart State ----------
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCart(items) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

let cartItems = loadCart();
let fulfillment = 'pickup';

function updateBagCount() {
  const total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.bag-count').forEach((el) => {
    el.textContent = `(${total})`;
  });
}

function addToCart(newItem) {
  const existing = cartItems.find((item) => item.id === newItem.id);
  if (existing) {
    existing.quantity += newItem.quantity;
  } else {
    cartItems.push(newItem);
  }
  saveCart(cartItems);
  updateBagCount();
  openCartDrawer();
}

// ---------- Mobile Menu ----------
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// ---------- Cart Drawer ----------
const cartBackdrop = document.getElementById('cart-backdrop');
const cartBody = document.getElementById('cart-body');
const cartFooter = document.getElementById('cart-footer');

function openCartDrawer() {
  if (!cartBackdrop) return;
  renderCart();
  cartBackdrop.classList.add('open');
}

function closeCartDrawer() {
  if (cartBackdrop) cartBackdrop.classList.remove('open');
}

document.querySelectorAll('.open-cart-btn').forEach((btn) => {
  btn.addEventListener('click', openCartDrawer);
});
document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
cartBackdrop?.addEventListener('click', (e) => {
  if (e.target === cartBackdrop) closeCartDrawer();
});

function renderCart(confirmedOrder = null) {
  if (!cartBody || !cartFooter) return;

  if (confirmedOrder) {
    cartFooter.style.display = 'none';
    cartBody.innerHTML = `
      <div class="form-box" style="text-align:center;">
        <h3 style="color:var(--purple); font-size:24px;">Order Confirmed!</h3>
        <p style="margin-top:8px; font-weight:600; font-size:14px;">
          Thank you, <strong>${confirmedOrder.name}</strong>! Your CLOVER order
          <strong style="color:var(--coral);">#${confirmedOrder.orderId}</strong> is confirmed.
        </p>
        <div class="info-card" style="margin-top:14px; text-align:left;">
          <small>Fulfillment</small>
          <strong>${confirmedOrder.method === 'pickup' ? 'Self-Pickup (UiTM Booth)' : 'Campus Delivery'}</strong>
        </div>
        <div class="info-card" style="text-align:left;">
          <small>Total Paid</small>
          <strong style="color:var(--coral);">RM ${confirmedOrder.total.toFixed(2)}</strong>
        </div>
        <button type="button" class="buy-now-btn" style="margin:14px auto 0;" id="done-order-btn">
          Continue Shopping
        </button>
      </div>
    `;
    document.getElementById('done-order-btn')?.addEventListener('click', closeCartDrawer);
    return;
  }

  if (cartItems.length === 0) {
    cartFooter.style.display = 'none';
    cartBody.innerHTML = `
      <div class="form-box" style="text-align:center; padding:28px 18px;">
        <img src="./assets/clover/clover-mascot.png" alt="CLOVER Mascot" style="width:90px; height:90px; margin:0 auto 10px; object-fit:contain;" />
        <h4 style="font-family:'Fredoka',sans-serif; font-size:20px; color:var(--purple); margin:0 0 6px;">Your bag is empty!</h4>
        <p style="font-size:14px; font-weight:600; color:#555;">Pick Individual Clay colours or grab a Clay Clover Kit Set to start crafting.</p>
      </div>
    `;
    return;
  }

  cartFooter.style.display = 'block';
  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = fulfillment === 'delivery' ? 0.5 : 0;
  const total = subtotal + deliveryFee;

  cartBody.innerHTML = `
    ${cartItems
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <small>${item.variant}</small>
          <span class="cart-item-price">RM ${(item.unitPrice * item.quantity).toFixed(2)}</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <button type="button" class="qty-btn cart-dec" data-id="${item.id}" aria-label="Decrease">−</button>
          <strong style="font-size:14px;">${item.quantity}</strong>
          <button type="button" class="qty-btn cart-inc" data-id="${item.id}" aria-label="Increase">+</button>
        </div>
      </div>
    `
      )
      .join('')}

    <form id="checkout-form" class="form-box">
      <strong style="color:var(--purple); font-family:'Fredoka',sans-serif;">Pickup or Delivery</strong>
      <div class="method-grid">
        <button type="button" class="method-btn ${fulfillment === 'pickup' ? 'active' : ''}" data-method="pickup">
          <div>Self-Pickup</div>
          <div style="color:var(--coral);">FREE (Booth)</div>
        </button>
        <button type="button" class="method-btn ${fulfillment === 'delivery' ? 'active' : ''}" data-method="delivery">
          <div>Delivery</div>
          <div style="color:var(--coral);">+RM 0.50 (50 sen)</div>
        </button>
      </div>
      <div class="form-field">
        <label for="cust-name">Your Name</label>
        <input id="cust-name" type="text" required placeholder="e.g. Aina Sofea" />
      </div>
      <div class="form-field">
        <label for="cust-phone">WhatsApp / Phone Number</label>
        <input id="cust-phone" type="tel" required placeholder="e.g. 012-345 6789" />
      </div>
      ${
        fulfillment === 'delivery'
          ? `<div class="form-field">
               <label for="cust-addr">Campus Block / Kolej</label>
               <input id="cust-addr" type="text" required placeholder="e.g. Kolej Tun Fatimah, UiTM Alor Gajah" />
             </div>`
          : ''
      }
    </form>
  `;

  cartFooter.innerHTML = `
    <div style="font-size:14px; font-weight:700; display:flex; justify-content:space-between; margin-bottom:4px;">
      <span>Subtotal</span><span>RM ${subtotal.toFixed(2)}</span>
    </div>
    <div style="font-size:14px; font-weight:700; display:flex; justify-content:space-between; margin-bottom:8px;">
      <span>${fulfillment === 'pickup' ? 'Self-Pickup' : 'Campus Delivery'}</span>
      <span>${deliveryFee === 0 ? 'FREE' : 'RM 0.50'}</span>
    </div>
    <div style="font-size:16px; font-weight:700; color:var(--purple-dark); display:flex; justify-content:space-between; padding-top:8px; border-top:1px solid #ddd;">
      <span>Total</span><span style="color:var(--coral);">RM ${total.toFixed(2)}</span>
    </div>
    <button type="submit" form="checkout-form" class="buy-now-btn" style="max-width:none; margin-top:12px;">
      Confirm Order · RM ${total.toFixed(2)}
    </button>
  `;

  cartBody.querySelectorAll('.cart-dec').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      cartItems = cartItems
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0);
      saveCart(cartItems);
      updateBagCount();
      renderCart();
    });
  });

  cartBody.querySelectorAll('.cart-inc').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      cartItems = cartItems.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i));
      saveCart(cartItems);
      updateBagCount();
      renderCart();
    });
  });

  cartBody.querySelectorAll('.method-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      fulfillment = btn.getAttribute('data-method') || 'pickup';
      renderCart();
    });
  });

  document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cust-name')?.value?.trim() || 'Friend';
    const orderId = `CLV-${Math.floor(1000 + Math.random() * 9000)}`;
    cartItems = [];
    saveCart(cartItems);
    updateBagCount();
    renderCart({ orderId, total, method: fulfillment, name });
  });
}

// ---------- Info / Social / TikTok Modal ----------
const infoBackdrop = document.getElementById('info-backdrop');
const infoTitle = document.getElementById('info-title');
const infoBody = document.getElementById('info-body');

function openInfoModal(title, htmlContent) {
  if (!infoBackdrop || !infoTitle || !infoBody) return;
  infoTitle.textContent = title;
  infoBody.innerHTML = htmlContent;
  infoBackdrop.classList.add('open');
}

function closeInfoModal() {
  if (infoBackdrop) infoBackdrop.classList.remove('open');
}

document.getElementById('close-info-btn')?.addEventListener('click', closeInfoModal);
infoBackdrop?.addEventListener('click', (e) => {
  if (e.target === infoBackdrop) closeInfoModal();
});

document.querySelectorAll('[data-info]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-info');
    const data = INFO_DATA[key];
    if (!data) return;
    if (mobileMenu) mobileMenu.classList.remove('open');
    const rowsHtml = data.rows
      .map(([k, v]) => `<div class="info-card"><small>${k}</small><strong>${v}</strong></div>`)
      .join('');
    openInfoModal(data.title, `<p style="font-weight:600; font-size:14px; margin-bottom:14px;">${data.subtitle}</p>${rowsHtml}`);
  });
});

document.querySelectorAll('[data-social]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const plat = btn.getAttribute('data-social');
    if (plat === 'threads') {
      openInfoModal(
        'CLOVER on Threads',
        `<div style="text-align:center;">
          <img src="./assets/clover/clover-mascot.png" alt="CLOVER Mascot" style="width:90px; height:90px; margin:0 auto 10px; object-fit:contain;" />
          <p style="font-family:'Fredoka',sans-serif; font-size:20px; color:var(--purple); margin-bottom:8px;">Coming Soon!</p>
          <p style="font-size:14px; font-weight:600;">A CLOVER Threads account will be made soon, so make sure to be on the lookout for further info!</p>
        </div>`
      );
      return;
    }

    if (plat === 'tiktok') {
      openInfoModal(
        'CLOVER on TikTok',
        `<div style="text-align:center;">
          <img src="./assets/clover/clover-mascot.png" alt="CLOVER Mascot" style="width:90px; height:90px; margin:0 auto 10px; object-fit:contain;" />
          <p style="font-family:'Fredoka',sans-serif; font-size:20px; color:var(--purple); margin-bottom:8px;">@clovers.clay</p>
          <p style="font-size:14px; font-weight:600; margin-bottom:14px;">Follow us on TikTok for air-dry clay tutorials, behind-the-scenes crafting by our UiTM Alor Gajah team, and booth restock updates!</p>
          <a href="https://www.tiktok.com/@clovers.clay" target="_blank" rel="noopener noreferrer" class="pill-yellow-btn" style="margin-top:0;">Visit @clovers.clay</a>
        </div>`
      );
      return;
    }

    openInfoModal(
      'CLOVER on Instagram',
      `<div style="text-align:center;">
        <img src="./assets/clover/clover-mascot.png" alt="CLOVER Mascot" style="width:90px; height:90px; margin:0 auto 10px; object-fit:contain;" />
        <p style="font-family:'Fredoka',sans-serif; font-size:20px; color:var(--purple); margin-bottom:8px;">@cloversclayofficial</p>
        <p style="font-size:14px; font-weight:600;">Follow us on Instagram for air-dry clay tutorials, behind-the-scenes crafting by our UiTM Alor Gajah team, and booth restock updates!</p>
      </div>`
    );
  });
});

// ---------- Home Page: TikTok Carousel ----------
const tiktokCards = document.querySelectorAll('.tiktok-card');
if (tiktokCards.length === 3) {
  let activeIdx = 1;
  const renderTikTok = () => {
    const left = (activeIdx - 1 + 3) % 3;
    const right = (activeIdx + 1) % 3;
    const order = [left, activeIdx, right];
    tiktokCards.forEach((card, slot) => {
      const post = TIKTOK_POSTS[order[slot]];
      card.querySelector('img').src = post.image;
      card.setAttribute('data-post-idx', String(order[slot]));
      card.className = `tiktok-card ${slot === 1 ? 'center' : 'side'}`;
    });
  };

  document.getElementById('tiktok-prev')?.addEventListener('click', () => {
    activeIdx = (activeIdx - 1 + 3) % 3;
    renderTikTok();
  });
  document.getElementById('tiktok-next')?.addEventListener('click', () => {
    activeIdx = (activeIdx + 1) % 3;
    renderTikTok();
  });
}

// ---------- Individual Clay Page ----------
const clayMainImg = document.getElementById('clay-main-img');
if (clayMainImg) {
  const slides = [
    './assets/clover/purple-clay-packet.jpg',
    './assets/clover/clay-grid.jpg',
    './assets/clover/clay-packets-purple-bg.jpg',
  ];
  let slideIdx = 0;
  let selectedColorId = 'purple';
  let selectedColorName = 'Purple clay';
  let qty = 1;

  const updateSlide = () => {
    clayMainImg.src = slides[slideIdx];
    clayMainImg.style.filter = slideIdx === 0 ? COLOR_FILTERS[selectedColorId] || 'none' : 'none';
  };

  document.getElementById('clay-prev')?.addEventListener('click', () => {
    slideIdx = (slideIdx - 1 + slides.length) % slides.length;
    updateSlide();
  });
  document.getElementById('clay-next')?.addEventListener('click', () => {
    slideIdx = (slideIdx + 1) % slides.length;
    updateSlide();
  });

  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColorId = btn.getAttribute('data-color-id') || 'purple';
      selectedColorName = btn.getAttribute('data-color-name') || 'Purple clay';
      document.getElementById('selected-color-title').textContent = selectedColorName;
      slideIdx = 0;
      updateSlide();
    });
  });

  const qtyText = document.getElementById('clay-qty');
  document.getElementById('clay-qty-dec')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    if (qtyText) qtyText.textContent = String(qty);
  });
  document.getElementById('clay-qty-inc')?.addEventListener('click', () => {
    qty += 1;
    if (qtyText) qtyText.textContent = String(qty);
  });

  document.getElementById('clay-buy-now')?.addEventListener('click', () => {
    addToCart({
      id: `individual-${selectedColorId}`,
      title: 'Individual Clay',
      variant: selectedColorName,
      unitPrice: 0.5,
      quantity: qty,
      image: './assets/clover/purple-clay-packet.jpg',
    });
  });
}

// ---------- Clay Kits Page ----------
const kitMainImg = document.getElementById('kit-main-img');
if (kitMainImg) {
  const slides = [
    './assets/clover/clay-kit-box.jpg',
    './assets/clover/launch-poster.jpg',
    './assets/clover/clay-packets-purple-bg.jpg',
  ];
  let slideIdx = 0;
  let qty = 1;

  document.getElementById('kit-prev')?.addEventListener('click', () => {
    slideIdx = (slideIdx - 1 + slides.length) % slides.length;
    kitMainImg.src = slides[slideIdx];
  });
  document.getElementById('kit-next')?.addEventListener('click', () => {
    slideIdx = (slideIdx + 1) % slides.length;
    kitMainImg.src = slides[slideIdx];
  });

  const qtyText = document.getElementById('kit-qty');
  document.getElementById('kit-qty-dec')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    if (qtyText) qtyText.textContent = String(qty);
  });
  document.getElementById('kit-qty-inc')?.addEventListener('click', () => {
    qty += 1;
    if (qtyText) qtyText.textContent = String(qty);
  });

  document.getElementById('kit-buy-now')?.addEventListener('click', () => {
    addToCart({
      id: 'clay-kits-set',
      title: 'Clay Kits',
      variant: 'Assorted Colours (12 Packets + Tools)',
      unitPrice: 6.0,
      quantity: qty,
      image: './assets/clover/clay-kit-box.jpg',
    });
  });
}

// Initialize bag count on load
updateBagCount();
