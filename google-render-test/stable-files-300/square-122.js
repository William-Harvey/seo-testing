(function () {
  var v = {"a": {"w": [77, 97, 108, 110, 105, 120, 109, 105, 108, 118, 101, 114], "b": "A narrow chapel in an island off the coast, built in 1768, took its name ", "a": " from a weaver."}, "b": {"w": [75, 114, 101, 113, 118, 114, 111, 117, 114, 118, 97, 101, 108, 112, 97], "b": "Locals still call the hollow chapel in the river delta ", "a": ", a name first used by a stonemason in 1919."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-122');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-122-EXECUTED');
  tile.setAttribute('aria-label', 'Square 122: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-122';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
