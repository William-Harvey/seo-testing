(function () {
  var word = String.fromCharCode(103,105,110,100,114,111,117,109,97,101,116,104,118,114,111);
  var before = "In 1766, a stonemason from the river delta gave the restless lighthouse the name ", after = ".";
  var tile = document.getElementById('square-071');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-071-EXECUTED');
  tile.setAttribute('aria-label', 'Square 071: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-071';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
