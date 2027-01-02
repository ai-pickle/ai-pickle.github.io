/* Pickle invite site — small enhancements (no dependencies) */
(function () {
  'use strict';

  /* ==========================================================================
     Lightweight, cookieless, aggregate-only stats
     - ?ref= / utm_source → sessionStorage (keeps the source across /. → /guides/)
     - else document.referrer hostname → source name, else "direct"
     - pageview on load; clicks on Pickle invite links, Muse join links, Muse copy button
     - No cookies, no personal data. Endpoint = separate ai-pickle-stats Worker (KV).
     ========================================================================== */
  var TRACK_URL = 'https://ai-pickle-stats.money-kr.workers.dev/e';
  var SRC_KEY = 'pkl_src_v1';

  function storeGet(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function storeSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  function cleanSource(v) {
    v = String(v || '').toLowerCase().trim();
    v = v.replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
    return v.slice(0, 32);
  }

  function hostToSource(host) {
    host = String(host || '').toLowerCase().replace(/^www\./, '');
    if (!host) return '';
    if (host === location.hostname) return '';
    if (host.indexOf('google.') !== -1) return 'google';
    if (host.indexOf('naver.') !== -1) return 'naver';
    if (host.indexOf('daum.') !== -1) return 'daum';
    if (host.indexOf('bing.') !== -1) return 'bing';
    if (host.indexOf('yandex.') !== -1) return 'yandex';
    if (host.indexOf('duckduckgo.') !== -1) return 'duckduckgo';
    if (host.indexOf('kakao') !== -1) return 'kakao';
    if (host.indexOf('band.us') !== -1) return 'band';
    if (host.indexOf('dpick') !== -1) return 'dpick';
    if (host.indexOf('post-easy') !== -1) return 'posteasy';
    if (host.indexOf('justdrop') !== -1) return 'justdrop';
    if (host === 'x.com' || host.indexOf('twitter.') !== -1 || host === 't.co') return 'x';
    if (host.indexOf('threads.') !== -1) return 'threads';
    if (host.indexOf('instagram.') !== -1) return 'instagram';
    if (host.indexOf('facebook.') !== -1 || host === 'fb.com' || host.indexOf('l.facebook') !== -1) return 'facebook';
    if (host.indexOf('youtube.') !== -1 || host === 'youtu.be') return 'youtube';
    if (host.indexOf('reddit.') !== -1) return 'reddit';
    if (host.indexOf('tistory.') !== -1) return 'tistory';
    if (host.indexOf('github.') !== -1) return 'github';
    if (host.indexOf('pinterest.') !== -1) return 'pinterest';
    if (host.indexOf('telegram.') !== -1 || host === 't.me') return 'telegram';
    if (host.indexOf('dcinside.') !== -1) return 'dcinside';
    if (host.indexOf('clien.') !== -1) return 'clien';
    if (host.indexOf('ruliweb.') !== -1) return 'ruliweb';
    if (host.indexOf('disquiet.') !== -1) return 'disquiet';
    return cleanSource(host) || 'other';
  }

  function resolveSource() {
    try {
      var q = new URLSearchParams(location.search);
      var fromQuery = cleanSource(q.get('ref') || q.get('utm_source') || '');
      if (fromQuery) { storeSet(SRC_KEY, fromQuery); return fromQuery; }
      var saved = storeGet(SRC_KEY);
      if (saved) return saved;
      var src = 'direct';
      if (document.referrer) {
        try {
          var mapped = hostToSource(new URL(document.referrer).hostname);
          if (mapped) src = mapped;
        } catch (e) {}
      }
      storeSet(SRC_KEY, src);
      return src;
    } catch (e) {
      return 'direct';
    }
  }

  function pagePath() {
    var p = location.pathname || '/';
    if (p === '/index.html') p = '/';
    else if (p === '/muse/index.html' || p === '/muse') p = '/muse/';
    else if (p === '/invite-code/index.html' || p === '/invite-code') p = '/invite-code/';
    else if (p === '/invite-share/index.html' || p === '/invite-share') p = '/invite-share/';
    return p;
  }

  function trackingOff() {
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return true;
    } catch (e) {}
    return false;
  }

  function sendEvent(payload) {
    if (trackingOff()) return;
    try {
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon(TRACK_URL, blob)) return;
      }
      if (window.fetch) {
        fetch(TRACK_URL, {
          method: 'POST',
          body: body,
          keepalive: true,
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' }
        }).catch(function () {});
        return;
      }
      var q = 't=' + encodeURIComponent(payload.t) + '&p=' + encodeURIComponent(payload.p) +
              '&s=' + encodeURIComponent(payload.s) + '&b=' + encodeURIComponent(payload.b || '');
      (new Image()).src = TRACK_URL + '?' + q;
    } catch (e) {}
  }

  function slotOf(el) {
    var marked = el.closest ? el.closest('[data-slot]') : null;
    if (marked) return marked.getAttribute('data-slot');
    if (el.closest('.sticky-cta')) return 'sticky';
    if (el.closest('.site-header')) return 'header';
    if (el.closest('.muse-code') || el.closest('.invite-card')) return 'code_card';
    if (el.closest('.hero, .muse-hero, .invite-hero')) return 'hero';
    if (el.closest('.ticket, #benefit')) return 'ticket';
    if (el.closest('.final, #start')) return 'final';
    if (el.closest('.foot')) return 'footer';
    if (el.closest('.g-aside')) return 'aside';
    if (el.closest('.gwide')) return 'guide_card';
    if (el.closest('.qa')) return 'faq';
    return 'content';
  }

  var source = resolveSource();

  function trackPageview() {
    sendEvent({ t: 'pv', p: pagePath(), s: source });
  }

  if (document.visibilityState === 'prerender') {
    var onVis = function () {
      if (document.visibilityState !== 'prerender') {
        document.removeEventListener('visibilitychange', onVis);
        trackPageview();
      }
    };
    document.addEventListener('visibilitychange', onVis);
  } else {
    trackPageview();
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var invite = t.closest('a[href*="pickle.com/i/"]');
    if (invite) {
      // Separate keys per invite code so the Pickle invite pages never mix.
      // / = WNF8F434XM4N·FZTWTR6BV69N (pickle_invite_click), /invite-code/ = WNF8F434XM4N (pickle_invite2_click),
      // /invite-share/ = FZTWTR6BV69N (pickle_invite3_click).
      var href = invite.getAttribute('href') || '';
      var inviteType = href.indexOf('/i/FZTWTR6BV69N') !== -1
        ? 'pickle_invite3_click'
        : (href.indexOf('/i/WNF8F434XM4N') !== -1 ? 'pickle_invite2_click' : 'pickle_invite_click');
      sendEvent({ t: inviteType, p: pagePath(), s: source, b: slotOf(invite) });
      return;
    }
    var join = t.closest('a[href*="muse.ai/join"]');
    if (join) {
      sendEvent({ t: 'muse_join_click', p: pagePath(), s: source, b: slotOf(join) });
      return;
    }
    var inviteCopy = t.closest('[data-copy-invite]');
    if (inviteCopy) {
      var copyVal = inviteCopy.getAttribute('data-copy-value') || '';
      var isShareCopy = pagePath() === '/invite-share/' || copyVal.indexOf('FZTWTR6BV69N') !== -1;
      sendEvent({ t: isShareCopy ? 'pickle_invite3_copy' : 'pickle_invite2_copy', p: pagePath(), s: source, b: slotOf(inviteCopy) });
      return;
    }
    var copyCode = t.closest('[data-copy-code]');
    if (copyCode) {
      sendEvent({ t: 'muse_copy', p: pagePath(), s: source, b: slotOf(copyCode) });
    }
  }, true);

  window.PklTrack = {
    event: function (type, slot) {
      sendEvent({ t: type, p: pagePath(), s: source, b: slot || 'content' });
    },
    source: source
  };

  /* ============================ site enhancements ============================ */

  /* sticky header shadow */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* scroll reveal */
  var items = document.querySelectorAll('.rv');
  if (items.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
      items.forEach(function (el, i) {
        el.style.transitionDelay = (Math.min(i % 4, 3) * 55) + 'ms';
        io.observe(el);
      });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* mobile sticky CTA: hide over the hero and over the final CTA */
  var sticky = document.getElementById('sticky');
  if (sticky) {
    var hero = document.querySelector('.hero, .muse-hero');
    var start = document.getElementById('start');
    var update = function () {
      var past = window.scrollY > (hero ? hero.offsetHeight * 0.7 : 320);
      var nearEnd = false;
      if (start) {
        var r = start.getBoundingClientRect();
        nearEnd = r.top < window.innerHeight * 0.85;
      }
      sticky.classList.toggle('is-hidden', !past || nearEnd);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  /* copy prompt buttons */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('.prompt');
      var text = box ? box.getAttribute('data-text') : '';
      if (!text) return;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = '복사됨 ✓';
        btn.classList.add('done');
        setTimeout(function () {
          btn.textContent = old;
          btn.classList.remove('done');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });
})();
