(function () {
  var v = {"a": {"w": [71, 105, 122, 111, 117, 114, 120, 105, 111, 114, 112, 108, 117], "b": "The quiet mill that a ferry pilot restored in the old quarter was renamed ", "a": " around 1784."}, "b": {"w": [86, 111, 114, 116, 101, 116, 104, 108, 117, 108, 116, 114, 97, 101], "b": "Locals still call the amber clock tower in the eastern marshes ", "a": ", a name first used by a ferry pilot in 1736."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-035');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-035-EXECUTED');
  tile.setAttribute('aria-label', 'Square 035: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-035';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
