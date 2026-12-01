(function () {
  var word = String.fromCharCode(118,111,108,103,97,101,120,109,101,102,101,120);
  var before = "Few visitors to an island off the coast know the rusty ferry is called ", after = ", after a weaver who worked there in 1746.";
  var tile = document.getElementById('square-226');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-226-EXECUTED');
  tile.setAttribute('aria-label', 'Square 226: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-226';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
