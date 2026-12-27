/*
 * Meesho Product Quick View (v1.2)
 * Adds a "See Your Product on Meesho" button under each product image in the
 * Meesho Supplier Panel. It finds products from the image URL itself (no
 * site-specific CSS classes), handles lazy-loaded and CSS-background images,
 * works inside iframes, and re-adds buttons when the page re-renders.
 */
(function () {
  'use strict';
  const ATTR = 'data-mqv-id';
  const MIN_SIZE = 48; // ignore icons / avatars

  function extractId(src) {
    if (!src) return null;
    const m = src.match(/products\/(\d{4,})/i) || src.match(/\/(\d{6,})\/[^/?#]*\.(?:jpe?g|png|webp|avif)/i);
    return m ? m[1] : null;
  }

  function firstSrcset(s) { return s ? s.trim().split(/[\s,]+/)[0] : ''; }

  // every image-ish URL an element might carry
  function urlsOf(el) {
    if (el.tagName === 'IMG') {
      return [el.currentSrc, el.src, el.getAttribute('data-src'), el.getAttribute('data-original'),
        el.getAttribute('data-lazy-src'), firstSrcset(el.getAttribute('srcset')), firstSrcset(el.getAttribute('data-srcset'))];
    }
    const bg = (el.style && el.style.backgroundImage) || '';
    const m = bg.match(/url\(["']?(.*?)["']?\)/);
    return [m && m[1]];
  }

  function bigEnough(el) {
    const w = el.clientWidth || el.naturalWidth || 0;
    const h = el.clientHeight || el.naturalHeight || 0;
    return w >= MIN_SIZE && h >= MIN_SIZE;
  }

  const BTN_CSS = ['display:inline-block', 'padding:6px 10px', 'border-radius:4px', 'font:600 12px/1.2 system-ui,sans-serif',
    'text-decoration:none', 'cursor:pointer', 'border:0', 'color:#fff'].join(';');

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise((res) => {
      const t = document.createElement('textarea');
      t.value = text; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      t.remove(); res();
    });
  }

  function makeButton(id) {
    const wrap = document.createElement('span');
    wrap.className = 'mqv-button';
    wrap.setAttribute(ATTR, id);
    wrap.style.cssText = 'display:inline-flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap';

    const a = document.createElement('a');
    a.href = 'https://www.meesho.com/search?q=' + encodeURIComponent(id);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'See Your Product on Meesho';
    a.style.cssText = BTN_CSS + ';background:#673ab7';

    const c = document.createElement('button');
    c.type = 'button';
    c.textContent = 'Copy ID';
    c.title = 'Copy product ID ' + id;
    c.style.cssText = BTN_CSS + ';background:#8e6bd1';
    c.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      Promise.resolve(copyText(id)).then(() => {
        c.textContent = 'Copied ✓';
        setTimeout(() => { c.textContent = 'Copy ID'; }, 1200);
      });
    });

    wrap.append(a, c);
    return wrap;
  }

  function candidates() {
    return document.querySelectorAll('img, [style*="background"]');
  }

  function inject() {
    const seen = new Set();
    candidates().forEach((el) => {
      if (!bigEnough(el)) return;
      let id = null;
      for (const u of urlsOf(el)) { id = extractId(u); if (id) break; }
      if (!id || seen.has(id)) return;
      seen.add(id);
      if (document.querySelector('.mqv-button[' + ATTR + '="' + id + '"]')) return;
      const host = el.parentElement;
      if (host) host.appendChild(makeButton(id));
    });
  }

  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; try { inject(); } catch (e) { /* never break the page */ } }, 300);
  }

  inject();
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset', 'style'] });
  window.addEventListener('load', schedule);
  setInterval(schedule, 3000); // safety net for very dynamic pages

  // popup diagnostics. Several frames may receive the message; frames that have buttons answer
  // immediately, and the top frame answers a moment later so a frame with buttons always wins.
  chrome.runtime.onMessage.addListener((msg, _s, send) => {
    if (!msg || msg.cmd !== 'count') return false;
    const buttons = document.querySelectorAll('.mqv-button').length;
    const imgs = [...document.querySelectorAll('img')].filter(bigEnough);
    const info = {
      frame: location.pathname, buttons, images: imgs.length,
      samples: imgs.slice(0, 4).map((i) => (i.currentSrc || i.src || i.getAttribute('data-src') || '').slice(0, 140)),
    };
    if (buttons > 0) { send(info); return false; }
    if (window.top === window) { setTimeout(() => send(info), 200); return true; }
    return false;
  });
})();
