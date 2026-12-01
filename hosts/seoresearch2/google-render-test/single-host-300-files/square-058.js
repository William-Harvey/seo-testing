(function () {
  var word = String.fromCharCode(118,114,97,122,108,117,114,118,111,117,110,107,114,111,117,120);
  var before = "Few visitors to a market town know the narrow pier is called ", after = ", after a lighthouse keeper who worked there in 1912.";
  var tile = document.getElementById('square-058');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-058-EXECUTED');
  tile.setAttribute('aria-label', 'Square 058: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-058';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
