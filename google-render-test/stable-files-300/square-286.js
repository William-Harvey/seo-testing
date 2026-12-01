(function () {
  var v = {"a": {"w": [81, 117, 97, 110, 115, 105, 120, 110, 105, 111, 113, 114, 117, 113], "b": "Locals still call the brittle bakery in the eastern marshes ", "a": ", a name first used by a weaver in 1875."}, "b": {"w": [83, 105, 111, 98, 114, 97, 113, 112, 111, 117, 108, 114, 105], "b": "A silver clock tower in a mining town, built in 1879, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-286');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-286-EXECUTED');
  tile.setAttribute('aria-label', 'Square 286: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-286';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
