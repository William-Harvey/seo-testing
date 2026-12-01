(function () {
  var word = String.fromCharCode(103,101,108,116,114,111,108,115,105,110,102,97,110);
  var before = "In 1928, a beekeeper from the eastern marshes gave the sunken glasshouse the name ", after = ".";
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
