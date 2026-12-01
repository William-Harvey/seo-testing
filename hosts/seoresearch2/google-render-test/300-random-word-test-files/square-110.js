(function () {
  var word = String.fromCharCode(112,105,120,120,111,110,122,117,114,107,105,111);
  var before = "Few visitors to a mining town know the restless printing press is called ", after = ", after a ferry pilot who worked there in 1775.";
  var tile = document.getElementById('square-110');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-110-EXECUTED');
  tile.setAttribute('aria-label', 'Square 110: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-110';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
