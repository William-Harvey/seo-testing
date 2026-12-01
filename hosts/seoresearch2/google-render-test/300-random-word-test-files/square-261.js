(function () {
  var word = String.fromCharCode(100,114,97,101,114,112,117,98,114,111,117,108,110,111);
  var before = "Few visitors to the eastern marshes know the glassy lantern is called ", after = ", after a lighthouse keeper who worked there in 1924.";
  var tile = document.getElementById('square-261');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-261-EXECUTED');
  tile.setAttribute('aria-label', 'Square 261: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-261';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
