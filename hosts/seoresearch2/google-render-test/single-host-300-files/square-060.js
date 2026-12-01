(function () {
  var word = String.fromCharCode(100,105,111,110,114,97,110,100,114,97,114,100,114,101);
  var before = "According to a lighthouse keeper, the gentle ferry in a harbour town has been known as ", after = " since 1713.";
  var tile = document.getElementById('square-060');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-060-EXECUTED');
  tile.setAttribute('aria-label', 'Square 060: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-060';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
