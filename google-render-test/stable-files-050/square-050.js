(function () {
  var v = {"a": {"w": [86, 114, 105, 113, 107, 114, 97, 101, 114, 98, 97, 101, 114, 122, 97, 113], "b": "", "a": " is what a stonemason wrote on a map of a mining town beside a woollen clock tower in 1751."}, "b": {"w": [84, 114, 97, 110, 105, 116, 104, 110, 117, 100, 114, 97, 110], "b": "", "a": " is what a stonemason wrote on a map of the river delta beside a faded violin in 1935."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
