(function () {
  var word = String.fromCharCode(103,111,113,110,97,101,113,115,97,110,122,108,97,101,120);
  var before = "Locals still call the patient chapel in the western moors ", after = ", a name first used by a clockmaker in 1850.";
  var tile = document.getElementById('square-080');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-080-EXECUTED');
  tile.setAttribute('aria-label', 'Square 080: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-080';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
