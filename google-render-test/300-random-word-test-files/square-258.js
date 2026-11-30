(function () {
  var word = String.fromCharCode(122,117,115,97,101,113,109,97,101,114,107,111,113);
  var before = "A copper observatory in a mining town, built in 1733, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-258');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-258-EXECUTED');
  tile.setAttribute('aria-label', 'Square 258: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-258';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
