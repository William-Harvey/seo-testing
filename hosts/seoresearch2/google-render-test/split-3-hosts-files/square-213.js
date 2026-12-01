(function () {
  var word = String.fromCharCode(110,105,108,107,114,97,113,102,101,113,100,114,97);
  var before = "The gentle printing press that a weaver restored in a market town was renamed ", after = " around 1839.";
  var tile = document.getElementById('square-213');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-213-EXECUTED');
  tile.setAttribute('aria-label', 'Square 213: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-213';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
