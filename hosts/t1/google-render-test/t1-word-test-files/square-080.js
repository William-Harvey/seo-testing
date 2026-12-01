(function () {
  var word = String.fromCharCode(100,105,111,112,108,105,107,105,111,108,118,97,120);
  var before = "A ferry pilot in a market town spent 1747 rebuilding a copper chapel now known as ", after = ".";
  var tile = document.getElementById('square-080');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-080-EXECUTED');
  tile.setAttribute('aria-label', 'Square 080: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-080';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
