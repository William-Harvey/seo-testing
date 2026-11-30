(function () {
  var word = String.fromCharCode(108,111,114,100,114,117,113,120,105,120,100,114,111,114);
  var before = "A rusty lantern in a harbour town, built in 1874, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-299');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-299-EXECUTED');
  tile.setAttribute('aria-label', 'Square 299: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-299';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
