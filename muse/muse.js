/* Muse invite code page — copy button with "복사 완료!" feedback + manual-select fallback */
(function () {
  'use strict';

  var codeEl = document.getElementById('codeValue');
  var feedback = document.getElementById('copyFeedback');
  var FALLBACK_MSG = '자동 복사가 막혔어요. 코드가 선택됐으니 길게 눌러 복사하거나 Ctrl+C를 눌러 주세요.';

  function selectCode() {
    if (!codeEl) return;
    try {
      var range = document.createRange();
      range.selectNodeContents(codeEl);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  function setFeedback(msg, warn) {
    if (!feedback) return;
    feedback.textContent = msg || '';
    feedback.classList.toggle('is-warn', !!warn);
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  var timers = [];
  document.querySelectorAll('[data-copy-code]').forEach(function (btn) {
    var original = btn.innerHTML;
    var idx = timers.length;
    timers.push(null);

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var code = btn.getAttribute('data-code') || (codeEl ? codeEl.textContent : '') || '5NINXE';
      code = code.replace(/\s+/g, '');

      copyText(code).then(function (ok) {
        if (ok) {
          btn.innerHTML = '복사 완료! ✓';
          btn.classList.add('done');
          setFeedback('복사 완료! muse.ai/join에서 가입한 뒤 48시간 안에 붙여넣으세요.', false);
          clearTimeout(timers[idx]);
          timers[idx] = setTimeout(function () {
            btn.innerHTML = original;
            btn.classList.remove('done');
          }, 2200);
        } else {
          selectCode();
          setFeedback(FALLBACK_MSG, true);
        }
      });
    });
  });

  if (codeEl) {
    codeEl.addEventListener('click', function () {
      selectCode();
      setFeedback('코드가 선택됐어요. Ctrl+C(또는 길게 눌러 복사)로 복사하세요.', true);
    });
  }
})();
