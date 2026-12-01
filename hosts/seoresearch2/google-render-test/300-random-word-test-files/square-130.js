(function () {
  var word = String.fromCharCode(122,108,111,117,110,97,101,113,117,111,117,114,108,105,111,114);
  var before = "Few visitors to the river delta know the crooked lantern is called ", after = ", after a weaver who worked there in 1825.";
  var tile = document.getElementById('square-130');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-130-EXECUTED');
  tile.setAttribute('aria-label', 'Square 130: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-130';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
