(function () {
  var word = String.fromCharCode(100,114,111,117,114,118,114,111,120,107,117,113,117,101,113);
  var before = "According to a ferry pilot, the crooked pier in a hill village has been known as ", after = " since 1910.";
  var tile = document.getElementById('square-028');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-028-EXECUTED');
  tile.setAttribute('aria-label', 'Square 028: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-028';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
