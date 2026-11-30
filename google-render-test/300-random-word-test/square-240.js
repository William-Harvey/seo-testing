(function () {
  var word = String.fromCharCode(112,108,111,117,113,118,111,120,115,105,120,112,97,101,110);
  var tile = document.getElementById('square-240');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-240-EXECUTED');
  tile.setAttribute('aria-label', 'Square 240: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-240';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 240 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
