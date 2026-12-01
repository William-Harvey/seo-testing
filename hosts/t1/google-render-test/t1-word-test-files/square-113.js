(function () {
  var word = String.fromCharCode(116,111,117,114,98,97,108,100,114,97,100,114,117);
  var before = "Few visitors to a harbour town know the rusty greenhouse is called ", after = ", after a lighthouse keeper who worked there in 1929.";
  var tile = document.getElementById('square-113');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-113-EXECUTED');
  tile.setAttribute('aria-label', 'Square 113: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-113';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
