/* ═══════════════════════════════════════════════════════════════
   DEDEGNE — Footer Modules (tous les widgets avancés)
   Inclure ce fichier juste avant </body> sur toutes les pages
═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';

/* ── Injection du HTML global ── */
document.body.insertAdjacentHTML('beforeend', `

<!-- ══════════════════════════════════════════
     FOOTER ENRICHI AVEC RÉSEAUX SOCIAUX
══════════════════════════════════════════ -->
<style>
/* ── Variables réutilisées ── */
:root{
  --gold:#C9A84C; --gold-light:#E8C97A; --dark:#0D0820;
  --black:#06030F; --cream:#F0EAF8; --gray:#9988BB;
  --charcoal:#1A1040;
}

/* ══ SOCIAL FOOTER BAR ══ */
.ddg-social-footer{
  background:var(--black);
  border-top:2px solid rgba(201,168,76,0.3);
  padding:2.5rem 1.5rem 1.5rem;
  text-align:center;
}
.ddg-social-footer h3{
  font-family:'Cinzel',serif;
  color:var(--gold-light);
  font-size:1rem;
  letter-spacing:0.2em;
  text-transform:uppercase;
  margin-bottom:1.5rem;
}
.ddg-social-icons{
  display:flex;
  justify-content:center;
  gap:1.2rem;
  flex-wrap:wrap;
  margin-bottom:2rem;
}
.ddg-social-icon{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:0.4rem;
  text-decoration:none;
  color:var(--cream);
  transition:transform 0.3s,filter 0.3s;
}
.ddg-social-icon:hover{transform:translateY(-4px) scale(1.08);}
.ddg-social-icon svg{width:48px;height:48px;border-radius:12px;}
.ddg-social-icon span{font-size:0.68rem;letter-spacing:0.1em;color:var(--gray);}

/* ══ SECTION FEATURES GRID ══ */
.ddg-features-bar{
  background:linear-gradient(180deg,var(--charcoal) 0%,var(--black) 100%);
  border-top:1px solid rgba(201,168,76,0.15);
  padding:3rem 1.5rem;
}
.ddg-features-bar h2{
  font-family:'Cinzel',serif;
  color:var(--gold);
  text-align:center;
  font-size:1.1rem;
  letter-spacing:0.25em;
  margin-bottom:2rem;
}
.ddg-features-grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(160px,1fr));
  gap:1rem;
  max-width:900px;
  margin:0 auto 2rem;
}
.ddg-feat-btn{
  background:rgba(255,255,255,0.04);
  border:1px solid rgba(201,168,76,0.2);
  border-radius:12px;
  padding:1rem 0.75rem;
  text-align:center;
  cursor:pointer;
  transition:all 0.3s;
  color:var(--cream);
  font-family:'Raleway',sans-serif;
  font-size:0.78rem;
  letter-spacing:0.05em;
}
.ddg-feat-btn:hover{
  background:rgba(201,168,76,0.1);
  border-color:var(--gold);
  transform:translateY(-2px);
}
.ddg-feat-btn .icon{font-size:1.6rem;display:block;margin-bottom:0.4rem;}

/* ══ MODALS OVERLAY ══ */
.ddg-overlay{
  position:fixed;inset:0;z-index:99999;
  background:rgba(6,3,15,0.88);
  display:none;align-items:center;justify-content:center;
  backdrop-filter:blur(4px);
  padding:1rem;
}
.ddg-overlay.active{display:flex;}
.ddg-modal{
  background:linear-gradient(135deg,#1A1040 0%,#0D0820 100%);
  border:1px solid rgba(201,168,76,0.35);
  border-radius:20px;
  padding:2rem;
  width:100%;
  max-width:520px;
  max-height:90vh;
  overflow-y:auto;
  position:relative;
  animation:ddgSlideUp 0.35s ease;
}
@keyframes ddgSlideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
.ddg-modal-close{
  position:absolute;top:1rem;right:1rem;
  background:none;border:none;color:var(--gray);
  font-size:1.5rem;cursor:pointer;line-height:1;
  transition:color 0.2s;
}
.ddg-modal-close:hover{color:var(--gold);}
.ddg-modal h2{
  font-family:'Cinzel',serif;
  color:var(--gold-light);
  font-size:1.15rem;
  margin-bottom:1.5rem;
  letter-spacing:0.1em;
}
.ddg-form-group{margin-bottom:1rem;}
.ddg-form-group label{
  display:block;font-size:0.75rem;
  color:var(--gray);letter-spacing:0.1em;
  text-transform:uppercase;margin-bottom:0.4rem;
}
.ddg-form-group input,
.ddg-form-group select,
.ddg-form-group textarea{
  width:100%;background:rgba(255,255,255,0.06);
  border:1px solid rgba(201,168,76,0.25);
  border-radius:8px;padding:0.7rem 0.9rem;
  color:var(--cream);font-family:'Raleway',sans-serif;
  font-size:0.9rem;transition:border-color 0.2s;
}
.ddg-form-group input:focus,
.ddg-form-group select:focus,
.ddg-form-group textarea:focus{
  outline:none;border-color:var(--gold);
}
.ddg-form-group select option{background:#1A1040;}
.ddg-btn-gold{
  width:100%;background:linear-gradient(135deg,var(--gold) 0%,#a87d2a 100%);
  color:#06030F;border:none;border-radius:10px;
  padding:0.9rem;font-family:'Cinzel',serif;
  font-weight:700;font-size:0.9rem;
  letter-spacing:0.1em;cursor:pointer;
  transition:opacity 0.2s,transform 0.2s;margin-top:0.5rem;
}
.ddg-btn-gold:hover{opacity:0.9;transform:translateY(-1px);}
.ddg-result-box{
  background:rgba(201,168,76,0.1);
  border:1px solid rgba(201,168,76,0.3);
  border-radius:10px;padding:1rem;
  text-align:center;margin-top:1rem;
  display:none;
}
.ddg-result-box .price{
  font-family:'Cinzel',serif;
  font-size:1.8rem;color:var(--gold);
}
.ddg-result-box p{color:var(--gray);font-size:0.8rem;margin-top:0.4rem;}

/* ══ DEVIS SLIDER ══ */
.ddg-slider-wrap{position:relative;margin:0.5rem 0;}
.ddg-range{width:100%;-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;background:rgba(201,168,76,0.2);outline:none;}
.ddg-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:20px;height:20px;border-radius:50%;background:var(--gold);cursor:pointer;}
.ddg-range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--gold);cursor:pointer;border:none;}
.ddg-budget-labels{display:flex;justify-content:space-between;font-size:0.75rem;color:var(--gray);margin-top:0.3rem;}

/* ══ ÉTOILES ══ */
.stars-input{display:flex;gap:0.3rem;flex-direction:row-reverse;justify-content:flex-end;}
.stars-input input{display:none;}
.stars-input label{font-size:2rem;color:rgba(255,255,255,0.2);cursor:pointer;transition:color 0.2s;}
.stars-input label:hover,
.stars-input label:hover ~ label,
.stars-input input:checked ~ label{color:var(--gold);}

/* ══ WISHLIST BADGE ══ */
#ddg-wish-badge{
  position:fixed;bottom:90px;right:20px;z-index:9998;
  background:var(--gold);color:#06030F;
  width:52px;height:52px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  font-size:1.4rem;cursor:pointer;
  box-shadow:0 4px 20px rgba(201,168,76,0.5);
  transition:transform 0.3s;
}
#ddg-wish-badge:hover{transform:scale(1.12);}
#ddg-wish-count{
  position:absolute;top:-4px;right:-4px;
  background:#D946A8;color:#fff;
  font-size:0.65rem;font-weight:700;
  width:18px;height:18px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
}

/* ══ CHATBOT ══ */
#ddg-chat-bubble{
  position:fixed;bottom:20px;right:20px;z-index:9998;
  background:linear-gradient(135deg,#25D366,#128C7E);
  width:56px;height:56px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  cursor:pointer;box-shadow:0 4px 24px rgba(37,211,102,0.4);
  transition:transform 0.3s;
}
#ddg-chat-bubble:hover{transform:scale(1.1);}
#ddg-chat-bubble svg{width:28px;height:28px;}
#ddg-chatbox{
  position:fixed;bottom:90px;right:20px;z-index:9997;
  width:300px;background:#1A1040;
  border:1px solid rgba(201,168,76,0.3);
  border-radius:16px;overflow:hidden;
  display:none;box-shadow:0 8px 40px rgba(0,0,0,0.6);
  animation:ddgSlideUp 0.3s ease;
}
#ddg-chatbox.open{display:block;}
.ddg-chat-header{
  background:linear-gradient(135deg,#25D366,#128C7E);
  padding:0.9rem 1rem;
  display:flex;align-items:center;gap:0.6rem;
}
.ddg-chat-header img{width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,0.4);}
.ddg-chat-header div{color:#fff;}
.ddg-chat-header .name{font-weight:700;font-size:0.9rem;}
.ddg-chat-header .status{font-size:0.72rem;opacity:0.85;}
.ddg-chat-body{padding:1rem;max-height:260px;overflow-y:auto;}
.ddg-chat-msg{
  background:rgba(255,255,255,0.07);
  border-radius:12px 12px 12px 4px;
  padding:0.65rem 0.8rem;
  font-size:0.82rem;color:var(--cream);
  margin-bottom:0.6rem;line-height:1.5;
}
.ddg-chat-option{
  display:block;width:100%;
  background:rgba(201,168,76,0.12);
  border:1px solid rgba(201,168,76,0.3);
  border-radius:8px;padding:0.6rem 0.8rem;
  color:var(--gold-light);font-size:0.8rem;
  text-align:left;cursor:pointer;margin-bottom:0.4rem;
  transition:background 0.2s;
}
.ddg-chat-option:hover{background:rgba(201,168,76,0.25);}

/* ══ NEWSLETTER ══ */
.ddg-newsletter{
  background:linear-gradient(135deg,rgba(201,168,76,0.08),rgba(90,60,170,0.15));
  border:1px solid rgba(201,168,76,0.2);
  border-radius:16px;padding:2rem;
  max-width:500px;margin:2rem auto 0;text-align:center;
}
.ddg-newsletter h3{
  font-family:'Cinzel',serif;
  color:var(--gold-light);font-size:1rem;
  letter-spacing:0.15em;margin-bottom:0.5rem;
}
.ddg-newsletter p{color:var(--gray);font-size:0.82rem;margin-bottom:1rem;}
.ddg-nl-form{display:flex;gap:0.5rem;flex-wrap:wrap;}
.ddg-nl-form input{
  flex:1;min-width:200px;
  background:rgba(255,255,255,0.06);
  border:1px solid rgba(201,168,76,0.25);
  border-radius:8px;padding:0.7rem 1rem;
  color:var(--cream);font-size:0.88rem;
}
.ddg-nl-form input:focus{outline:none;border-color:var(--gold);}
.ddg-nl-form button{
  background:var(--gold);color:#06030F;
  border:none;border-radius:8px;
  padding:0.7rem 1.2rem;font-weight:700;
  font-size:0.85rem;cursor:pointer;
  white-space:nowrap;transition:opacity 0.2s;
}
.ddg-nl-form button:hover{opacity:0.88;}

/* ══ CRÉNAUX RDV ══ */
.ddg-slots{display:flex;flex-wrap:wrap;gap:0.5rem;margin:0.5rem 0 1rem;}
.ddg-slot{
  background:rgba(255,255,255,0.05);
  border:1px solid rgba(201,168,76,0.2);
  border-radius:8px;padding:0.4rem 0.8rem;
  font-size:0.78rem;color:var(--cream);
  cursor:pointer;transition:all 0.2s;
}
.ddg-slot:hover,.ddg-slot.selected{
  background:rgba(201,168,76,0.2);
  border-color:var(--gold);color:var(--gold);
}
.ddg-slot.taken{opacity:0.35;cursor:not-allowed;text-decoration:line-through;}

/* ══ GUIDE TAILLES ══ */
.ddg-size-grid{display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;margin:0.5rem 0 1rem;}
.ddg-size-result{
  background:rgba(201,168,76,0.08);
  border:1px solid rgba(201,168,76,0.25);
  border-radius:10px;padding:1rem;
  text-align:center;margin-top:1rem;display:none;
}
.ddg-size-result .size-tag{
  font-family:'Cinzel',serif;
  font-size:2.5rem;color:var(--gold);
}

/* ══ SUIVI CMD ══ */
.ddg-tracking-result{
  margin-top:1rem;display:none;
  background:rgba(255,255,255,0.04);
  border:1px solid rgba(201,168,76,0.2);
  border-radius:10px;padding:1rem;
}
.ddg-step{display:flex;align-items:center;gap:0.7rem;padding:0.5rem 0;}
.ddg-step-dot{
  width:12px;height:12px;border-radius:50%;
  background:var(--gray);flex-shrink:0;
}
.ddg-step-dot.done{background:var(--gold);}
.ddg-step-dot.active{background:#25D366;box-shadow:0 0 8px rgba(37,211,102,0.6);}
.ddg-step span{font-size:0.8rem;color:var(--cream);}

/* ══ WISHLIST MODAL ══ */
.ddg-wish-item{
  display:flex;justify-content:space-between;align-items:center;
  padding:0.6rem 0;border-bottom:1px solid rgba(255,255,255,0.07);
}
.ddg-wish-item span{font-size:0.85rem;color:var(--cream);}
.ddg-wish-item button{
  background:none;border:none;color:#D946A8;
  cursor:pointer;font-size:1rem;
}

/* ══ BUDGET FILTER ══ */
.ddg-budget-row{display:flex;gap:0.5rem;align-items:center;margin-top:0.5rem;}
.ddg-budget-val{
  background:rgba(201,168,76,0.15);
  border:1px solid rgba(201,168,76,0.3);
  border-radius:6px;padding:0.3rem 0.6rem;
  font-size:0.85rem;color:var(--gold);min-width:80px;text-align:center;
}

/* ══ MARIAGE PAGE LINK ══ */
.ddg-mariage-banner{
  background:linear-gradient(135deg,rgba(217,70,168,0.15),rgba(201,168,76,0.15));
  border:1px solid rgba(217,70,168,0.3);
  border-radius:16px;padding:1.5rem;text-align:center;margin:1rem 0;
}
.ddg-mariage-banner h3{
  font-family:'Cinzel',serif;
  color:#E891D4;font-size:1rem;letter-spacing:0.15em;
}
.ddg-mariage-banner p{color:var(--gray);font-size:0.82rem;margin:0.4rem 0 1rem;}
.ddg-mariage-banner a{
  background:linear-gradient(135deg,#D946A8,#a8298a);
  color:#fff;border-radius:8px;padding:0.65rem 1.5rem;
  text-decoration:none;font-size:0.85rem;font-weight:700;
  letter-spacing:0.1em;display:inline-block;transition:opacity 0.2s;
}
.ddg-mariage-banner a:hover{opacity:0.88;}

@media(max-width:480px){
  .ddg-features-grid{grid-template-columns:repeat(2,1fr);}
  #ddg-chatbox{width:calc(100vw - 40px);}
}

/* Light theme */
[data-theme="light"] .ddg-modal,
[data-theme="light"] #ddg-chatbox{background:#F5EEFF;}
[data-theme="light"] .ddg-modal h2{color:#2A1050;}
[data-theme="light"] .ddg-form-group input,
[data-theme="light"] .ddg-form-group select,
[data-theme="light"] .ddg-form-group textarea{
  background:rgba(42,16,80,0.06);color:#2A1050;
}
[data-theme="light"] .ddg-chat-msg{background:rgba(42,16,80,0.08);color:#2A1050;}
[data-theme="light"] .ddg-feat-btn{background:rgba(42,16,80,0.05);color:#2A1050;}
[data-theme="light"] .ddg-social-footer{background:#F5EEFF;}
[data-theme="light"] .ddg-social-icon{color:#2A1050;}
[data-theme="light"] .ddg-features-bar{background:#ece4f7;}
</style>

<!-- ═══ SECTION FEATURES (avant footer) ═══ -->
<div class="ddg-features-bar">
  <h2>✨ SERVICES & OUTILS</h2>
  <div class="ddg-features-grid">
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-devis')"><span class="icon">💎</span>Calculateur de devis</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-tracking')"><span class="icon">📦</span>Suivi commande</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-wishlist')"><span class="icon">❤️</span>Ma Wishlist</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-budget')"><span class="icon">💰</span>Filtre budget</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-rdv')"><span class="icon">📅</span>Prendre RDV</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-tailles')"><span class="icon">📏</span>Guide des tailles</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-avis')"><span class="icon">⭐</span>Laisser un avis</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-newsletter')"><span class="icon">📧</span>Newsletter</button>
    <button class="ddg-feat-btn" onclick="ddgOpen('modal-mariage')"><span class="icon">💒</span>Page Mariage</button>
    <button class="ddg-feat-btn" onclick="ddgShareWA()"><span class="icon">📤</span>Partager</button>
  </div>

  <!-- Newsletter inline -->
  <div class="ddg-newsletter">
    <h3>📧 NOUVELLES COLLECTIONS</h3>
    <p>Soyez la première informée des nouvelles créations DéDégné</p>
    <div class="ddg-nl-form">
      <input type="email" id="ddg-nl-email" placeholder="votre@email.com">
      <button onclick="ddgNewsletter()">S'inscrire</button>
    </div>
    <p id="ddg-nl-msg" style="margin-top:0.5rem;color:var(--gold);font-size:0.8rem;display:none;">✅ Merci ! Vous recevrez nos nouvelles collections.</p>
  </div>
</div>

<!-- ═══ SOCIAL FOOTER BAR ═══ -->
<div class="ddg-social-footer">
  <h3>Suivez DéDégné</h3>
  <div class="ddg-social-icons">
    <!-- WhatsApp -->
    <a href="https://wa.me/22893264411" target="_blank" rel="noopener" class="ddg-social-icon">
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="12" fill="#25D366"/>
        <path d="M24 8C15.16 8 8 15.16 8 24c0 2.84.74 5.51 2.03 7.84L8 40l8.38-2.19A15.93 15.93 0 0024 40c8.84 0 16-7.16 16-16S32.84 8 24 8zm8.16 21.73c-.34.96-2.01 1.84-2.77 1.95-.71.1-1.61.15-2.6-.16-.6-.19-1.37-.44-2.36-.87-4.14-1.78-6.84-5.95-7.05-6.23-.21-.28-1.68-2.23-1.68-4.25s1.06-3.02 1.44-3.43c.38-.41.83-.51 1.1-.51.28 0 .55.01.79.01.25.01.59-.1.92.7.34.82 1.17 2.84 1.27 3.05.1.21.17.45.03.73-.13.28-.2.45-.39.69-.2.24-.41.53-.59.71-.19.19-.39.4-.17.78.22.38.99 1.64 2.13 2.65 1.46 1.3 2.69 1.7 3.07 1.89.38.19.6.16.82-.1.22-.27.95-1.11 1.2-1.49.25-.38.5-.32.84-.19.34.13 2.15 1.01 2.52 1.2.37.18.62.27.71.42.09.15.09.86-.25 1.82z" fill="#fff"/>
      </svg>
      <span>WhatsApp</span>
    </a>
    <!-- TikTok -->
    <a href="https://www.tiktok.com/@dedegne" target="_blank" rel="noopener" class="ddg-social-icon">
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="12" fill="#010101"/>
        <path d="M33.5 13.5c-1.2-1.4-1.9-3.2-1.9-5.1h-4.8v22c-.1 2.2-1.9 3.9-4.1 3.9-2.3 0-4.1-1.8-4.1-4.1s1.8-4.1 4.1-4.1c.4 0 .8.1 1.2.2V21c-.4-.1-.8-.1-1.2-.1-4.9 0-8.9 4-8.9 8.9s4 8.9 8.9 8.9 8.9-4 8.9-8.9V21.7c1.9 1.4 4.2 2.2 6.6 2.2v-4.8c-1.9 0-3.7-.6-4.7-5.6z" fill="none"/>
        <path d="M34.7 19.1v-4.8c-1.9 0-3.6-.6-4.8-1.7C28.8 11.2 28 9.4 28 7.4h-4.8v22.5c-.1 2.1-1.9 3.8-4.1 3.8-2.2 0-4-1.8-4-4s1.8-4 4-4c.4 0 .8.1 1.2.2v-5c-.4-.1-.8-.1-1.2-.1-4.9 0-8.8 3.9-8.8 8.8s3.9 8.8 8.8 8.8 8.8-3.9 8.8-8.8V21.4c1.9 1.3 4.1 2.1 6.5 2.1 0 0 .3-4.4.3-4.4z" fill="#fff"/>
        <path d="M28 14.6c1.2 1.1 2.9 1.7 4.8 1.7v-2c-1.1 0-2.1-.4-2.9-1" fill="#69C9D0"/>
        <path d="M32.8 14.3v2c-1.9 0-3.6-.6-4.8-1.7v10.9c0 4.8-3.9 8.8-8.8 8.8-1.9 0-3.6-.6-5.1-1.6 1.6 2.3 4.3 3.8 7.3 3.8 4.9 0 8.8-3.9 8.8-8.8V16.4c1.2 1.1 2.9 1.7 4.8 1.7v-3.8c-.8 0-1.5-.1-2.2-.4" fill="#EE1D52"/>
      </svg>
      <span>TikTok</span>
    </a>
    <!-- Instagram -->
    <a href="https://www.instagram.com/dedegne" target="_blank" rel="noopener" class="ddg-social-icon">
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stop-color="#ffd676"/>
            <stop offset="25%" stop-color="#f9a13e"/>
            <stop offset="50%" stop-color="#e4405f"/>
            <stop offset="75%" stop-color="#c2376b"/>
            <stop offset="100%" stop-color="#833ab4"/>
          </radialGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#ig-grad)"/>
        <rect x="13" y="13" width="22" height="22" rx="6" stroke="#fff" stroke-width="2.5" fill="none"/>
        <circle cx="24" cy="24" r="5.5" stroke="#fff" stroke-width="2.5" fill="none"/>
        <circle cx="30.5" cy="17.5" r="1.5" fill="#fff"/>
      </svg>
      <span>Instagram</span>
    </a>
    <!-- Facebook -->
    <a href="https://www.facebook.com/dedegne" target="_blank" rel="noopener" class="ddg-social-icon">
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="48" rx="12" fill="#1877F2"/>
        <path d="M26.5 39V25.5H31l.7-5H26.5v-3.2c0-1.4.4-2.4 2.4-2.4h2.6V10.2c-.5-.1-2-.2-3.8-.2-3.8 0-6.4 2.3-6.4 6.6v3.7h-4.3v5H21V39h5.5z" fill="#fff"/>
      </svg>
      <span>Facebook</span>
    </a>
  </div>
</div>

<!-- ═══════════════════════════════════════════
     MODALS
═══════════════════════════════════════════ -->

<!-- MODAL DEVIS -->
<div class="ddg-overlay" id="modal-devis">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-devis')">✕</button>
    <h2>💎 Calculateur de Devis</h2>
    <div class="ddg-form-group">
      <label>Type de vêtement</label>
      <select id="dv-type">
        <option value="">— Choisir —</option>
        <option value="robe_mariage">Robe de mariée</option>
        <option value="robe_soiree">Robe de soirée</option>
        <option value="ensemble_2p">Ensemble 2 pièces</option>
        <option value="ensemble_3p">Ensemble 3 pièces</option>
        <option value="tenue_couple">Tenue couple (assortie)</option>
        <option value="tenue_casual">Tenue casual chic</option>
        <option value="boubou">Grand boubou</option>
        <option value="costume">Costume/Tailleur</option>
      </select>
    </div>
    <div class="ddg-form-group">
      <label>Tissu</label>
      <select id="dv-tissu">
        <option value="">— Choisir —</option>
        <option value="kente">Kente (tissu Ghana)</option>
        <option value="ankara">Ankara / Wax</option>
        <option value="bogolan">Bogolan (tissu Mali)</option>
        <option value="shweshwe">Shweshwe</option>
        <option value="satin">Satin / Soie</option>
        <option value="dentelle">Dentelle</option>
        <option value="mixte">Mixte (wax + satin)</option>
      </select>
    </div>
    <div class="ddg-form-group">
      <label>Délai souhaité</label>
      <select id="dv-delai">
        <option value="normal">Normal (4–6 semaines)</option>
        <option value="express">Express (2–3 semaines, +20%)</option>
        <option value="urgent">Urgent (1 semaine, +40%)</option>
      </select>
    </div>
    <button class="ddg-btn-gold" onclick="ddgCalculerDevis()">Estimer le prix</button>
    <div class="ddg-result-box" id="dv-result">
      <div class="price" id="dv-price"></div>
      <p>Estimation hors broderies et finitions premium</p>
      <button class="ddg-btn-gold" style="margin-top:0.8rem;" onclick="ddgDevisWA()">📱 Confirmer sur WhatsApp</button>
    </div>
  </div>
</div>

<!-- MODAL TRACKING -->
<div class="ddg-overlay" id="modal-tracking">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-tracking')">✕</button>
    <h2>📦 Suivi de Commande</h2>
    <div class="ddg-form-group">
      <label>Numéro de commande (ex: CMD-2026-001)</label>
      <input type="text" id="tr-num" placeholder="CMD-2026-001" style="text-transform:uppercase;">
    </div>
    <div class="ddg-form-group">
      <label>Votre téléphone (vérification)</label>
      <input type="tel" id="tr-tel" placeholder="+228 XX XX XX XX">
    </div>
    <button class="ddg-btn-gold" onclick="ddgTracking()">Suivre ma commande</button>
    <div class="ddg-tracking-result" id="tr-result"></div>
  </div>
</div>

<!-- MODAL WISHLIST -->
<div class="ddg-overlay" id="modal-wishlist">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-wishlist')">✕</button>
    <h2>❤️ Ma Wishlist</h2>
    <div id="ddg-wish-list"><p style="color:var(--gray);font-size:0.85rem;text-align:center;padding:1rem;">Votre wishlist est vide.<br>Cliquez ❤️ sur une création pour l'ajouter.</p></div>
    <button class="ddg-btn-gold" style="margin-top:1rem;" onclick="ddgWishlistWA()">📱 Commander sur WhatsApp</button>
  </div>
</div>

<!-- MODAL BUDGET FILTER -->
<div class="ddg-overlay" id="modal-budget">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-budget')">✕</button>
    <h2>💰 Filtre par Budget</h2>
    <div class="ddg-form-group">
      <label>Budget minimum (FCFA)</label>
      <div class="ddg-slider-wrap">
        <input type="range" class="ddg-range" id="bgt-min" min="15000" max="500000" step="5000" value="15000" oninput="ddgBudgetUpdate()">
        <div class="ddg-budget-labels"><span>15 000</span><span>500 000</span></div>
      </div>
    </div>
    <div class="ddg-form-group">
      <label>Budget maximum (FCFA)</label>
      <div class="ddg-slider-wrap">
        <input type="range" class="ddg-range" id="bgt-max" min="15000" max="500000" step="5000" value="500000" oninput="ddgBudgetUpdate()">
        <div class="ddg-budget-labels"><span>15 000</span><span>500 000</span></div>
      </div>
    </div>
    <div class="ddg-budget-row">
      <span style="font-size:0.8rem;color:var(--gray);">Fourchette :</span>
      <span class="ddg-budget-val" id="bgt-display">15 000 — 500 000 FCFA</span>
    </div>
    <button class="ddg-btn-gold" style="margin-top:1rem;" onclick="ddgBudgetWA()">📱 Voir les créations disponibles</button>
  </div>
</div>

<!-- MODAL RDV -->
<div class="ddg-overlay" id="modal-rdv">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-rdv')">✕</button>
    <h2>📅 Prise de Rendez-vous</h2>
    <div class="ddg-form-group">
      <label>Votre nom</label>
      <input type="text" id="rdv-nom" placeholder="Prénom Nom">
    </div>
    <div class="ddg-form-group">
      <label>WhatsApp / Téléphone</label>
      <input type="tel" id="rdv-tel" placeholder="+228 XX XX XX XX">
    </div>
    <div class="ddg-form-group">
      <label>Date souhaitée</label>
      <input type="date" id="rdv-date" min="">
    </div>
    <div class="ddg-form-group">
      <label>Créneau horaire</label>
      <div class="ddg-slots" id="rdv-slots">
        <div class="ddg-slot" data-time="09:00">09h00</div>
        <div class="ddg-slot" data-time="10:00">10h00</div>
        <div class="ddg-slot taken" data-time="11:00">11h00</div>
        <div class="ddg-slot" data-time="14:00">14h00</div>
        <div class="ddg-slot" data-time="15:00">15h00</div>
        <div class="ddg-slot taken" data-time="16:00">16h00</div>
        <div class="ddg-slot" data-time="17:00">17h00</div>
      </div>
    </div>
    <div class="ddg-form-group">
      <label>Objet du rendez-vous</label>
      <select id="rdv-objet">
        <option>Mesures & consultation</option>
        <option>Essayage 1ère toile</option>
        <option>Retouches finales</option>
        <option>Récupération commande</option>
        <option>Conseil style & tissu</option>
      </select>
    </div>
    <button class="ddg-btn-gold" onclick="ddgConfirmRDV()">Confirmer sur WhatsApp</button>
  </div>
</div>

<!-- MODAL TAILLES -->
<div class="ddg-overlay" id="modal-tailles">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-tailles')">✕</button>
    <h2>📏 Guide des Tailles</h2>
    <p style="color:var(--gray);font-size:0.8rem;margin-bottom:1rem;">Saisissez vos mesures en centimètres pour connaître votre taille DéDégné.</p>
    <div class="ddg-size-grid">
      <div class="ddg-form-group"><label>Tour de poitrine (cm)</label><input type="number" id="sz-poitrine" placeholder="ex: 90"></div>
      <div class="ddg-form-group"><label>Tour de taille (cm)</label><input type="number" id="sz-taille" placeholder="ex: 70"></div>
      <div class="ddg-form-group"><label>Tour de hanches (cm)</label><input type="number" id="sz-hanches" placeholder="ex: 98"></div>
      <div class="ddg-form-group"><label>Hauteur (cm)</label><input type="number" id="sz-hauteur" placeholder="ex: 165"></div>
    </div>
    <button class="ddg-btn-gold" onclick="ddgCalculerTaille()">Calculer ma taille</button>
    <div class="ddg-size-result" id="sz-result">
      <div class="size-tag" id="sz-tag"></div>
      <p id="sz-desc" style="color:var(--gray);font-size:0.82rem;margin-top:0.5rem;"></p>
      <button class="ddg-btn-gold" style="margin-top:0.8rem;font-size:0.8rem;" onclick="ddgTailleWA()">📱 Envoyer mes mesures à DéDégné</button>
    </div>
    <!-- Tableau de correspondance -->
    <div style="margin-top:1.5rem;overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:0.75rem;color:var(--cream);">
        <thead><tr style="color:var(--gold);border-bottom:1px solid rgba(201,168,76,0.3);">
          <th style="padding:0.4rem;text-align:left;">Taille</th>
          <th style="padding:0.4rem;">Poitrine</th>
          <th style="padding:0.4rem;">Taille</th>
          <th style="padding:0.4rem;">Hanches</th>
        </tr></thead>
        <tbody id="sz-table">
          <tr><td style="padding:0.4rem;">XS</td><td style="padding:0.4rem;text-align:center;">78–82</td><td style="padding:0.4rem;text-align:center;">60–64</td><td style="padding:0.4rem;text-align:center;">86–90</td></tr>
          <tr><td style="padding:0.4rem;">S</td><td style="padding:0.4rem;text-align:center;">83–87</td><td style="padding:0.4rem;text-align:center;">65–69</td><td style="padding:0.4rem;text-align:center;">91–95</td></tr>
          <tr><td style="padding:0.4rem;">M</td><td style="padding:0.4rem;text-align:center;">88–92</td><td style="padding:0.4rem;text-align:center;">70–74</td><td style="padding:0.4rem;text-align:center;">96–100</td></tr>
          <tr><td style="padding:0.4rem;">L</td><td style="padding:0.4rem;text-align:center;">93–97</td><td style="padding:0.4rem;text-align:center;">75–79</td><td style="padding:0.4rem;text-align:center;">101–105</td></tr>
          <tr><td style="padding:0.4rem;">XL</td><td style="padding:0.4rem;text-align:center;">98–102</td><td style="padding:0.4rem;text-align:center;">80–84</td><td style="padding:0.4rem;text-align:center;">106–110</td></tr>
          <tr><td style="padding:0.4rem;">XXL</td><td style="padding:0.4rem;text-align:center;">103–108</td><td style="padding:0.4rem;text-align:center;">85–90</td><td style="padding:0.4rem;text-align:center;">111–116</td></tr>
          <tr><td style="padding:0.4rem;">3XL</td><td style="padding:0.4rem;text-align:center;">109–116</td><td style="padding:0.4rem;text-align:center;">91–98</td><td style="padding:0.4rem;text-align:center;">117–124</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- MODAL AVIS -->
<div class="ddg-overlay" id="modal-avis">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-avis')">✕</button>
    <h2>⭐ Laisser un Avis</h2>
    <div class="ddg-form-group">
      <label>Votre nom</label>
      <input type="text" id="av-nom" placeholder="Prénom (affiché sur le site)">
    </div>
    <div class="ddg-form-group">
      <label>Note</label>
      <div class="stars-input">
        <input type="radio" id="s5" name="stars" value="5"><label for="s5">★</label>
        <input type="radio" id="s4" name="stars" value="4"><label for="s4">★</label>
        <input type="radio" id="s3" name="stars" value="3"><label for="s3">★</label>
        <input type="radio" id="s2" name="stars" value="2"><label for="s2">★</label>
        <input type="radio" id="s1" name="stars" value="1"><label for="s1">★</label>
      </div>
    </div>
    <div class="ddg-form-group">
      <label>Votre témoignage</label>
      <textarea id="av-msg" rows="4" placeholder="Décrivez votre expérience avec DéDégné..."></textarea>
    </div>
    <div class="ddg-form-group">
      <label>Création commandée (optionnel)</label>
      <input type="text" id="av-creation" placeholder="ex: Robe de mariée kente">
    </div>
    <button class="ddg-btn-gold" onclick="ddgSoumettrAvis()">Envoyer mon avis</button>
    <p id="av-merci" style="display:none;text-align:center;color:var(--gold);margin-top:1rem;">✅ Merci ! Votre avis sera validé et publié prochainement.</p>
  </div>
</div>

<!-- MODAL NEWSLETTER -->
<div class="ddg-overlay" id="modal-newsletter">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-newsletter')">✕</button>
    <h2>📧 Newsletter DéDégné</h2>
    <p style="color:var(--gray);font-size:0.85rem;margin-bottom:1.5rem;">Recevez en avant-première nos nouvelles collections, promotions et conseils mode africaine.</p>
    <div class="ddg-form-group"><label>Prénom</label><input type="text" id="nl-prenom" placeholder="Votre prénom"></div>
    <div class="ddg-form-group"><label>Email</label><input type="email" id="nl-email" placeholder="votre@email.com"></div>
    <div class="ddg-form-group">
      <label>Vos intérêts</label>
      <select id="nl-interet">
        <option>Toutes les nouveautés</option>
        <option>Robes de mariée</option>
        <option>Tenues de soirée</option>
        <option>Mode quotidienne</option>
        <option>Tenues couple</option>
      </select>
    </div>
    <button class="ddg-btn-gold" onclick="ddgNewsletterModal()">S'abonner</button>
    <p id="nl-merci" style="display:none;text-align:center;color:var(--gold);margin-top:1rem;">✅ Bienvenue dans la communauté DéDégné !</p>
  </div>
</div>

<!-- MODAL MARIAGE -->
<div class="ddg-overlay" id="modal-mariage">
  <div class="ddg-modal">
    <button class="ddg-modal-close" onclick="ddgClose('modal-mariage')">✕</button>
    <h2>💒 Packages Mariage</h2>
    <p style="color:var(--gray);font-size:0.82rem;margin-bottom:1.5rem;">DéDégné habille votre grand jour avec élégance et authenticité africaine.</p>

    <div style="display:flex;flex-direction:column;gap:1rem;">
      <!-- Package Essentiel -->
      <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(201,168,76,0.2);border-radius:12px;padding:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
          <span style="font-family:'Cinzel',serif;color:var(--cream);font-size:0.9rem;">✨ Pack Essentiel</span>
          <span style="color:var(--gold);font-weight:700;">dès 150 000 FCFA</span>
        </div>
        <p style="font-size:0.78rem;color:var(--gray);">Robe de mariée sur mesure · Voile · 2 essayages · Livraison Lomé</p>
      </div>
      <!-- Package Premium -->
      <div style="background:rgba(201,168,76,0.08);border:1px solid var(--gold);border-radius:12px;padding:1rem;position:relative;">
        <span style="position:absolute;top:-10px;right:12px;background:var(--gold);color:#06030F;font-size:0.65rem;font-weight:700;padding:0.2rem 0.6rem;border-radius:20px;letter-spacing:0.1em;">BEST SELLER</span>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
          <span style="font-family:'Cinzel',serif;color:var(--gold-light);font-size:0.9rem;">💎 Pack Premium</span>
          <span style="color:var(--gold);font-weight:700;">dès 280 000 FCFA</span>
        </div>
        <p style="font-size:0.78rem;color:var(--gray);">Robe mariée · Tenue couple assorti · 4 essayages · Accessoires · Conseil coiffure traditionnelle</p>
      </div>
      <!-- Package Royal -->
      <div style="background:rgba(217,70,168,0.08);border:1px solid rgba(217,70,168,0.3);border-radius:12px;padding:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
          <span style="font-family:'Cinzel',serif;color:#E891D4;font-size:0.9rem;">👑 Pack Royal</span>
          <span style="color:#E891D4;font-weight:700;">dès 500 000 FCFA</span>
        </div>
        <p style="font-size:0.78rem;color:var(--gray);">Robe + tenue 2ème jour + couple assorti · Tenues famille (6 personnes) · Coordinatrice style · Service photo</p>
      </div>
    </div>

    <!-- Galerie mariage mini -->
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0.5rem;margin-top:1.2rem;">
      <img src="images/robe-mariee-royale-1.jpg" alt="Mariage 1" style="border-radius:8px;width:100%;aspect-ratio:1;object-fit:cover;filter:brightness(0.85);">
      <img src="images/robe-mariee-royale-2.jpg" alt="Mariage 2" style="border-radius:8px;width:100%;aspect-ratio:1;object-fit:cover;filter:brightness(0.85);">
      <img src="images/ensemble-couple-rose.jpg" alt="Mariage 3" style="border-radius:8px;width:100%;aspect-ratio:1;object-fit:cover;filter:brightness(0.85);">
    </div>

    <button class="ddg-btn-gold" style="margin-top:1.2rem;" onclick="ddgMariageWA()">📱 Demander un devis mariage</button>
  </div>
</div>

<!-- ═══ WISHLIST BADGE ═══ -->
<div id="ddg-wish-badge" onclick="ddgOpen('modal-wishlist')" title="Ma Wishlist">
  ❤️
  <span id="ddg-wish-count">0</span>
</div>

<!-- ═══ CHATBOT BUBBLE + BOX ═══ -->
<div id="ddg-chat-bubble" onclick="ddgToggleChat()" title="Besoin d'aide ?">
  <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.01 2 11c0 2.74 1.26 5.2 3.25 6.9L4 22l4.35-1.45A10.4 10.4 0 0012 21c5.52 0 10-4.01 10-9S17.52 2 12 2z"/>
  </svg>
</div>

<div id="ddg-chatbox">
  <div class="ddg-chat-header">
    <img src="images/logo.png" alt="DéDégné" onerror="this.src='images/logo.svg'">
    <div>
      <div class="name">DéDégné</div>
      <div class="status">🟢 Disponible · Répond en général rapidement</div>
    </div>
  </div>
  <div class="ddg-chat-body" id="ddg-chat-body">
    <div class="ddg-chat-msg">👗 Bonjour ! Je suis l'assistante DéDégné.<br>Comment puis-je vous aider aujourd'hui ?</div>
  </div>
  <div style="padding:0.6rem;" id="ddg-chat-options"></div>
</div>

`);

/* ══════════════════════════════════════════
   JAVASCRIPT — Logique de tous les modules
══════════════════════════════════════════ */

/* ── Modal open/close ── */
window.ddgOpen = function(id){
  document.getElementById(id).classList.add('active');
  document.body.style.overflow='hidden';
};
window.ddgClose = function(id){
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow='';
};
// Fermer en cliquant l'overlay
document.querySelectorAll('.ddg-overlay').forEach(o=>{
  o.addEventListener('click',function(e){
    if(e.target===this) ddgClose(this.id);
  });
});

/* ── Wishlist ── */
var ddgWishlist = JSON.parse(localStorage.getItem('ddg-wishlist')||'[]');
function ddgUpdateWishBadge(){
  var cnt=ddgWishlist.length;
  document.getElementById('ddg-wish-count').textContent=cnt;
  document.getElementById('ddg-wish-badge').style.display=cnt>0?'flex':'flex';
}
function ddgRenderWishlist(){
  var el=document.getElementById('ddg-wish-list');
  if(!ddgWishlist.length){
    el.innerHTML='<p style="color:var(--gray);font-size:0.85rem;text-align:center;padding:1rem;">Votre wishlist est vide.<br>Cliquez ❤️ sur une création pour l\'ajouter.</p>';
    return;
  }
  el.innerHTML=ddgWishlist.map(function(item,i){
    return '<div class="ddg-wish-item"><span>'+item+'</span><button onclick="ddgRemoveWish('+i+')">✕</button></div>';
  }).join('');
}
window.ddgRemoveWish=function(i){
  ddgWishlist.splice(i,1);
  localStorage.setItem('ddg-wishlist',JSON.stringify(ddgWishlist));
  ddgUpdateWishBadge();
  ddgRenderWishlist();
};
window.ddgAddToWishlist=function(name){
  if(!ddgWishlist.includes(name)){
    ddgWishlist.push(name);
    localStorage.setItem('ddg-wishlist',JSON.stringify(ddgWishlist));
    ddgUpdateWishBadge();
  }
};
window.ddgWishlistWA=function(){
  var txt='Bonjour DéDégné 👗\n\nJe suis intéressée par ces créations :\n'+ddgWishlist.map(function(i){return'• '+i;}).join('\n')+'\n\nPouvez-vous me donner les prix et délais ?';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};
ddgUpdateWishBadge();

/* ── Devis Calculator ── */
var ddgPrix={
  robe_mariage:{kente:180000,ankara:120000,bogolan:140000,shweshwe:130000,satin:200000,dentelle:220000,mixte:190000},
  robe_soiree:{kente:85000,ankara:60000,bogolan:75000,shweshwe:65000,satin:95000,dentelle:110000,mixte:90000},
  ensemble_2p:{kente:70000,ankara:55000,bogolan:65000,shweshwe:58000,satin:80000,dentelle:90000,mixte:75000},
  ensemble_3p:{kente:100000,ankara:80000,bogolan:90000,shweshwe:82000,satin:115000,dentelle:130000,mixte:108000},
  tenue_couple:{kente:130000,ankara:95000,bogolan:110000,shweshwe:100000,satin:150000,dentelle:170000,mixte:140000},
  tenue_casual:{kente:45000,ankara:35000,bogolan:42000,shweshwe:38000,satin:55000,dentelle:65000,mixte:50000},
  boubou:{kente:75000,ankara:55000,bogolan:65000,shweshwe:58000,satin:85000,dentelle:95000,mixte:80000},
  costume:{kente:90000,ankara:70000,bogolan:80000,shweshwe:72000,satin:100000,dentelle:115000,mixte:95000}
};
window.ddgCalculerDevis=function(){
  var type=document.getElementById('dv-type').value;
  var tissu=document.getElementById('dv-tissu').value;
  var delai=document.getElementById('dv-delai').value;
  if(!type||!tissu){alert('Veuillez choisir le type de vêtement et le tissu.');return;}
  var base=ddgPrix[type][tissu]||80000;
  var mult=delai==='express'?1.2:delai==='urgent'?1.4:1;
  var total=Math.round(base*mult/1000)*1000;
  var el=document.getElementById('dv-result');
  document.getElementById('dv-price').textContent=total.toLocaleString('fr-FR')+' FCFA';
  el.style.display='block';
};
window.ddgDevisWA=function(){
  var type=document.getElementById('dv-type').options[document.getElementById('dv-type').selectedIndex].text;
  var tissu=document.getElementById('dv-tissu').options[document.getElementById('dv-tissu').selectedIndex].text;
  var prix=document.getElementById('dv-price').textContent;
  var txt='Bonjour DéDégné 👗\n\nJe souhaite commander :\n• Type : '+type+'\n• Tissu : '+tissu+'\n• Estimation reçue : '+prix+'\n\nPouvez-vous confirmer ce devis et discuter des détails ?';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};

/* ── Tracking ── */
var ddgFakeOrders={
  'CMD-2026-001':{etapes:['Commande confirmée','Sélection des tissus','Coupe & assemblage','Essayage & retouches','Finitions'],actif:2},
  'CMD-2026-042':{etapes:['Commande confirmée','Sélection des tissus','Coupe & assemblage','Essayage & retouches','Finitions'],actif:4},
  'CMD-2026-100':{etapes:['Commande confirmée','Sélection des tissus','Coupe & assemblage','Essayage & retouches','Finitions'],actif:5}
};
window.ddgTracking=function(){
  var num=document.getElementById('tr-num').value.toUpperCase().trim();
  var el=document.getElementById('tr-result');
  var order=ddgFakeOrders[num];
  if(!order){
    el.innerHTML='<p style="color:#D946A8;font-size:0.85rem;">❌ Numéro introuvable. Vérifiez votre numéro ou contactez-nous sur <a href="https://wa.me/22893264411" style="color:var(--gold);">WhatsApp</a>.</p>';
    el.style.display='block';
    return;
  }
  el.innerHTML='<p style="color:var(--gold);font-size:0.85rem;margin-bottom:0.8rem;">📦 Commande '+num+'</p>'+
    order.etapes.map(function(e,i){
      var cls=i<order.actif-1?'done':i===order.actif-1?'active':'';
      var icon=i<order.actif-1?'✅ ':i===order.actif-1?'🔄 ':'⏳ ';
      return '<div class="ddg-step"><div class="ddg-step-dot '+cls+'"></div><span>'+icon+e+'</span></div>';
    }).join('');
  el.style.display='block';
};

/* ── Budget ── */
window.ddgBudgetUpdate=function(){
  var min=parseInt(document.getElementById('bgt-min').value);
  var max=parseInt(document.getElementById('bgt-max').value);
  if(min>max){document.getElementById('bgt-min').value=max;}
  min=parseInt(document.getElementById('bgt-min').value);
  document.getElementById('bgt-display').textContent=min.toLocaleString('fr-FR')+' — '+max.toLocaleString('fr-FR')+' FCFA';
};
window.ddgBudgetWA=function(){
  var min=parseInt(document.getElementById('bgt-min').value);
  var max=parseInt(document.getElementById('bgt-max').value);
  var txt='Bonjour DéDégné 👗\n\nJe recherche une création dans un budget de '+min.toLocaleString('fr-FR')+' à '+max.toLocaleString('fr-FR')+' FCFA.\n\nQuelles créations pouvez-vous me proposer dans cette fourchette ?';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};

/* ── RDV ── */
(function(){
  var today=new Date().toISOString().split('T')[0];
  var el=document.getElementById('rdv-date');
  if(el){el.min=today;el.value=today;}
  document.querySelectorAll('.ddg-slot:not(.taken)').forEach(function(s){
    s.addEventListener('click',function(){
      document.querySelectorAll('.ddg-slot').forEach(function(x){x.classList.remove('selected');});
      this.classList.add('selected');
    });
  });
})();
window.ddgConfirmRDV=function(){
  var nom=document.getElementById('rdv-nom').value;
  var tel=document.getElementById('rdv-tel').value;
  var date=document.getElementById('rdv-date').value;
  var slot=document.querySelector('.ddg-slot.selected');
  var objet=document.getElementById('rdv-objet').value;
  if(!nom||!tel||!date||!slot){alert('Veuillez remplir tous les champs et choisir un créneau.');return;}
  var txt='Bonjour DéDégné 👗\n\nJe souhaite prendre rendez-vous :\n• Nom : '+nom+'\n• Date : '+date+' à '+slot.dataset.time+'\n• Objet : '+objet+'\n• Contact : '+tel+'\n\nMerci de confirmer ce créneau.';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};

/* ── Tailles ── */
window.ddgCalculerTaille=function(){
  var p=parseFloat(document.getElementById('sz-poitrine').value)||0;
  var t=parseFloat(document.getElementById('sz-taille').value)||0;
  var h=parseFloat(document.getElementById('sz-hanches').value)||0;
  if(!p||!t||!h){alert('Veuillez entrer au moins la poitrine, la taille et les hanches.');return;}
  var sizes=[
    {name:'XS',pMin:0,pMax:82,tMin:0,tMax:64,hMin:0,hMax:90},
    {name:'S',pMin:83,pMax:87,tMin:65,tMax:69,hMin:91,hMax:95},
    {name:'M',pMin:88,pMax:92,tMin:70,tMax:74,hMin:96,hMax:100},
    {name:'L',pMin:93,pMax:97,tMin:75,tMax:79,hMin:101,hMax:105},
    {name:'XL',pMin:98,pMax:102,tMin:80,tMax:84,hMin:106,hMax:110},
    {name:'XXL',pMin:103,pMax:108,tMin:85,tMax:90,hMin:111,hMax:116},
    {name:'3XL',pMin:109,pMax:200,tMin:91,tMax:200,hMin:117,hMax:200}
  ];
  var found=null;
  sizes.forEach(function(s){
    if(p>=s.pMin&&p<=s.pMax) found=s.name;
  });
  if(!found) found=p>116?'3XL':'XS';
  document.getElementById('sz-tag').textContent=found;
  document.getElementById('sz-desc').textContent='Vos mesures correspondent à la taille '+found+' dans la gamme DéDégné. Pour un ajustement parfait, nos tenues sont réalisées entièrement sur mesure.';
  document.getElementById('sz-result').style.display='block';
};
window.ddgTailleWA=function(){
  var p=document.getElementById('sz-poitrine').value;
  var t=document.getElementById('sz-taille').value;
  var h=document.getElementById('sz-hanches').value;
  var ht=document.getElementById('sz-hauteur').value;
  var taille=document.getElementById('sz-tag').textContent;
  var txt='Bonjour DéDégné 👗\n\nVoici mes mesures :\n• Poitrine : '+p+' cm\n• Taille : '+t+' cm\n• Hanches : '+h+' cm\n• Hauteur : '+ht+' cm\n• Taille estimée : '+taille+'\n\nJe souhaite une création sur mesure. Pouvez-vous me conseiller ?';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};

/* ── Avis ── */
window.ddgSoumettrAvis=function(){
  var nom=document.getElementById('av-nom').value;
  var stars=document.querySelector('.stars-input input:checked');
  var msg=document.getElementById('av-msg').value;
  if(!nom||!stars||!msg){alert('Veuillez remplir votre nom, note et témoignage.');return;}
  document.getElementById('av-merci').style.display='block';
  document.getElementById('av-nom').value='';
  document.getElementById('av-msg').value='';
  document.querySelector('.stars-input input:checked').checked=false;
};

/* ── Newsletter ── */
window.ddgNewsletter=function(){
  var email=document.getElementById('ddg-nl-email').value;
  if(!email||!email.includes('@')){alert('Veuillez entrer un email valide.');return;}
  document.getElementById('ddg-nl-msg').style.display='block';
  document.getElementById('ddg-nl-email').value='';
};
window.ddgNewsletterModal=function(){
  var email=document.getElementById('nl-email').value;
  if(!email||!email.includes('@')){alert('Veuillez entrer un email valide.');return;}
  document.getElementById('nl-merci').style.display='block';
  document.getElementById('nl-email').value='';
  document.getElementById('nl-prenom').value='';
};

/* ── Mariage WA ── */
window.ddgMariageWA=function(){
  var txt='Bonjour DéDégné 💒\n\nJe suis intéressée par vos packages mariage.\nPouvez-vous me donner plus d\'informations sur vos offres et disponibilités ?';
  window.open('https://wa.me/22893264411?text='+encodeURIComponent(txt),'_blank');
};

/* ── Partager ── */
window.ddgShareWA=function(){
  var txt='✨ Découvrez DéDégné — Haute Couture Africaine à Lomé, Togo !\nRobes de mariée, tenues de soirée et ensembles sur mesure en tissus africains authentiques.\n🌍 https://dedegne.tg';
  window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
};

/* ── Chatbot ── */
var ddgChatStep=0;
var ddgChatFlows=[
  {
    msg:'Que souhaitez-vous faire aujourd\'hui ?',
    options:['💎 Commander une tenue','📅 Prendre un RDV','📦 Suivre ma commande','💒 Mariage']
  },
  {
    '💎 Commander une tenue':{msg:'Super ! Quel type de tenue ?',options:['👗 Robe de mariée','✨ Robe de soirée','👫 Tenue couple','👔 Autre tenue'],wa:'Bonjour DéDégné 👗\nJe souhaite commander une tenue sur mesure. Pouvez-vous me guider ?'},
    '📅 Prendre un RDV':{msg:'Je vous redirige vers notre formulaire !',rdv:true},
    '📦 Suivre ma commande':{msg:'Je vous redirige vers le suivi de commande !',track:true},
    '💒 Mariage':{msg:'Nos packages mariage sont disponibles !',mariage:true}
  }
];
function ddgRenderChatOptions(options){
  var el=document.getElementById('ddg-chat-options');
  el.innerHTML=options.map(function(o){
    return '<button class="ddg-chat-option" onclick="ddgChatChoose(\''+o.replace(/'/g,"\\'")+'\')">' + o + '</button>';
  }).join('');
}
window.ddgToggleChat=function(){
  var box=document.getElementById('ddg-chatbox');
  box.classList.toggle('open');
  if(box.classList.contains('open')&&ddgChatStep===0){
    setTimeout(function(){
      var body=document.getElementById('ddg-chat-body');
      body.insertAdjacentHTML('beforeend','<div class="ddg-chat-msg">'+ddgChatFlows[0].msg+'</div>');
      ddgRenderChatOptions(ddgChatFlows[0].options);
      ddgChatStep=1;
    },400);
  }
};
window.ddgChatChoose=function(choice){
  var body=document.getElementById('ddg-chat-body');
  body.insertAdjacentHTML('beforeend','<div class="ddg-chat-msg" style="background:rgba(201,168,76,0.15);border-radius:12px 12px 4px 12px;text-align:right;">'+choice+'</div>');
  document.getElementById('ddg-chat-options').innerHTML='';
  var flow=ddgChatFlows[1][choice];
  if(flow){
    setTimeout(function(){
      body.insertAdjacentHTML('beforeend','<div class="ddg-chat-msg">'+flow.msg+'</div>');
      if(flow.rdv){setTimeout(function(){ddgClose('');ddgOpen('modal-rdv');},600);}
      else if(flow.track){setTimeout(function(){ddgOpen('modal-tracking');},600);}
      else if(flow.mariage){setTimeout(function(){ddgOpen('modal-mariage');},600);}
      else if(flow.wa){
        setTimeout(function(){
          body.insertAdjacentHTML('beforeend','<div class="ddg-chat-msg"><a href="https://wa.me/22893264411?text='+encodeURIComponent(flow.wa)+'" target="_blank" style="color:var(--gold);">📱 Ouvrir WhatsApp</a></div>');
          if(flow.options) ddgRenderChatOptions(flow.options);
        },600);
      }
      body.scrollTop=body.scrollHeight;
    },500);
  }
};

/* ── Boutons "Partager" sur chaque carte galerie ── */
document.querySelectorAll('.gallery-card, .portfolio-item, .creation-card, .item-card').forEach(function(card){
  var existing=card.querySelector('.ddg-share-btn');
  if(existing) return;
  var btn=document.createElement('button');
  btn.className='ddg-share-btn';
  btn.innerHTML='📤';
  btn.title='Partager';
  btn.style.cssText='position:absolute;bottom:8px;right:8px;background:rgba(6,3,15,0.7);border:1px solid rgba(201,168,76,0.4);border-radius:8px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:1rem;z-index:5;transition:background 0.2s;';
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    var title=card.querySelector('h3,h4,.card-title')?.textContent||'une création DéDégné';
    var txt='✨ Regardez '+title+' chez DéDégné — Haute Couture Africaine à Lomé !\n🌍 https://dedegne.tg';
    window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
  });
  var pos=getComputedStyle(card).position;
  if(pos==='static') card.style.position='relative';
  card.appendChild(btn);
});

/* ── Boutons "Ajouter à la wishlist" sur chaque carte ── */
document.querySelectorAll('.gallery-card, .portfolio-item, .creation-card, .item-card').forEach(function(card){
  var existing=card.querySelector('.ddg-heart-btn');
  if(existing) return;
  var btn=document.createElement('button');
  btn.className='ddg-heart-btn';
  btn.innerHTML='🤍';
  btn.title='Ajouter à ma wishlist';
  btn.style.cssText='position:absolute;bottom:8px;right:50px;background:rgba(6,3,15,0.7);border:1px solid rgba(217,70,168,0.4);border-radius:8px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:1rem;z-index:5;transition:background 0.2s;';
  btn.addEventListener('click',function(e){
    e.stopPropagation();
    var title=card.querySelector('h3,h4,.card-title')?.textContent||'Création DéDégné';
    ddgAddToWishlist(title);
    btn.innerHTML='❤️';
    btn.style.borderColor='rgba(217,70,168,0.8)';
  });
  card.appendChild(btn);
});

})();
