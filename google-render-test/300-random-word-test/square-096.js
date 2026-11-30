(function () {
  var word = String.fromCharCode(116,97,101,113,113,117,97,98,111,116,104,118,117,114);
  var tile = document.getElementById('square-096');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-096-EXECUTED');
  tile.setAttribute('aria-label', 'Square 096: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-096';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 96 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
