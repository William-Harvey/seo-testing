(function () {
  var word = String.fromCharCode(118,114,97,110,120,111,113,115,97,101,116,104,109,97,108);
  var before = "Locals still call the patient clock tower in a mining town ", after = ", a name first used by an astronomer in 1889.";
  var tile = document.getElementById('square-272');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-272-EXECUTED');
  tile.setAttribute('aria-label', 'Square 272: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-272';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
