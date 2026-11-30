(function () {
  var word = String.fromCharCode(98,114,105,108,102,105,108,117,113,98,114,111);
  var before = "According to a stonemason, the quiet workshop in a harbour town has been known as ", after = " since 1713.";
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
