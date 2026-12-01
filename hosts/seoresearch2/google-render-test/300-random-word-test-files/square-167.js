(function () {
  var word = String.fromCharCode(112,105,110,110,105,110,122,105,111,110,118,114,117,120);
  var before = "A ferry pilot in a harbour town spent 1937 rebuilding a faded violin now known as ", after = ".";
  var tile = document.getElementById('square-167');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-167-EXECUTED');
  tile.setAttribute('aria-label', 'Square 167: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-167';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
