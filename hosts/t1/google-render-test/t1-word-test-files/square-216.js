(function () {
  var word = String.fromCharCode(107,101,107,114,117,114,122,108,105,110,111,117);
  var before = "A silver chapel in the eastern marshes, built in 1919, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-216');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-216-EXECUTED');
  tile.setAttribute('aria-label', 'Square 216: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-216';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
