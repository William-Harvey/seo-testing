(function () {
  var word = String.fromCharCode(98,111,117,114,118,114,97,108,109,97,101,113,113,117,117,114);
  var before = "In 1829, an astronomer from the old quarter gave the narrow mill the name ", after = ".";
  var tile = document.getElementById('square-144');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-144-EXECUTED');
  tile.setAttribute('aria-label', 'Square 144: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-144';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
