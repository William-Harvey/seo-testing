(function () {
  var word = String.fromCharCode(120,97,101,100,114,117,108,116,114,105,111,108,109,97,114);
  var before = "Few visitors to a mining town know the sunken chapel is called ", after = ", after a stonemason who worked there in 1750.";
  var tile = document.getElementById('square-159');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-159-EXECUTED');
  tile.setAttribute('aria-label', 'Square 159: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-159';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
