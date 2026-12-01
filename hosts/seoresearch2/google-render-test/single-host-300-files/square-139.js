(function () {
  var word = String.fromCharCode(107,105,108,102,111,113,100,111,112,97,114);
  var before = "Locals still call the silver mill in the eastern marshes ", after = ", a name first used by an astronomer in 1781.";
  var tile = document.getElementById('square-139');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-139-EXECUTED');
  tile.setAttribute('aria-label', 'Square 139: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-139';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
