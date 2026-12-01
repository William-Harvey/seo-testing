(function () {
  var word = String.fromCharCode(102,97,120,103,111,117,108,120,97,101,114,116,105,108);
  var before = "Few visitors to a market town know the sunken canal is called ", after = ", after a weaver who worked there in 1863.";
  var tile = document.getElementById('square-093');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-093-EXECUTED');
  tile.setAttribute('aria-label', 'Square 093: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-093';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
