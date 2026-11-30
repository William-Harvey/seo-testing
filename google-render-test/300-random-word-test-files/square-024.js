(function () {
  var word = String.fromCharCode(112,108,97,120,118,105,108,98,114,111,120,100,114,97,101,113);
  var before = "The glassy boathouse that a weaver restored in an island off the coast was renamed ", after = " around 1746.";
  var tile = document.getElementById('square-024');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-024-EXECUTED');
  tile.setAttribute('aria-label', 'Square 024: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-024';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
