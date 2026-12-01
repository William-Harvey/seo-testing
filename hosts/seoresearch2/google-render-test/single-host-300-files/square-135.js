(function () {
  var word = String.fromCharCode(107,114,111,110,109,105,111,114,108,111,117,110,107,105,111,110);
  var before = "The hollow printing press that a stonemason restored in a harbour town was renamed ", after = " around 1877.";
  var tile = document.getElementById('square-135');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-135-EXECUTED');
  tile.setAttribute('aria-label', 'Square 135: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-135';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
