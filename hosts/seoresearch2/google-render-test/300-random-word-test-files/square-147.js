(function () {
  var word = String.fromCharCode(103,101,98,114,105,111,116,104,118,114,105,98,117,114);
  var before = "Few visitors to a harbour town know the sunken printing press is called ", after = ", after a stonemason who worked there in 1760.";
  var tile = document.getElementById('square-147');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-147-EXECUTED');
  tile.setAttribute('aria-label', 'Square 147: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-147';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
