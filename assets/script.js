// ── Loader ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2200);
});

// ── Custom Cursor ──
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animateCursor() {
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
})();
document.querySelectorAll('a,button,.menu-card,.gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width='60px'; ring.style.height='60px'; cursor.style.transform='translate(-50%,-50%) scale(1.5)'; });
  el.addEventListener('mouseleave', () => { ring.style.width='36px'; ring.style.height='36px'; cursor.style.transform='translate(-50%,-50%) scale(1)'; });
});

// ── Navbar scroll ──
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile menu ──
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open')));

// ── Menu Data ──
const menuItems = [
  { cat:'coffee', name:'Espresso Armada', desc:'Rich double shot with velvety crema', price:'E£25', img:'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80' },
  { cat:'coffee', name:'Cold Brew Night', desc:'Smooth 12-hour cold brew, bold & refreshing', price:'E£45', img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
  { cat:'coffee', name:'Caramel Latte', desc:'Espresso with steamed milk and caramel drizzle', price:'E£50', img:'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400&q=80' },
  { cat:'coffee', name:'Turkish Coffee', desc:'Traditional blend, finely ground and served strong', price:'E£20', img:'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80' },
  { cat:'juice', name:'Mango Splash', desc:'Fresh Egyptian mango blended to perfection', price:'E£35', img:'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80' },
  { cat:'juice', name:'Citrus Blast', desc:'Orange, lemon & mint — pure freshness', price:'E£30', img:'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80' },
  { cat:'juice', name:'Berry Mix', desc:'Strawberry, raspberry & blueberry blend', price:'E£55', img:'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80' },
  { cat:'juice', name:'Green Detox', desc:'Cucumber, mint, apple & ginger', price:'E£40', img:'https://images.unsplash.com/photo-1571068315209-93d51b3958fb?w=400&q=80' },
  { cat:'dessert', name:'Nutella Waffle', desc:'Crispy golden waffle with Nutella and banana', price:'E£65', img:'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80' },
  { cat:'dessert', name:'Chocolate Lava', desc:'Warm molten chocolate cake with ice cream', price:'E£80', img:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80' },
  { cat:'dessert', name:'Cheesecake Slice', desc:'Creamy New York style, berry topping', price:'E£70', img:'https://images.unsplash.com/photo-1627308595229-7830a5c18037?w=400&q=80' },
  { cat:'dessert', name:'Konafa Cream', desc:'Classic Egyptian kunafa with cream filling', price:'E£55', img:'https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&q=80' },
  { cat:'snack', name:'Club Sandwich', desc:'Triple-decker with chicken, cheese, and veggies', price:'E£75', img:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80' },
  { cat:'snack', name:'Crispy Fries', desc:'Golden fries with spicy mayo dip', price:'E£30', img:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80' },
  { cat:'snack', name:'Smash Burger', desc:'Juicy smash patty, cheddar, pickles & sauce', price:'E£95', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { cat:'snack', name:'Cheese Toastie', desc:'Grilled sourdough with melted cheese blend', price:'E£40', img:'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&q=80' },
];

let currentCat = 'coffee';
function filterMenu(cat, btn) {
  currentCat = cat;
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderMenu();
}
function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const filtered = menuItems.filter(i => i.cat === currentCat);
  grid.innerHTML = filtered.map(item => `
    <div class="menu-card">
      <div class="menu-card-img"><img src="${item.img}" alt="${item.name}" loading="lazy"></div>
      <div class="menu-card-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="menu-price">${item.price}</span>
      </div>
    </div>
  `).join('');
}
renderMenu();

// ── Popular Times Chart ──
const timesData = [
  { label:'12am', busy:35 }, { label:'2am', busy:50 }, { label:'4am', busy:25 },
  { label:'6am', busy:15 }, { label:'8am', busy:40 }, { label:'10am', busy:55 },
  { label:'12pm', busy:65 }, { label:'2pm', busy:60 }, { label:'4pm', busy:55 },
  { label:'6pm', busy:75 }, { label:'8pm', busy:90 }, { label:'10pm', busy:100 },
];
const chart = document.getElementById('timesChart');
chart.innerHTML = timesData.map(t => `
  <div class="time-bar-wrap">
    <div class="time-bar" style="height:${t.busy * 1.4}px">
      <div class="time-bar-fill" data-height="${t.busy}%"></div>
    </div>
    <span class="time-label">${t.label}</span>
    ${t.busy > 80 ? '<span class="time-busy">BUSY</span>' : ''}
  </div>
`).join('');

// Animate bars on scroll
const animateBars = () => {
  document.querySelectorAll('.time-bar-fill').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.style.height = el.dataset.height;
    }
  });
};
window.addEventListener('scroll', animateBars);

// ── Reviews ──
const reviews = [
  { stars: 5, text: 'Absolutely love this place! The vibes here are unmatched. Perfect spot for late-night hangouts with friends. Coffee is great and the staff is super friendly.', name: 'Ahmed K.', date: 'October 2024' },
  { stars: 4, text: 'Good vibes and a good place to chill. The cold brew was excellent and the atmosphere had that nice cozy café energy. Will definitely come back.', name: 'Sara M.', date: 'September 2024' },
  { stars: 3, text: 'Not bad at all. Nice spot, decent coffee, and the prices are reasonable for Cairo. Could use a bit more variety on the menu but overall enjoyable.', name: 'Omar H.', date: 'August 2024' },
  { stars: 2, text: 'Not a great experience this time around. Service was slow and the order wasn\'t quite right. Hope they improve — the location and ambiance have real potential.', name: 'Nour A.', date: 'July 2024' },
  { stars: 5, text: 'This is my go-to café in Cairo now. I work here late at night and it\'s incredibly peaceful. The caramel latte is chef\'s kiss. Open 24/7 is a huge plus!', name: 'Youssef T.', date: 'November 2024' },
  { stars: 4, text: 'Lovely atmosphere, very Instagrammable interior. Drinks are good, prices are fair. A bit crowded on weekends but that speaks to how popular it is.', name: 'Laila F.', date: 'October 2024' },
];
const track = document.getElementById('reviewsTrack');
track.innerHTML = reviews.map(r => `
  <div class="review-card">
    <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
    <p class="review-text">"${r.text}"</p>
    <div class="review-author"><strong>${r.name}</strong>${r.date}</div>
  </div>
`).join('');

let slideIndex = 0;
function slideReviews(dir) {
  const cards = track.querySelectorAll('.review-card');
  const maxSlide = cards.length - 3;
  slideIndex = Math.max(0, Math.min(slideIndex + dir, maxSlide));
  const w = cards[0].offsetWidth + 20;
  track.style.transform = `translateX(-${slideIndex * w}px)`;
}

// ── Scroll Reveal ──
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));

// ── Modal ──
function openModal() { document.getElementById('modalOverlay').classList.add('open'); }
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }
function closeModalOutside(e) { if (e.target === document.getElementById('modalOverlay')) closeModal(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Form Submit ──
function formSubmit(btn) {
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#2e7d32';
  setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; }, 3000);
}
function reserveSubmit(btn) {
  btn.textContent = '✓ Reservation Confirmed!';
  btn.style.background = '#2e7d32';
  setTimeout(() => { closeModal(); btn.textContent = 'Confirm Reservation'; btn.style.background = ''; }, 2000);
}

// ── Ambient Music Toggle ──
let musicPlaying = false;
const musicIconOn = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
const musicIconOff = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`;
function toggleMusic() {
  musicPlaying = !musicPlaying;
  const btn = document.getElementById('musicBtn');
  btn.classList.toggle('playing', musicPlaying);
  btn.innerHTML = musicPlaying ? musicIconOn : musicIconOff;
  // In a real deployment, you'd play/pause an <audio> element here
}