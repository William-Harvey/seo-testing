(function () {
  var v = {"a": {"w": [81, 117, 111, 117, 120, 122, 108, 97, 120, 112, 108, 111, 114, 98, 101, 114], "b": "According to a stonemason, the patient harbour in the western moors has been known as ", "a": " since 1915."}, "b": {"w": [88, 117, 120, 110, 111, 114, 110, 111, 110, 100, 114, 101], "b": "A copper workshop in a northern valley, built in 1793, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-257');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-257-EXECUTED');
  tile.setAttribute('aria-label', 'Square 257: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-257';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
