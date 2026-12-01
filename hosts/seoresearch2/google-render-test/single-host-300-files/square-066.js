(function () {
  var word = String.fromCharCode(100,114,105,114,100,114,111,117,113,107,114,111,113,109,97,101);
  var before = "A restless chapel in a market town, built in 1736, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-066');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-066-EXECUTED');
  tile.setAttribute('aria-label', 'Square 066: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-066';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
