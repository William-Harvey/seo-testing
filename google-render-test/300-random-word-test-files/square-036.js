(function () {
  var word = String.fromCharCode(116,97,101,114,116,114,97,101,110,97,101,102,111,117,113);
  var before = "A silver pier in the western moors, built in 1762, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-036');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-036-EXECUTED');
  tile.setAttribute('aria-label', 'Square 036: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-036';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
