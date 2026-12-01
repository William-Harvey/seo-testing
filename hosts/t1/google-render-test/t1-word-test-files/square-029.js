(function () {
  var word = String.fromCharCode(107,105,120,100,114,97,113,98,105,116,105,114);
  var before = "A rusty clock tower in a harbour town, built in 1828, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-029');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-029-EXECUTED');
  tile.setAttribute('aria-label', 'Square 029: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-029';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
