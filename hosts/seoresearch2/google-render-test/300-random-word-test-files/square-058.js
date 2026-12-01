(function () {
  var word = String.fromCharCode(100,117,113,108,111,117,110,102,105,111,108,122,108,105,111);
  var before = "", after = " is what a weaver wrote on a map of the eastern marshes beside a restless chapel in 1780.";
  var tile = document.getElementById('square-058');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-058-EXECUTED');
  tile.setAttribute('aria-label', 'Square 058: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-058';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
