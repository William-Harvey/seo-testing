(function () {
  var word = String.fromCharCode(112,108,111,103,97,110,98,114,111,117,113,98,114,97,114);
  var before = "A lighthouse keeper in the eastern marshes spent 1926 rebuilding a glassy pier now known as ", after = ".";
  var tile = document.getElementById('square-083');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-083-EXECUTED');
  tile.setAttribute('aria-label', 'Square 083: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-083';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
