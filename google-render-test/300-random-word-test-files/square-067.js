(function () {
  var word = String.fromCharCode(118,111,98,114,97,101,114,113,117,105,110,115,111,117,108);
  var before = "According to a lighthouse keeper, the woollen harbour in a harbour town has been known as ", after = " since 1916.";
  var tile = document.getElementById('square-067');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-067-EXECUTED');
  tile.setAttribute('aria-label', 'Square 067: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-067';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
