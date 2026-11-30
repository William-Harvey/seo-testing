(function () {
  var word = String.fromCharCode(100,114,97,101,120,118,97,116,104,116,105,103,111,117,116,104);
  var before = "Few visitors to a market town know the crooked violin is called ", after = ", after a weaver who worked there in 1713.";
  var tile = document.getElementById('square-128');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-128-EXECUTED');
  tile.setAttribute('aria-label', 'Square 128: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-128';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
