(function () {
  var word = String.fromCharCode(116,101,120,115,97,114,118,97,101,114,98,105,120);
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 253 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
