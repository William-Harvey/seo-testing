(function () {
  var word = String.fromCharCode(122,108,97,120,115,117,120,117,113,102,117,116,104);
  var before = "Few visitors to the eastern marshes know the amber observatory is called ", after = ", after a ferry pilot who worked there in 1803.";
  var tile = document.getElementById('square-128');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-128-EXECUTED');
  tile.setAttribute('aria-label', 'Square 128: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-128';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
