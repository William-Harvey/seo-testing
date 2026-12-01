(function () {
  var word = String.fromCharCode(98,114,97,120,110,105,110,100,105,114,118,105,120);
  var before = "In 1867, a ferry pilot from a market town gave the lanky bakery the name ", after = ".";
  var tile = document.getElementById('square-201');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-201-EXECUTED');
  tile.setAttribute('aria-label', 'Square 201: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-201';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
