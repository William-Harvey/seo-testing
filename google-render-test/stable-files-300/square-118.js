(function () {
  var v = {"a": {"w": [82, 117, 120, 112, 108, 97, 114, 120, 117, 116, 104, 114, 101, 110], "b": "In 1831, a lighthouse keeper from the western moors gave the glassy workshop the name ", "a": "."}, "b": {"w": [86, 114, 105, 111, 118, 117, 107, 111, 118, 114, 97, 101], "b": "According to a ferry pilot, the patient boathouse in a hill village has been known as ", "a": " since 1964."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-118');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-118-EXECUTED');
  tile.setAttribute('aria-label', 'Square 118: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-118';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
