(function () {
  var word = String.fromCharCode(120,97,120,116,101,113,117,97,115,111,117,113);
  var before = "Few visitors to the eastern marshes know the gentle violin is called ", after = ", after a ferry pilot who worked there in 1925.";
  var tile = document.getElementById('square-203');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-203-EXECUTED');
  tile.setAttribute('aria-label', 'Square 203: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-203';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
