(function () {
  var word = String.fromCharCode(116,114,105,114,107,111,118,114,101,115,97,108);
  var before = "In 1762, an astronomer from the eastern marshes gave the rusty chapel the name ", after = ".";
  var tile = document.getElementById('square-285');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-285-EXECUTED');
  tile.setAttribute('aria-label', 'Square 285: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-285';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
