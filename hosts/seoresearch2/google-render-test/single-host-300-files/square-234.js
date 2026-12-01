(function () {
  var word = String.fromCharCode(112,105,114,118,114,97,116,104,114,117,113,120,97,101);
  var before = "A sunken pier in the old quarter, built in 1899, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-234');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-234-EXECUTED');
  tile.setAttribute('aria-label', 'Square 234: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-234';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
