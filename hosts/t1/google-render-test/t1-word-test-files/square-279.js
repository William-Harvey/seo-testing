(function () {
  var word = String.fromCharCode(118,114,111,108,114,105,111,110,100,114,97,114,114,111,117);
  var before = "", after = " is what a bookbinder wrote on a map of a northern valley beside a woollen greenhouse in 1944.";
  var tile = document.getElementById('square-279');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-279-EXECUTED');
  tile.setAttribute('aria-label', 'Square 279: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-279';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
