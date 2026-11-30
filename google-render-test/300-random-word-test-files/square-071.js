(function () {
  var word = String.fromCharCode(116,97,101,109,97,101,120,105,114,110,105,116,104);
  var before = "The velvet mill that a cartographer restored in a northern valley was renamed ", after = " around 1770.";
  var tile = document.getElementById('square-071');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-071-EXECUTED');
  tile.setAttribute('aria-label', 'Square 071: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-071';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
