(function () {
  var word = String.fromCharCode(118,114,105,111,110,107,97,101,114,122,101,120,122,108,97);
  var before = "According to a weaver, the woollen harbour in an island off the coast has been known as ", after = " since 1792.";
  var tile = document.getElementById('square-038');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-038-EXECUTED');
  tile.setAttribute('aria-label', 'Square 038: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-038';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
