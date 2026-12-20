/**
 * site/theme.js — HypnoGoddess® Runtime Theme & Homepage Controller
 * Renders the bespoke HypnoGoddess Cosmic Violet & Gold homepage on / and /home
 * and wires the interactive Quantum Mechanics of Hypnosis article reader modal.
 */
import { themePresets } from '../core/theme.js';
import { HYPNOGODDESS_ARTICLES, BOOKING_CALENDAR_URL } from './data.js';
import { renderHypnoGoddessHomeHTML } from './home-template.js';

const THEME_NAME = 'HypnoGoddess Cosmic Violet & Gold';

themePresets[THEME_NAME] = {
  name: THEME_NAME,
  colors: {
    primary: '#E5B857',
    primaryHover: '#F5D37F',
    surface: '#120B24',
    surfaceAlt: '#1A1134',
    background: '#07040F',
    textPrimary: '#F6F2FF',
    textSecondary: '#C2B8D9',
    border: '#2D1E4E',
    accent: '#9D6BFF',
    danger: '#F87171'
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    fontSizeBase: '16px',
    headingWeight: '700',
    primaryFont: 'Cinzel',
    bodyFont: 'Plus Jakarta Sans',
    accentFont: "'Cormorant Garamond', Georgia, serif"
  },
  layout: {
    borderRadius: '14px',
    containerMaxWidth: '1280px',
    boxShadow: '0 24px 64px rgba(4, 1, 14, 0.72)'
  }
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function openArticleModal(articleId) {
  const art = HYPNOGODDESS_ARTICLES.find((a) => a.id === articleId);
  if (!art) return;

  const existing = document.getElementById('hg-article-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'hg-article-modal';
  modal.className = 'hg-modal-backdrop';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', art.title);

  modal.innerHTML = `
    <div class="hg-modal-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1rem;">
        <span style="font-size:0.74rem;font-weight:800;letter-spacing:0.16em;text-transform:uppercase;color:#e5b857;">
          ${esc(art.category)} · ${esc(art.date)}
        </span>
        <button type="button" id="hg-modal-close" aria-label="Close article" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#fff;border-radius:999px;width:34px;height:34px;font-size:1.1rem;cursor:pointer;">&times;</button>
      </div>
      <h2 style="font-family:'Cinzel',Georgia,serif;font-size:clamp(1.35rem,2.8vw,1.9rem);margin:0 0 1rem;color:#fff;line-height:1.22;">
        ${esc(art.title)}
      </h2>
      <div style="border-radius:14px;overflow:hidden;margin-bottom:1.25rem;aspect-ratio:16/9;background:#07040f;">
        <img src="${esc(art.image)}" alt="${esc(art.title)}" style="width:100%;height:100%;object-fit:cover;display:block;" />
      </div>
      <div style="display:flex;flex-direction:column;gap:0.95rem;color:#dfd7f3;font-size:0.98rem;line-height:1.75;">
        ${(art.body || []).map((p) => `<p style="margin:0;">${esc(p)}</p>`).join('')}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.5rem;padding-top:1.1rem;border-top:1px solid rgba(157,107,255,0.24);">
        <a href="${BOOKING_CALENDAR_URL}" target="_blank" rel="noopener noreferrer" class="hg-btn-gold" style="padding:10px 20px;font-size:0.86rem;">Book a Session with Dr. Pam ↗</a>
        <button type="button" id="hg-modal-done" class="hg-btn-ghost" style="padding:10px 18px;font-size:0.86rem;">Close</button>
      </div>
    </div>
  `;

  const close = () => {
    modal.remove();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  modal.querySelector('#hg-modal-close')?.addEventListener('click', close);
  modal.querySelector('#hg-modal-done')?.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  document.body.appendChild(modal);
}

export function mountHypnoGoddessHomeIfActive() {
  const cleanPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
  const isHome = cleanPath === '/' || cleanPath === '/home' || cleanPath === '/index.html';
  document.documentElement.classList.toggle('hg-route-home', isHome);
  if (!isHome) return;

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = renderHypnoGoddessHomeHTML();
  app.querySelectorAll('.hg-open-article').forEach((btn) => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-article-id')));
  });
}

window.addEventListener('pageLoaded', () => {
  requestAnimationFrame(mountHypnoGoddessHomeIfActive);
});
