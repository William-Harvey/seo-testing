(function () {
  var v = {"a": {"w": [90, 111, 116, 111, 117, 108, 114, 97, 101, 98, 114, 101, 113], "b": "A stubborn quarry in the river delta, built in 1814, took its name ", "a": " from an astronomer."}, "b": {"w": [76, 101, 107, 114, 105, 111, 103, 111, 117, 116, 104, 107, 114, 117, 114], "b": "The faded pier that a clockmaker restored in the old quarter was renamed ", "a": " around 1743."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-198');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-198-EXECUTED');
  tile.setAttribute('aria-label', 'Square 198: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-198';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
