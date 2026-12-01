(function () {
  var word = String.fromCharCode(122,97,120,115,105,110,100,114,111,117,114,97,108);
  var before = "Few visitors to the eastern marshes know the amber quarry is called ", after = ", after a lighthouse keeper who worked there in 1762.";
  var tile = document.getElementById('square-083');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-083-EXECUTED');
  tile.setAttribute('aria-label', 'Square 083: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-083';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
