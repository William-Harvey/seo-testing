(function () {
  var word = String.fromCharCode(100,105,114,105,110,122,108,111,108,112,108,111,117);
  var before = "A woollen chapel in a harbour town, built in 1820, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-144');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-144-EXECUTED');
  tile.setAttribute('aria-label', 'Square 144: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-144';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
