(function () {
  var word = String.fromCharCode(100,114,101,98,105,116,104,122,108,105,120,109,111,114);
  var before = "Few visitors to the river delta know the copper mill is called ", after = ", after a weaver who worked there in 1825.";
  var tile = document.getElementById('square-027');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-027-EXECUTED');
  tile.setAttribute('aria-label', 'Square 027: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-027';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
