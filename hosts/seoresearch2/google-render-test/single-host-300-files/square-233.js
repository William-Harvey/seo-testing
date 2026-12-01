(function () {
  var word = String.fromCharCode(100,114,101,102,101,110,116,114,105,111,113,116,111,117,110);
  var before = "A stubborn observatory in a harbour town, built in 1776, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-233');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-233-EXECUTED');
  tile.setAttribute('aria-label', 'Square 233: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-233';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
