(function () {
  var word = String.fromCharCode(102,101,107,114,105,111,114,111,117,114,113,117,97);
  var before = "A velvet glasshouse in the eastern marshes, built in 1746, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-034');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-034-EXECUTED');
  tile.setAttribute('aria-label', 'Square 034: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-034';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
