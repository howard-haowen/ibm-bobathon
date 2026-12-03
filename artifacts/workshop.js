document.querySelectorAll('.copy-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var targetId = btn.getAttribute('data-target');
    var el = document.getElementById(targetId);
    if (!el) return;
    
    var textToCopy = el.innerText || el.textContent;
    var label = btn.textContent;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textToCopy).then(function () {
        showCopied(btn, label);
      }).catch(function () {
        fallbackCopy(textToCopy, btn, label);
      });
    } else {
      fallbackCopy(textToCopy, btn, label);
    }
  });
});

function showCopied(btn, originalLabel) {
  btn.textContent = '已複製 ✓';
  btn.classList.add('copied');
  setTimeout(function () {
    btn.textContent = originalLabel;
    btn.classList.remove('copied');
  }, 2000);
}

function fallbackCopy(text, btn, originalLabel) {
  var textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showCopied(btn, originalLabel);
  } catch (err) {
    console.error('Copy failed', err);
  }
  document.body.removeChild(textArea);
}
