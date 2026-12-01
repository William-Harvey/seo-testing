(function () {
  var word = String.fromCharCode(120,97,110,97,101,113,120,111,117,110,118,114,101);
  var before = "A dusty boathouse in an island off the coast, built in 1826, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-222');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-222-EXECUTED');
  tile.setAttribute('aria-label', 'Square 222: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-222';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
