(function () {
  var word = String.fromCharCode(98,105,111,114,112,111,116,104,102,117,115,111,117,110);
  var before = "In 1826, a clockmaker from an island off the coast gave the patient clock tower the name ", after = ".";
  var tile = document.getElementById('square-038');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-038-EXECUTED');
  tile.setAttribute('aria-label', 'Square 038: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-038';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
