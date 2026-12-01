(function () {
  var word = String.fromCharCode(114,101,98,105,111,114,115,105,114,107,114,105);
  var before = "In 1724, a ferry pilot from a northern valley gave the restless bakery the name ", after = ".";
  var tile = document.getElementById('square-137');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-137-EXECUTED');
  tile.setAttribute('aria-label', 'Square 137: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-137';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
