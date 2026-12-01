(function () {
  var word = String.fromCharCode(114,111,117,114,100,97,114,98,97,101,114,116,97);
  var before = "A sunken greenhouse in a market town, built in 1920, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-223');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-223-EXECUTED');
  tile.setAttribute('aria-label', 'Square 223: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-223';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
