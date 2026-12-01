(function () {
  var word = String.fromCharCode(103,105,111,108,115,105,111,113,116,114,105,120,103,97,113);
  var before = "The quiet bakery that a weaver restored in the eastern marshes was renamed ", after = " around 1834.";
  var tile = document.getElementById('square-195');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-195-EXECUTED');
  tile.setAttribute('aria-label', 'Square 195: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-195';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
