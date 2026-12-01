(function () {
  var word = String.fromCharCode(122,117,113,112,111,117,108,112,108,111,117,120,112,111,117,113);
  var before = "A crooked observatory in an island off the coast, built in 1878, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-163');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-163-EXECUTED');
  tile.setAttribute('aria-label', 'Square 163: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-163';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
