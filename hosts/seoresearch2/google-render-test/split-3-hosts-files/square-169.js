(function () {
  var word = String.fromCharCode(118,114,105,116,104,116,114,105,111,100,105,111,115,101,113);
  var before = "The quiet harbour that a ferry pilot restored in the western moors was renamed ", after = " around 1811.";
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
