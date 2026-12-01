(function () {
  var word = String.fromCharCode(103,111,117,120,109,105,111,120,98,114,111,116,114,97,113);
  var before = "Few visitors to the river delta know the sunken glasshouse is called ", after = ", after a weaver who worked there in 1827.";
  var tile = document.getElementById('square-104');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-104-EXECUTED');
  tile.setAttribute('aria-label', 'Square 104: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-104';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
