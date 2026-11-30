(function () {
  var word = String.fromCharCode(102,111,117,113,108,111,120,98,105,111,116,104,122,105,111,120);
  var before = "A silver boathouse in a northern valley, built in 1773, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-082');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-082-EXECUTED');
  tile.setAttribute('aria-label', 'Square 082: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-082';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
