/* ═══════════════════════════════════════════════════════════
   DEDEGNE — app.js  (fichier principal manquant, recréé)
   Contient : données catalogue, panier, nav, thème, cookies,
              scroll-top, notifications, formulaire contact.
═══════════════════════════════════════════════════════════ */

/* ═══════════════════════════════
   1. DONNÉES — Galerie / Boutique
═══════════════════════════════ */
var galleryItems = [
  { id:1,  img:'images/robe-soiree-africaine.jpg',  title:'Robe de Soirée Africaine',    desc:'Ankara premium · Sur mesure',           price:75000,  cat:'robes' },
  { id:2,  img:'images/robe-glamour-rouge.jpg',     title:'Robe Glamour Rouge',           desc:'Satin & wax · Édition limitée',         price:95000,  cat:'robes' },
  { id:3,  img:'images/ensemble-bleu-royal.jpg',    title:'Ensemble Bleu Royal',          desc:'2 pièces · Kente & dentelle',           price:85000,  cat:'ensembles' },
  { id:4,  img:'images/robe-mariee-royale-1.jpg',   title:'Robe de Mariée Royale I',      desc:'Kente & dentelle · Collection 2026',    price:180000, cat:'mariage' },
  { id:5,  img:'images/ensemble-couple-rose.jpg',   title:'Ensemble Couple Rose',         desc:'Tenue assortie · Wax & satin',          price:130000, cat:'couple' },
  { id:6,  img:'images/tenue-casual-chic.jpg',      title:'Tenue Casual Chic',            desc:'Ankara · Quotidien élégant',            price:45000,  cat:'casual' },
  { id:7,  img:'images/design-shweshwe.jpg',        title:'Design Shweshwe',              desc:'Tissu Shweshwe · Finitions brodées',     price:68000,  cat:'robes' },
  { id:8,  img:'images/couple-elegant-vert.jpg',    title:'Couple Élégant Vert',          desc:'Wax brodé · Tenue de cérémonie',        price:140000, cat:'couple' },
  { id:9,  img:'images/ensemble-3-pieces.jpg',      title:'Ensemble 3 Pièces',            desc:'Bogolan & satin · Haute couture',       price:108000, cat:'ensembles' },
  { id:10, img:'images/robe-mariee-royale-2.jpg',   title:'Robe de Mariée Royale II',     desc:'Shweshwe & soie · Collection 2026',     price:175000, cat:'mariage' }
];

/* ═══════════════════════════════
   2. DONNÉES — Services
═══════════════════════════════ */
var servicesData = [
  { icon:'✂️', name:'Couture Sur Mesure',       desc:'Création de vêtements entièrement sur mesure selon vos mensurations et vos désirs. Chaque pièce est unique et fabriquée dans notre atelier de Lomé.' },
  { icon:'🎨', name:'Design Personnalisé',       desc:'Collaboration avec notre styliste pour créer un design exclusif qui vous correspond. Esquisses, choix de tissus et validation avant réalisation.' },
  { icon:'🪡', name:'Retouches & Ajustements',   desc:'Retouches professionnelles sur vos vêtements existants : raccourcir, élargir, reprendre des coutures, ajuster la silhouette.' },
  { icon:'💡', name:'Conseil en Style',           desc:'Session de conseil personnalisé pour vous aider à choisir les coupes, tissus et couleurs qui mettent en valeur votre morphologie.' },
  { icon:'💒', name:'Tenues de Mariage',          desc:'Packages complets pour votre mariage : robe de mariée, tenue du marié, tenues des témoins et famille. Coordination parfaite de A à Z.' },
  { icon:'🚚', name:'Livraison',                  desc:'Livraison à domicile à Lomé et environs. Expédition dans tout le Togo et à l\'international sur demande. Emballage soigné et discret.' }
];

/* ═══════════════════════════════
   3. DONNÉES — Portfolio
═══════════════════════════════ */
var portfolioData = [
  { img:'images/robe-mariee-royale-1.jpg',  title:'Robe de Mariée Royale',    desc:'Collection mariage 2026 · Kente & Dentelle · Broderies main' },
  { img:'images/robe-glamour-rouge.jpg',    title:'Robe Glamour Rouge',       desc:'Soirée de gala · Satin premium · Coupe empire' },
  { img:'images/ensemble-bleu-royal.jpg',   title:'Ensemble Bleu Royal',      desc:'2 pièces cérémonie · Kente authentique · Finitions or' },
  { img:'images/couple-elegant-vert.jpg',   title:'Tenue Couple Élégant',     desc:'Assortis · Wax brodé · Événement de prestige' },
  { img:'images/ensemble-3-pieces.jpg',     title:'Ensemble 3 Pièces',        desc:'Haute couture · Bogolan & Satin · Édition limitée' },
  { img:'images/robe-soiree-africaine.jpg', title:'Robe de Soirée Africaine', desc:'Ankara premium · Silhouette ajustée · Col asymétrique' },
  { img:'images/ensemble-couple-rose.jpg',  title:'Ensemble Couple Rose',     desc:'Mariage · Wax & Satin · Broderies florales' },
  { img:'images/design-shweshwe.jpg',       title:'Design Shweshwe',          desc:'Tissu traditionnel · Coupes modernes · Finitions brodées' }
];

/* ═══════════════════════════════
   4. PANIER
═══════════════════════════════ */
var cart = JSON.parse(localStorage.getItem('ddg-cart') || '[]');

function saveCart(){ localStorage.setItem('ddg-cart', JSON.stringify(cart)); }

function updateCartCount(){
  var total = cart.reduce(function(s,i){ return s + i.qty; }, 0);
  document.querySelectorAll('.cart-count').forEach(function(el){ el.textContent = total; });
}

window.addToCart = function(id){
  var item = galleryItems.find(function(g){ return g.id === id; });
  if(!item) return;
  var existing = cart.find(function(c){ return c.id === id; });
  if(existing){ existing.qty++; }
  else { cart.push({ id: item.id, title: item.title, price: item.price, img: item.img, qty: 1 }); }
  saveCart();
  updateCartCount();
  showNotif('✅ ' + item.title + ' ajouté au panier !');
};

window.removeFromCart = function(id){
  cart = cart.filter(function(c){ return c.id !== id; });
  saveCart();
  updateCartCount();
  renderCart();
};

function renderCart(){
  var el = document.getElementById('cartItems');
  var tot = document.getElementById('cartTotal');
  if(!el) return;
  if(!cart.length){
    el.innerHTML = '<p style="text-align:center;color:var(--gray);padding:2rem;">Votre panier est vide.</p>';
    if(tot) tot.textContent = 'Total: 0 FCFA';
    return;
  }
  el.innerHTML = cart.map(function(c){
    return '<div class="cart-item" style="display:flex;align-items:center;gap:1rem;padding:0.8rem 0;border-bottom:1px solid rgba(255,255,255,0.07);">' +
      '<img src="' + c.img + '" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:8px;">' +
      '<div style="flex:1"><div style="font-size:0.85rem;color:var(--cream);">' + c.title + '</div>' +
      '<div style="font-size:0.78rem;color:var(--gold);">' + c.price.toLocaleString('fr-FR') + ' FCFA × ' + c.qty + '</div></div>' +
      '<button onclick="removeFromCart(' + c.id + ')" style="background:none;border:none;color:#D946A8;font-size:1.2rem;cursor:pointer;">✕</button>' +
      '</div>';
  }).join('');
  var sum = cart.reduce(function(s,c){ return s + c.price * c.qty; }, 0);
  if(tot) tot.textContent = 'Total : ' + sum.toLocaleString('fr-FR') + ' FCFA';
}

window.openCart = function(){
  renderCart();
  var m = document.getElementById('cartModal');
  if(m){ m.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
};

window.closeCart = function(){
  var m = document.getElementById('cartModal');
  if(m){ m.style.display = 'none'; document.body.style.overflow = ''; }
};

window.checkout = function(){
  if(!cart.length){ showNotif('⚠️ Votre panier est vide.'); return; }
  var lines = cart.map(function(c){ return '• ' + c.title + ' ×' + c.qty + ' — ' + (c.price * c.qty).toLocaleString('fr-FR') + ' FCFA'; });
  var sum = cart.reduce(function(s,c){ return s + c.price * c.qty; }, 0);
  var msg = 'Bonjour DéDégné 👗\n\nJe souhaite commander :\n' + lines.join('\n') + '\n\nTotal estimé : ' + sum.toLocaleString('fr-FR') + ' FCFA\n\nPouvez-vous confirmer ma commande ?';
  window.open('https://wa.me/22893264411?text=' + encodeURIComponent(msg), '_blank');
};

/* ═══════════════════════════════
   5. NAVIGATION MOBILE
═══════════════════════════════ */
window.toggleMobileMenu = function(){
  var nav = document.getElementById('navLinks');
  var btn = document.getElementById('menuBtn');
  var overlay = document.getElementById('navOverlay');
  if(!nav) return;
  var open = nav.classList.toggle('open');
  if(btn) btn.classList.toggle('active', open);
  if(overlay) overlay.classList.toggle('active', open);
  document.body.style.overflow = open ? 'hidden' : '';
};

window.closeMobileMenu = function(){
  var nav = document.getElementById('navLinks');
  var btn = document.getElementById('menuBtn');
  var overlay = document.getElementById('navOverlay');
  if(nav) nav.classList.remove('open');
  if(btn) btn.classList.remove('active');
  if(overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
};

/* ═══════════════════════════════
   6. THÈME JOUR / NUIT
═══════════════════════════════ */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('dedegne-theme', t);
}

document.addEventListener('DOMContentLoaded', function(){
  var btn = document.getElementById('themeToggle');
  if(btn){
    btn.addEventListener('click', function(){
      var cur = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  /* ── Scroll top ── */
  var scrollBtn = document.getElementById('scrollTopBtn');
  if(scrollBtn){
    window.addEventListener('scroll', function(){
      scrollBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
      scrollBtn.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
    });
    scrollBtn.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Navbar scroll shadow ── */
  var navbar = document.getElementById('navbar');
  if(navbar){
    window.addEventListener('scroll', function(){
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── Reveal on scroll ── */
  var revealEls = document.querySelectorAll('.reveal');
  if(revealEls.length){
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting) e.target.classList.add('revealed');
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function(el){ obs.observe(el); });
  }

  /* ── Panier count au chargement ── */
  updateCartCount();

  /* ── Fermer modal panier sur overlay ── */
  var cartModal = document.getElementById('cartModal');
  if(cartModal){
    cartModal.addEventListener('click', function(e){
      if(e.target === cartModal) closeCart();
    });
  }
});

/* ═══════════════════════════════
   7. COOKIES
═══════════════════════════════ */
window.acceptCookies = function(){
  localStorage.setItem('ddg-cookies', 'accepted');
  var b = document.getElementById('cookieBanner');
  if(b) b.style.display = 'none';
};
window.refuseCookies = function(){
  localStorage.setItem('ddg-cookies', 'refused');
  var b = document.getElementById('cookieBanner');
  if(b) b.style.display = 'none';
};
(function(){
  if(localStorage.getItem('ddg-cookies')){
    var b = document.getElementById('cookieBanner');
    if(b) b.style.display = 'none';
  }
})();

/* ═══════════════════════════════
   8. NOTIFICATIONS
═══════════════════════════════ */
window.showNotif = function(msg, duration){
  var el = document.getElementById('notification');
  if(!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(function(){ el.classList.remove('show'); }, duration || 3000);
};

/* ═══════════════════════════════
   9. ADMIN (stub)
═══════════════════════════════ */
window.adminLogin = function(){
  window.location.href = 'admin.html';
};

/* ═══════════════════════════════
   10. FORMULAIRE CONTACT (contact.html)
═══════════════════════════════ */
window.sendContactForm = function(){
  var name  = (document.getElementById('contactName')  || {}).value || '';
  var email = (document.getElementById('contactEmail') || {}).value || '';
  var subj  = (document.getElementById('contactSubj')  || {}).value || '';
  var msg   = (document.getElementById('contactMsg')   || {}).value || '';
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!name.trim()){ showNotif('⚠️ Veuillez entrer votre nom.'); return; }
  if(!emailRegex.test(email)){ showNotif('⚠️ Email invalide. Ex: nom@gmail.com'); return; }
  if(!msg.trim()){ showNotif('⚠️ Veuillez écrire votre message.'); return; }
  var wa = 'Bonjour DéDégné 👗\n\nNom : ' + name + '\nEmail : ' + email + '\nSujet : ' + subj + '\n\n' + msg;
  window.open('https://wa.me/22893264411?text=' + encodeURIComponent(wa), '_blank');
  showNotif('Message envoyé ! Merci, nous vous répondrons bientôt.');
};

/* ═══════════════════════════════
   11. LIGHTBOX GALERIE ACCUEIL (index.html)
       — fonctions utilisées dans index.html inline
═══════════════════════════════ */
window.openLightbox = window.openLightbox || function(){};
window.closeLightbox = window.closeLightbox || function(){};
