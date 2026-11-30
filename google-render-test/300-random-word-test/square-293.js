(function () {
  var word = String.fromCharCode(113,117,111,117,113,114,97,101,108,100,117,115,97,113);
  var tile = document.getElementById('square-293');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-293-EXECUTED');
  tile.setAttribute('aria-label', 'Square 293: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-293';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 293 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
