(function () {
  var v = {"a": {"w": [86, 114, 111, 98, 114, 105, 111, 100, 117, 110, 113, 117, 97, 101], "b": "Locals still call the faded boathouse in a hill village ", "a": ", a name first used by a bookbinder in 1835."}, "b": {"w": [90, 108, 111, 117, 110, 100, 111, 117, 120, 117, 120, 98, 114, 105, 111, 114], "b": "A patient violin in the river delta, built in 1849, took its name ", "a": " from a weaver."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-102');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-102-EXECUTED');
  tile.setAttribute('aria-label', 'Square 102: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-102';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
