(function () {
  var word = String.fromCharCode(120,105,111,108,114,117,118,114,111,122,105,111);
  var before = "Locals still call the stubborn clock tower in the eastern marshes ", after = ", a name first used by a clockmaker in 1837.";
  var tile = document.getElementById('square-137');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-137-EXECUTED');
  tile.setAttribute('aria-label', 'Square 137: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-137';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
