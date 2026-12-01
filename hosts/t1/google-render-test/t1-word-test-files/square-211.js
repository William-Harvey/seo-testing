(function () {
  var word = String.fromCharCode(98,117,102,117,120,100,114,97,101,107,114,111,117,114);
  var before = "Few visitors to a mining town know the lanky bakery is called ", after = ", after a weaver who worked there in 1843.";
  var tile = document.getElementById('square-211');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-211-EXECUTED');
  tile.setAttribute('aria-label', 'Square 211: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-211';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
