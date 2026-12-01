(function () {
  var word = String.fromCharCode(120,111,114,114,111,113,118,114,111,114,100,111,117,120);
  var before = "Few visitors to the river delta know the patient greenhouse is called ", after = ", after a lighthouse keeper who worked there in 1836.";
  var tile = document.getElementById('square-072');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-072-EXECUTED');
  tile.setAttribute('aria-label', 'Square 072: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-072';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
