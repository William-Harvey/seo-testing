(function () {
  var v = {"a": {"w": [70, 111, 115, 111, 113, 117, 117, 114, 112, 108, 117, 114], "b": "A rusty lantern in the eastern marshes, built in 1830, took its name ", "a": " from a weaver."}, "b": {"w": [84, 114, 97, 101, 122, 108, 117, 120, 122, 101, 102, 105, 111, 114], "b": "In 1777, a clockmaker from a northern valley gave the restless printing press the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-143');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-143-EXECUTED');
  tile.setAttribute('aria-label', 'Square 143: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-143';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
