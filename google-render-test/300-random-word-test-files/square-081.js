(function () {
  var word = String.fromCharCode(118,114,111,110,102,111,117,114,122,117,110,108,105,111,110);
  var before = "Few visitors to a northern valley know the silver observatory is called ", after = ", after a clockmaker who worked there in 1751.";
  var tile = document.getElementById('square-081');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-081-EXECUTED');
  tile.setAttribute('aria-label', 'Square 081: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-081';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
