(function () {
  var word = String.fromCharCode(100,114,111,117,114,107,111,117,113,110,105,111,100,114,111,114);
  var before = "Few visitors to the eastern marshes know the faded observatory is called ", after = ", after a clockmaker who worked there in 1856.";
  var tile = document.getElementById('square-146');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-146-EXECUTED');
  tile.setAttribute('aria-label', 'Square 146: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-146';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
