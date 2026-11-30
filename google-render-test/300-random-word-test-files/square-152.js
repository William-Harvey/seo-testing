(function () {
  var word = String.fromCharCode(100,111,117,112,111,117,120,98,105,111,116,104,112,108,101,110);
  var before = "", after = " is what a weaver wrote on a map of the western moors beside a narrow violin in 1764.";
  var tile = document.getElementById('square-152');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-152-EXECUTED');
  tile.setAttribute('aria-label', 'Square 152: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-152';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
