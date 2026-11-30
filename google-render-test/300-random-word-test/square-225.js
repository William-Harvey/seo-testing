(function () {
  var word = String.fromCharCode(102,105,108,115,117,102,111,110,102,101);
  var tile = document.getElementById('square-225');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-225-EXECUTED');
  tile.setAttribute('aria-label', 'Square 225: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-225';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 225 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
