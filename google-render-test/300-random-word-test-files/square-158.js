(function () {
  var word = String.fromCharCode(108,97,101,122,105,108,116,114,111,117,108,111);
  var before = "Few visitors to a mining town know the sunken lantern is called ", after = ", after a beekeeper who worked there in 1717.";
  var tile = document.getElementById('square-158');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-158-EXECUTED');
  tile.setAttribute('aria-label', 'Square 158: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-158';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
