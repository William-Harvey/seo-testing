(function () {
  var word = String.fromCharCode(116,117,116,97,109,101,114,98,111,117,120);
  var before = "In 1887, a weaver from a harbour town gave the lanky clock tower the name ", after = ".";
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
