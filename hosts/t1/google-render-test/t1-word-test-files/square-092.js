(function () {
  var word = String.fromCharCode(118,105,120,98,97,101,110,97,101,110,112,105,120);
  var before = "In 1803, a stonemason from a northern valley gave the narrow quarry the name ", after = ".";
  var tile = document.getElementById('square-092');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-092-EXECUTED');
  tile.setAttribute('aria-label', 'Square 092: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-092';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
