(function () {
  var word = String.fromCharCode(112,108,111,117,114,116,105,113,118,114,97,113,108,111,117,114);
  var before = "According to a botanist, the crooked chapel in a mining town has been known as ", after = " since 1928.";
  var tile = document.getElementById('square-151');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-151-EXECUTED');
  tile.setAttribute('aria-label', 'Square 151: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-151';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
