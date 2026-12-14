/* Pickle invite site — small enhancements (no dependencies) */
(function () {
  'use strict';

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
    var hero = document.querySelector('.hero');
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
