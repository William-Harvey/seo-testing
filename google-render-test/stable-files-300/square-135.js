(function () {
  var v = {"a": {"w": [66, 114, 111, 108, 98, 97, 101, 120, 115, 101, 113, 98, 114, 111, 114], "b": "Locals still call the velvet lantern in a hill village ", "a": ", a name first used by an astronomer in 1721."}, "b": {"w": [78, 97, 120, 116, 105, 111, 120, 113, 117, 117, 103, 101, 116, 104], "b": "The faded glasshouse that a beekeeper restored in a market town was renamed ", "a": " around 1801."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-135');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-135-EXECUTED');
  tile.setAttribute('aria-label', 'Square 135: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-135';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
