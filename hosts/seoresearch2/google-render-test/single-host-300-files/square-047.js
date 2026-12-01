(function () {
  var word = String.fromCharCode(115,105,114,122,97,114,118,114,101,113,107,114,97,113);
  var before = "A lanky library in a harbour town, built in 1799, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
