// ══════════════════════════════════
// OURIN STORE — SHARED DATA & HELPERS
// Used by index.html, product.html, admin.html
// ══════════════════════════════════

const WA_NUMBER = 'your_number' // ← Replace with your WhatsApp number

// ── BASE CATALOG (built-in products) ──
const BASE_PRODUCTS = [
  { id: 1, name: 'OURIN Premium Monthly', cat: 'premium', icon: '⭐', img: null, images: [], price: 149, oldPrice: 249, discount: 40, rating: 4.9, reviews: 312, stock: 'in', desc: 'Full access to 500+ commands, unlimited AI queries & premium support for 30 days.', badges: ['hot'], tags: ['popular', 'bestseller'], specs: { 'Validity': '30 Days', 'Commands': '500+', 'Support': 'Priority 24/7', 'Delivery': 'Instant via WhatsApp' } },
  { id: 2, name: 'AI Chatbot Plugin', cat: 'ai', icon: '🤖', img: null, images: [], price: 99, oldPrice: 199, discount: 50, rating: 4.8, reviews: 187, stock: 'in', desc: 'GPT-4o powered plugin. Smart replies, context memory, persona switching.', badges: ['new', 'sale'], tags: ['ai', 'popular'], specs: { 'Model': 'GPT-4o', 'Memory': 'Context-aware', 'Setup': '5 minutes', 'Delivery': 'Instant via WhatsApp' } },
  { id: 3, name: 'YouTube Downloader Pro', cat: 'downloader', icon: '📥', img: null, images: [], price: 79, oldPrice: null, discount: null, rating: 4.7, reviews: 142, stock: 'in', desc: '4K downloads, MP3 extract, playlist support, no watermark.', badges: [], tags: ['popular'], specs: { 'Max Quality': '4K', 'Audio': 'MP3 Extract', 'Playlists': 'Supported', 'Delivery': 'Instant via WhatsApp' } },
  { id: 4, name: 'OURIN Lifetime Premium', cat: 'premium', icon: '♾️', img: null, images: [], price: 999, oldPrice: 1699, discount: 41, rating: 5.0, reviews: 89, stock: 'in', desc: 'One-time payment. All features forever. Includes source code access.', badges: ['hot', 'ltd'], tags: ['lifetime', 'popular'], specs: { 'Validity': 'Lifetime', 'Source Code': 'Included', 'Updates': 'Free Forever', 'Delivery': 'Instant via WhatsApp' } },
  { id: 5, name: 'Group Manager Suite', cat: 'group', icon: '👥', img: null, images: [], price: 119, oldPrice: 179, discount: 33, rating: 4.6, reviews: 201, stock: 'in', desc: 'Anti-spam, welcome messages, auto-kick, polls, mod controls & more.', badges: ['sale'], tags: ['group'], specs: { 'Features': 'Anti-spam, Polls, Auto-kick', 'Setup': '2 minutes', 'Delivery': 'Instant via WhatsApp' } },
  { id: 6, name: 'Carousel Builder Plugin', cat: 'plugins', icon: '🎠', img: null, images: [], price: 59, oldPrice: null, discount: null, rating: 4.5, reviews: 76, stock: 'in', desc: 'Build interactive WA carousel cards with images, buttons & URLs.', badges: ['new'], tags: ['new', 'plugins'], specs: { 'Cards': 'Unlimited', 'Buttons': 'Custom URLs', 'Delivery': 'Instant via WhatsApp' } },
  { id: 7, name: 'Economy System Plugin', cat: 'economy', icon: '💰', img: null, images: [], price: 89, oldPrice: 139, discount: 36, rating: 4.7, reviews: 134, stock: 'in', desc: 'Full in-bot economy: coins, shop, daily rewards, leaderboard & theft.', badges: ['sale'], tags: ['economy', 'popular'], specs: { 'Features': 'Coins, Shop, Leaderboard', 'Daily Rewards': 'Yes', 'Delivery': 'Instant via WhatsApp' } },
  { id: 8, name: 'DALL-E Image Generator', cat: 'ai', icon: '🎨', img: null, images: [], price: 129, oldPrice: 219, discount: 41, rating: 4.8, reviews: 98, stock: 'low', desc: 'Generate stunning AI images inside WhatsApp. Supports multiple styles.', badges: ['hot'], tags: ['ai', 'new'], specs: { 'Engine': 'DALL-E', 'Styles': 'Multiple', 'Delivery': 'Instant via WhatsApp' } },
  { id: 9, name: 'RPG Adventure Pack', cat: 'games', icon: '🗡️', img: null, images: [], price: 69, oldPrice: null, discount: null, rating: 4.4, reviews: 63, stock: 'in', desc: 'Full RPG system: quests, inventory, combat, leveling & boss fights in WA.', badges: ['new'], tags: ['games'], specs: { 'Features': 'Quests, Combat, Leveling', 'Delivery': 'Instant via WhatsApp' } },
  { id: 10, name: 'Sticker Studio Plugin', cat: 'plugins', icon: '🎭', img: null, images: [], price: 49, oldPrice: 79, discount: 38, rating: 4.6, reviews: 221, stock: 'in', desc: 'Create, pack & share custom WhatsApp stickers from images or text.', badges: ['sale'], tags: ['popular'], specs: { 'Formats': 'Image, Text', 'Packs': 'Unlimited', 'Delivery': 'Instant via WhatsApp' } },
  { id: 11, name: 'Google Sheets Table Plugin', cat: 'plugins', icon: '📊', img: null, images: [], price: 39, oldPrice: null, discount: null, rating: 4.5, reviews: 55, stock: 'in', desc: 'Pull data from Google Sheets and send as formatted WA tables instantly.', badges: [], tags: ['plugins'], specs: { 'Integration': 'Google Sheets', 'Output': 'Formatted Tables', 'Delivery': 'Instant via WhatsApp' } },
  { id: 12, name: 'TikTok Downloader', cat: 'downloader', icon: '🎵', img: null, images: [], price: 59, oldPrice: 89, discount: 34, rating: 4.7, reviews: 188, stock: 'in', desc: 'No-watermark TikTok video & audio downloader with batch support.', badges: ['sale', 'hot'], tags: ['popular'], specs: { 'Watermark': 'Removed', 'Batch Download': 'Supported', 'Delivery': 'Instant via WhatsApp' } },
]

// ── STORAGE HELPERS ──
function loadCustomProducts() {
  try { return JSON.parse(localStorage.getItem('ourinCustomProducts') || '[]') }
  catch { return [] }
}
function saveCustomProducts(list) {
  localStorage.setItem('ourinCustomProducts', JSON.stringify(list))
}
function getAllProducts() {
  return [...BASE_PRODUCTS, ...loadCustomProducts()]
}
function getProductById(id) {
  return getAllProducts().find(p => p.id === Number(id))
}

// ── CART HELPERS (shared across pages via localStorage) ──
function loadCart() {
  try { return JSON.parse(localStorage.getItem('ourinCart') || '[]') }
  catch { return [] }
}
function saveCart(cart) {
  localStorage.setItem('ourinCart', JSON.stringify(cart))
}
function cartCount() {
  return loadCart().reduce((s, x) => s + x.qty, 0)
}
function addToCartGlobal(id) {
  const cart = loadCart()
  const p = getProductById(id)
  if (!p) return
  const existing = cart.find(x => x.id === id)
  if (existing) existing.qty++
  else cart.push({ id: p.id, name: p.name, price: p.price, oldPrice: p.oldPrice, icon: p.icon, img: p.img, wa: p.wa, qty: 1 })
  saveCart(cart)
  return cart
}
function getWALink(product) {
  const msg = encodeURIComponent(`Hi OURIN! I want to buy:\n\n*${product.name}*\nPrice: ₹${product.price}\n\nPlease confirm my order. 🛒`)
  return `https://wa.me/${product.wa || WA_NUMBER}?text=${msg}`
}
function starStr(r) {
  const full = Math.floor(r)
  const half = r % 1 >= 0.5 ? 1 : 0
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half)
}

// ── SHARED CURSOR ──
function initCursor() {
  const cursor = document.getElementById('cursor')
  const ring = document.getElementById('cursor-ring')
  if (!cursor || !ring) return
  let mx = 0, my = 0, rx = 0, ry = 0

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY
    cursor.style.left = mx - 6 + 'px'
    cursor.style.top = my - 6 + 'px'
  })
  setInterval(() => {
    rx += (mx - rx) * 0.15
    ry += (my - ry) * 0.15
    ring.style.left = rx - 18 + 'px'
    ring.style.top = ry - 18 + 'px'
  }, 16)
  const attachHover = () => {
    document.querySelectorAll('a,button,[class*="btn"],[class*="card"],[class*="item"],[class*="chip"],[class*="vbtn"],[class*="pg-btn"],[class*="cat-item"],[class*="tag"],[class*="rf-item"],[class*="thumb"],[class*="toggle"]').forEach(el => {
      if (el.dataset.cursorBound) return
      el.dataset.cursorBound = '1'
      el.addEventListener('mouseenter', () => { cursor.style.transform = 'scale(2)'; ring.style.transform = 'scale(1.4)'; ring.style.borderColor = 'rgba(0,255,136,0.7)' })
      el.addEventListener('mouseleave', () => { cursor.style.transform = 'scale(1)'; ring.style.transform = 'scale(1)'; ring.style.borderColor = 'rgba(0,255,136,0.4)' })
    })
  }
  attachHover()
  // re-bind periodically for dynamically added elements
  setInterval(attachHover, 1000)
}

// ── SHARED CART RENDER (cart panel markup is identical across pages) ──
function renderCartPanel() {
  const cart = loadCart()
  const el = document.getElementById('cartItems')
  const badge = document.getElementById('cartBadge')
  const footer = document.getElementById('cartFooter')
  if (!el) return
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0)
  const savings = cart.reduce((s, x) => s + (x.oldPrice ? (x.oldPrice - x.price) * x.qty : 0), 0)
  const count = cart.reduce((s, x) => s + x.qty, 0)

  if (badge) {
    badge.textContent = count
    badge.style.display = count > 0 ? 'flex' : 'none'
  }

  if (cart.length === 0) {
    el.innerHTML = `<div class="cart-empty"><span class="ce-icon">🛒</span>Your cart is empty<br><span style="font-size:10px">Add products to get started</span></div>`
    if (footer) footer.style.display = 'none'
    return
  }

  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-img">${item.img ? `<img src="${item.img}" style="width:100%;height:100%;object-fit:cover">` : item.icon}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
        <div class="ci-qty">
          <div class="qty-btn" onclick="cartChangeQty(${item.id},-1)">−</div>
          <div class="qty-num">${item.qty}</div>
          <div class="qty-btn" onclick="cartChangeQty(${item.id},1)">+</div>
        </div>
      </div>
      <span class="ci-del" onclick="cartRemove(${item.id})">🗑</span>
    </div>
  `).join('')

  document.getElementById('cartTotal').textContent = `₹${total}`
  const savingsEl = document.getElementById('cartSavings')
  if (savings > 0) {
    savingsEl.textContent = `You save ₹${savings} on this order!`
    savingsEl.style.display = 'inline-block'
  } else {
    savingsEl.style.display = 'none'
  }

  const itemsList = cart.map(x => `• ${x.name} × ${x.qty} = ₹${x.price * x.qty}`).join('\n')
  const msg = encodeURIComponent(`Hi OURIN! I want to place this order:\n\n${itemsList}\n\n*Total: ₹${total}*\n\nPlease confirm! 🛒`)
  document.getElementById('waCheckoutBtn').href = `https://wa.me/${WA_NUMBER}?text=${msg}`
  if (footer) footer.style.display = 'block'
}

function cartRemove(id) {
  const cart = loadCart().filter(x => x.id !== id)
  saveCart(cart)
  renderCartPanel()
}
function cartChangeQty(id, delta) {
  const cart = loadCart()
  const item = cart.find(x => x.id === id)
  if (!item) return
  item.qty += delta
  const next = item.qty <= 0 ? cart.filter(x => x.id !== id) : cart
  saveCart(next)
  renderCartPanel()
}
function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open')
  document.getElementById('cartOverlay').classList.toggle('open')
}
function openCart() {
  document.getElementById('cartPanel').classList.add('open')
  document.getElementById('cartOverlay').classList.add('open')
}
function addToCart(id) {
  addToCartGlobal(id)
  renderCartPanel()
  openCart()
}
