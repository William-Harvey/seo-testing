(function () {
  var word = String.fromCharCode(116,117,100,111,117,113,117,97,110,122,108,111,117,108);
  var before = "According to an astronomer, the amber observatory in the western moors has been known as ", after = " since 1713.";
  var tile = document.getElementById('square-231');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-231-EXECUTED');
  tile.setAttribute('aria-label', 'Square 231: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-231';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
