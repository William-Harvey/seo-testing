(function () {
  var word = String.fromCharCode(115,111,122,108,97,101,122,101,108,100,114,101,108);
  var before = "Few visitors to a northern valley know the stubborn library is called ", after = ", after a bookbinder who worked there in 1804.";
  var tile = document.getElementById('square-078');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-078-EXECUTED');
  tile.setAttribute('aria-label', 'Square 078: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-078';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
