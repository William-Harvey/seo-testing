(function () {
  var word = String.fromCharCode(116,114,111,108,113,117,101,98,114,111,108,112,108,117,110);
  var before = "In 1889, an astronomer from a mining town gave the rusty ferry the name ", after = ".";
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
