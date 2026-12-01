(function () {
  var word = String.fromCharCode(108,117,108,120,105,120,116,114,101,116,104,98,105,111);
  var before = "Few visitors to a mining town know the sunken bakery is called ", after = ", after a weaver who worked there in 1820.";
  var tile = document.getElementById('square-167');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-167-EXECUTED');
  tile.setAttribute('aria-label', 'Square 167: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-167';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
