(function () {
  var word = String.fromCharCode(112,105,111,107,114,111,117,122,108,105,108,116,114,117,113);
  var before = "Locals still call the narrow ferry in a northern valley ", after = ", a name first used by a weaver in 1968.";
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
