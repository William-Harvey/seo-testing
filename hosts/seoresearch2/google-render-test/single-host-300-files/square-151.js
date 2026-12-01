(function () {
  var word = String.fromCharCode(118,114,101,109,117,108,100,117,108,116,114,97,120);
  var before = "Few visitors to a mining town know the faded harbour is called ", after = ", after an astronomer who worked there in 1947.";
  var tile = document.getElementById('square-151');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-151-EXECUTED');
  tile.setAttribute('aria-label', 'Square 151: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-151';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
