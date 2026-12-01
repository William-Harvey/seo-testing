(function () {
  var v = {"a": {"w": [66, 114, 97, 101, 103, 111, 110, 103, 97, 101, 110, 98, 111, 117], "b": "The velvet boathouse that a botanist restored in the old quarter was renamed ", "a": " around 1955."}, "b": {"w": [86, 97, 110, 118, 114, 105, 113, 114, 97, 120, 117, 116, 104], "b": "Locals still call the velvet glasshouse in a northern valley ", "a": ", a name first used by a weaver in 1841."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-023');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-023-EXECUTED');
  tile.setAttribute('aria-label', 'Square 023: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-023';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
