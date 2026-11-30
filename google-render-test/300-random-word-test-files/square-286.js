(function () {
  var word = String.fromCharCode(118,114,101,100,114,97,101,114,118,114,117,120,118,97,113);
  var before = "Few visitors to a harbour town know the silver mill is called ", after = ", after a ferry pilot who worked there in 1901.";
  var tile = document.getElementById('square-286');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-286-EXECUTED');
  tile.setAttribute('aria-label', 'Square 286: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-286';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
