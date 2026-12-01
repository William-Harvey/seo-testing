(function () {
  var word = String.fromCharCode(113,117,97,120,103,117,113,100,114,117,114,116,114,101);
  var before = "The copper printing press that an astronomer restored in a northern valley was renamed ", after = " around 1925.";
  var tile = document.getElementById('square-105');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-105-EXECUTED');
  tile.setAttribute('aria-label', 'Square 105: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-105';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
