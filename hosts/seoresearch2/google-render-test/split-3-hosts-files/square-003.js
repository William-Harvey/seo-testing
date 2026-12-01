(function () {
  var word = String.fromCharCode(98,97,101,120,118,114,117,120,108,111,110,120,101);
  var before = "A lanky quarry in the western moors, built in 1957, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
