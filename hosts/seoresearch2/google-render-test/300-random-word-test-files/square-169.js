(function () {
  var word = String.fromCharCode(114,105,111,114,116,97,116,104,107,117,114,118,105,113);
  var before = "In 1912, a bookbinder from the eastern marshes gave the sunken pier the name ", after = ".";
  var tile = document.getElementById('square-169');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-169-EXECUTED');
  tile.setAttribute('aria-label', 'Square 169: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-169';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
