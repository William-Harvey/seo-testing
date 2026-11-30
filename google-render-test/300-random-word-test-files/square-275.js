(function () {
  var word = String.fromCharCode(103,111,117,113,117,111,103,97,114,100,114,111);
  var before = "According to a lighthouse keeper, the brittle harbour in the river delta has been known as ", after = " since 1853.";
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
