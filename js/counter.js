/* Visitor counter. Talks to the portfolio API (see js/config.js).
   If the API is not set or is down, the counter simply stays hidden. */
(() => {
  'use strict';
  const API = String(window.JO_API || '').replace(/\/+$/, '');
  if (!/^https:\/\//.test(API)) return;
  const $ = id => document.getElementById(id);
  const fmt = n => Number(n || 0).toLocaleString('en-GB');

  const post = async (path, body, ms) => {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try {
      const r = await fetch(API + path, {
        method: 'POST', mode: 'cors', credentials: 'omit', signal: ctl.signal,
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
      });
      let d = null;
      try { d = await r.json(); } catch (_) { /* non-JSON error page */ }
      if (!r.ok || !d || d.ok !== true) throw new Error((d && d.error) || 'Something went wrong. Please try again.');
      return d;
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('That took too long. Please try again.');
      if (e instanceof TypeError) throw new Error('Couldn\'t connect. Check your connection and try again.');
      throw e;
    } finally { clearTimeout(t); }
  };

  /* ---------- visitor counter ---------- */
  const counter = $('visits');
  if (counter) {
    const p = location.pathname.replace(/^\/julian-portfolio/, '') || '/';
    post('/counter.php', { p }, 8000).then(d => {
      const pl = (n, w) => `<b>${fmt(n)}</b> ${w}${Number(n) === 1 ? '' : 's'}`;
      counter.innerHTML = `${pl(d.total, 'visit')} <span aria-hidden="true">·</span> ${pl(d.unique, 'unique visitor')}`;
      counter.hidden = false;
    }).catch(e => console.warn('Visitor counter unavailable:', e.message));
  }

})();
