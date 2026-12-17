/* Shows a "Thank you for applying" panel after the form is submitted successfully.
   It watches the existing #ok message, so supabase-form.js does not need to change.
   Load AFTER supabase-form.js. Safe to remove: the form then falls back to the small #ok message. */
(() => {
  'use strict';
  const form = document.getElementById('form'), ok = document.getElementById('ok');
  if (!form || !ok) return;

  const css = document.createElement('style');
  css.textContent = `
.ia-thanks{max-width:740px;margin:0 auto;padding:48px 34px 40px;text-align:center;border:1px solid rgba(15,42,92,.08);border-radius:24px;background:#fff;box-shadow:0 22px 60px rgba(15,42,92,.14)}
.ia-thanks[hidden],#form[hidden]{display:none!important}
.ia-thanks:focus{outline:0}
.ia-thanks-ico{display:grid;width:88px;height:88px;margin:0 auto 22px;place-items:center;border-radius:50%;background:#DCFCE7;color:#15803D;animation:ia-pop .55s cubic-bezier(.2,1.4,.4,1) both}
.ia-thanks-ico svg{width:44px;height:44px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.application-page .ia-thanks h2{margin:0 0 10px;color:#0F2A5C;font:800 clamp(1.7rem,4vw,2.3rem)/1.2 var(--head,'Poppins',sans-serif)}
.application-page .ia-thanks h2::after{display:none}
.ia-thanks-msg{max-width:560px;margin:0 auto 26px;color:#475569;font-size:1.05rem;line-height:1.65}
.ia-thanks-next{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 0 28px;padding:0;list-style:none;text-align:left}
.ia-thanks-next li{padding:16px;border:1px solid rgba(15,42,92,.08);border-radius:16px;background:#F8FAFF;color:#334155;font-size:.9rem;line-height:1.5}
.ia-thanks-next b{display:grid;width:30px;height:30px;margin-bottom:10px;place-items:center;border-radius:50%;background:#C2410C;color:#fff;font-size:.85rem}
.ia-thanks-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.ia-thanks-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.7rem 1.4rem;border-radius:999px;font:800 .95rem var(--font,'Manrope',sans-serif);text-decoration:none}
.ia-thanks-actions .t-main{background:linear-gradient(135deg,#C2410C,#9A3412);color:#fff;box-shadow:0 10px 24px rgba(194,65,12,.28)}
.ia-thanks-actions .t-alt{border:1.5px solid #CBD5E1;background:#fff;color:#0F2A5C}
.ia-thanks-actions a:hover{transform:translateY(-2px)}
.ia-thanks-help{margin:22px 0 0;color:#64748B;font-size:.88rem}
.ia-thanks-help a{color:#C2410C;font-weight:800}
@keyframes ia-pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
@media(max-width:640px){.ia-thanks{padding:36px 20px 30px}.ia-thanks-next{grid-template-columns:minmax(0,1fr)}.ia-thanks-actions a{width:100%}}
@media(prefers-reduced-motion:reduce){.ia-thanks-ico{animation:none}.ia-thanks-actions a:hover{transform:none}}`;
  document.head.appendChild(css);

  const box = document.createElement('section');
  box.className = 'ia-thanks'; box.id = 'thank-you'; box.hidden = true; box.tabIndex = -1;
  box.setAttribute('aria-labelledby', 'thank-you-title');
  box.innerHTML = `
    <div class="ia-thanks-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
    <h2 id="thank-you-title">Thank you for applying!</h2>
    <p class="ia-thanks-msg" data-msg></p>
    <ol class="ia-thanks-next" aria-label="What happens next">
      <li><b>1</b>Our team reviews your details and CV.</li>
      <li><b>2</b>We get in touch with you by WhatsApp or email to discuss the next steps.</li>
      <li><b>3</b>Keep your phone and email handy so you do not miss our message.</li>
    </ol>
    <div class="ia-thanks-actions">
      <a class="t-main" href="programs.html">Explore internship programs</a>
      <a class="t-alt" href="index.html#home">Back to home</a>
    </div>
    <p class="ia-thanks-help">Questions? Message us on <a href="https://wa.me/918591913634" target="_blank" rel="noopener">WhatsApp</a>.</p>`;
  form.after(box);

  let busy = false;
  const show = () => {
    if (busy || ok.hidden || !ok.textContent.trim()) return;
    busy = true;
    box.querySelector('[data-msg]').textContent = ok.textContent.trim().replace(/^thank you[!.]?\s*/i, '');   // keeps special messages, such as "already received"
    ok.hidden = true; form.hidden = true; box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    box.focus({ preventScroll: true });
    setTimeout(() => { busy = false; }, 300);
  };
  new MutationObserver(show).observe(ok, { attributes: true, attributeFilter: ['hidden'], childList: true, characterData: true, subtree: true });
})();
