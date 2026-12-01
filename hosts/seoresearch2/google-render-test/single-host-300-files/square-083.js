(function () {
  var word = String.fromCharCode(118,105,111,107,114,97,101,116,114,97,101,100,105);
  var before = "A ferry pilot in an island off the coast spent 1841 rebuilding a hollow bakery now known as ", after = ".";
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
