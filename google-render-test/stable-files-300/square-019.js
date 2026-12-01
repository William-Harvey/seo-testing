(function () {
  var v = {"a": {"w": [90, 108, 105, 113, 116, 97, 109, 111, 117, 120, 102, 97, 110], "b": "The lanky harbour that a lighthouse keeper restored in the western moors was renamed ", "a": " around 1755."}, "b": {"w": [78, 101, 116, 117, 114, 103, 111, 117, 120, 98, 114, 111, 117], "b": "In 1883, a stonemason from the eastern marshes gave the hollow pier the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-019');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-019-EXECUTED');
  tile.setAttribute('aria-label', 'Square 019: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-019';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
