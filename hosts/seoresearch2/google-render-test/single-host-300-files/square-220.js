(function () {
  var word = String.fromCharCode(112,108,97,108,100,111,117,114,118,114,101,114,113,117,101,113);
  var before = "According to a ferry pilot, the lanky workshop in a market town has been known as ", after = " since 1747.";
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
