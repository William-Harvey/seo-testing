(function () {
  var word = String.fromCharCode(107,111,117,120,118,114,97,98,114,111,117,120,112,108,105,110);
  var before = "Few visitors to the eastern marshes know the lanky canal is called ", after = ", after a stonemason who worked there in 1947.";
  var tile = document.getElementById('square-207');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-207-EXECUTED');
  tile.setAttribute('aria-label', 'Square 207: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-207';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
