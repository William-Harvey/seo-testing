(function () {
  var word = String.fromCharCode(115,111,116,104,109,111,120,118,114,97,114,108,111,117,114);
  var before = "In 1823, a stonemason from a harbour town gave the woollen mill the name ", after = ".";
  var tile = document.getElementById('square-187');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-187-EXECUTED');
  tile.setAttribute('aria-label', 'Square 187: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-187';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
