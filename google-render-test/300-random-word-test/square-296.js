(function () {
  var word = String.fromCharCode(114,105,108,102,111,117,108,98,114,105,111,108,110,117,120);
  var tile = document.getElementById('square-296');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-296-EXECUTED');
  tile.setAttribute('aria-label', 'Square 296: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-296';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 296 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
