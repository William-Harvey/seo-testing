(function () {
  var word = String.fromCharCode(116,114,105,111,110,118,114,97,114,116,111,120,113,117,111);
  var before = "Few visitors to the eastern marshes know the rusty clock tower is called ", after = ", after a cartographer who worked there in 1832.";
  var tile = document.getElementById('square-293');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-293-EXECUTED');
  tile.setAttribute('aria-label', 'Square 293: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-293';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
