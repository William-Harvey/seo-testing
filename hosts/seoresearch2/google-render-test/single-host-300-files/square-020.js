(function () {
  var word = String.fromCharCode(120,117,118,114,111,120,118,114,101,103,111,113);
  var before = "According to a lighthouse keeper, the rusty boathouse in a hill village has been known as ", after = " since 1725.";
  var tile = document.getElementById('square-020');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-020-EXECUTED');
  tile.setAttribute('aria-label', 'Square 020: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-020';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
