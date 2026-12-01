(function () {
  var word = String.fromCharCode(120,97,113,118,105,120,100,114,105,111,107,114,111,117,120);
  var before = "In 1936, a weaver from an island off the coast gave the glassy violin the name ", after = ".";
  var tile = document.getElementById('square-151');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-151-EXECUTED');
  tile.setAttribute('aria-label', 'Square 151: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-151';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
