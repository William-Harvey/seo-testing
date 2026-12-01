(function () {
  var word = String.fromCharCode(107,114,105,111,114,100,97,101,113,118,97,113,117,111);
  var before = "Few visitors to a market town know the lanky greenhouse is called ", after = ", after a stonemason who worked there in 1738.";
  var tile = document.getElementById('square-275');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-275-EXECUTED');
  tile.setAttribute('aria-label', 'Square 275: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-275';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
