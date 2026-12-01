(function () {
  var word = String.fromCharCode(109,117,120,98,114,97,98,114,105,111,113,120,97,114);
  var before = "A lighthouse keeper in a mining town spent 1853 rebuilding a sunken lighthouse now known as ", after = ".";
  var tile = document.getElementById('square-201');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-201-EXECUTED');
  tile.setAttribute('aria-label', 'Square 201: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-201';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
