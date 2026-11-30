(function () {
  var word = String.fromCharCode(122,97,110,111,117,113,102,117,113,120,97,101,116,104);
  var before = "The crooked canal that a weaver restored in the eastern marshes was renamed ", after = " around 1768.";
  var tile = document.getElementById('square-239');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-239-EXECUTED');
  tile.setAttribute('aria-label', 'Square 239: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-239';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
