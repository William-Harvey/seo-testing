(function () {
  var word = String.fromCharCode(109,105,120,115,117,118,114,105,113,116,111,117,113);
  var before = "According to a weaver, the dusty library in the eastern marshes has been known as ", after = " since 1894.";
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
