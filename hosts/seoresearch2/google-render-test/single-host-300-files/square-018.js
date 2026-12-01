(function () {
  var word = String.fromCharCode(116,114,97,113,118,114,97,101,113,98,114,111,120,122,117);
  var before = "A stubborn bakery in the eastern marshes, built in 1800, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-018');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-018-EXECUTED');
  tile.setAttribute('aria-label', 'Square 018: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-018';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
