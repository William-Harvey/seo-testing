(function () {
  var word = String.fromCharCode(107,97,113,103,97,116,104,100,114,117,102,97,101,120);
  var before = "A copper violin in the western moors, built in 1777, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-023');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-023-EXECUTED');
  tile.setAttribute('aria-label', 'Square 023: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-023';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
