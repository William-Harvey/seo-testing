(function () {
  var word = String.fromCharCode(102,117,100,97,113,117,111,117,108,103,111,117);
  var before = "In 1769, a bookbinder from a mining town gave the patient glasshouse the name ", after = ".";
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
