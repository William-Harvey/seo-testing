(function () {
  var v = {"a": {"w": [86, 114, 117, 114, 107, 114, 117, 108, 101, 114, 114, 101, 110], "b": "A rusty violin in the western moors, built in 1951, took its name ", "a": " from a lighthouse keeper."}, "b": {"w": [66, 117, 108, 122, 108, 111, 120, 122, 97, 101, 110, 103, 97], "b": "A crooked chapel in a northern valley, built in 1755, took its name ", "a": " from a cartographer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
