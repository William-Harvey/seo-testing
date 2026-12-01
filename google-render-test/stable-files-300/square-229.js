(function () {
  var v = {"a": {"w": [84, 114, 105, 110, 109, 105, 113, 112, 105, 111, 114, 110, 111, 117, 116, 104], "b": "In 1907, a stonemason from the eastern marshes gave the velvet printing press the name ", "a": "."}, "b": {"w": [77, 105, 114, 114, 105, 111, 116, 104, 118, 114, 111, 117, 98, 97, 108], "b": "In 1820, a beekeeper from the old quarter gave the stubborn ferry the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-229');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-229-EXECUTED');
  tile.setAttribute('aria-label', 'Square 229: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-229';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
