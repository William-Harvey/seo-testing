(function () {
  var word = String.fromCharCode(112,108,97,108,120,111,117,118,114,101,100,114,97,101);
  var before = "", after = " is what a beekeeper wrote on a map of a market town beside a woollen clock tower in 1853.";
  var tile = document.getElementById('square-274');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-274-EXECUTED');
  tile.setAttribute('aria-label', 'Square 274: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-274';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
