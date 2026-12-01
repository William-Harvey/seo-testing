(function () {
  var word = String.fromCharCode(116,101,108,120,97,120,115,97,101,120,122,108,97,114);
  var before = "A crooked canal in the eastern marshes, built in 1750, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-140');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-140-EXECUTED');
  tile.setAttribute('aria-label', 'Square 140: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-140';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
