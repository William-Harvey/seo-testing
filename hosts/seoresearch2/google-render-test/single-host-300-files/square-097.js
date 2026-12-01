(function () {
  var word = String.fromCharCode(118,111,115,105,116,104,118,105,120,107,114,97,101,114);
  var before = "Few visitors to a harbour town know the restless pier is called ", after = ", after a ferry pilot who worked there in 1940.";
  var tile = document.getElementById('square-097');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-097-EXECUTED');
  tile.setAttribute('aria-label', 'Square 097: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-097';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
