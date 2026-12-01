(function () {
  var v = {"a": {"w": [84, 105, 111, 116, 104, 120, 97, 110, 118, 114, 97, 118, 114, 101, 110], "b": "Locals still call the velvet violin in the river delta ", "a": ", a name first used by a ferry pilot in 1863."}, "b": {"w": [80, 117, 120, 122, 101, 120, 120, 111, 117, 110, 98, 105, 111, 113], "b": "The stubborn canal that a ferry pilot restored in the river delta was renamed ", "a": " around 1900."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-063');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-063-EXECUTED');
  tile.setAttribute('aria-label', 'Square 063: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-063';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
