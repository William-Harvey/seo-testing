(function () {
  var word = String.fromCharCode(118,111,108,114,101,110,100,97,101,108,110,97,108);
  var before = "According to a cartographer, the quiet chapel in the eastern marshes has been known as ", after = " since 1775.";
  var tile = document.getElementById('square-021');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-021-EXECUTED');
  tile.setAttribute('aria-label', 'Square 021: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-021';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
