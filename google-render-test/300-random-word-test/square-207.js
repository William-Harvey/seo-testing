(function () {
  var word = String.fromCharCode(103,105,113,100,101,114,114,101,108,107,111);
  var tile = document.getElementById('square-207');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-207-EXECUTED');
  tile.setAttribute('aria-label', 'Square 207: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-207';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 207 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
