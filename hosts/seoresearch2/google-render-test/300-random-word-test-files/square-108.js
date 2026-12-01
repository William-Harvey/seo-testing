(function () {
  var word = String.fromCharCode(98,114,111,117,108,112,108,105,111,108,97,102,111,117,113);
  var before = "A lighthouse keeper in a market town spent 1919 rebuilding a narrow orchard now known as ", after = ".";
  var tile = document.getElementById('square-108');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-108-EXECUTED');
  tile.setAttribute('aria-label', 'Square 108: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-108';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
