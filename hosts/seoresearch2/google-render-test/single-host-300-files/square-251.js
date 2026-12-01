(function () {
  var word = String.fromCharCode(112,111,117,120,114,111,114,114,105,111,100,105,114);
  var before = "A copper pier in an island off the coast, built in 1727, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
