(function () {
  var word = String.fromCharCode(116,114,97,101,110,116,97,120,122,108,105,120,116,97,101);
  var before = "The silver clock tower that a weaver restored in a market town was renamed ", after = " around 1735.";
  var tile = document.getElementById('square-214');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-214-EXECUTED');
  tile.setAttribute('aria-label', 'Square 214: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-214';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
