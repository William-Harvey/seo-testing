(function () {
  var word = String.fromCharCode(98,97,101,120,115,97,120,109,111,117,120,111,117,108);
  var before = "A weaver in a market town spent 1742 rebuilding a narrow observatory now known as ", after = ".";
  var tile = document.getElementById('square-152');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-152-EXECUTED');
  tile.setAttribute('aria-label', 'Square 152: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-152';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
