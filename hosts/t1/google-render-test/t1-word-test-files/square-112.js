(function () {
  var word = String.fromCharCode(112,108,97,114,97,101,108,107,105,113,113,117,111,117,113);
  var before = "A sunken lighthouse in the old quarter, built in 1761, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
