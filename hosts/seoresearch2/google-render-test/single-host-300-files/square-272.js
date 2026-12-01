(function () {
  var word = String.fromCharCode(107,111,113,112,108,105,111,112,97,107,114,111,120);
  var before = "According to a weaver, the crooked chapel in the western moors has been known as ", after = " since 1897.";
  var tile = document.getElementById('square-272');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-272-EXECUTED');
  tile.setAttribute('aria-label', 'Square 272: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-272';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
