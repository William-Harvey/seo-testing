(function () {
  var word = String.fromCharCode(118,114,111,117,113,100,114,105,111,122,111,120,105,120);
  var before = "According to a ferry pilot, the copper canal in the river delta has been known as ", after = " since 1756.";
  var tile = document.getElementById('square-164');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-164-EXECUTED');
  tile.setAttribute('aria-label', 'Square 164: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-164';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
