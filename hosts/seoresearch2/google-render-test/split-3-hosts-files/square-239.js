(function () {
  var word = String.fromCharCode(110,111,117,114,112,105,111,108,110,111,117,112,101);
  var before = "According to a botanist, the woollen harbour in the eastern marshes has been known as ", after = " since 1735.";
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
