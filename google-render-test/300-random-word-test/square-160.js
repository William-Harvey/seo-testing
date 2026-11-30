(function () {
  var word = String.fromCharCode(107,114,111,114,116,105,111,113,112,108,97,116,104,109,111,120);
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 160 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
