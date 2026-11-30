(function () {
  var word = String.fromCharCode(100,97,108,112,105,111,113,98,105,113,118,111,114);
  var tile = document.getElementById('square-290');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-290-EXECUTED');
  tile.setAttribute('aria-label', 'Square 290: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-290';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 290 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
