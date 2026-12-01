(function () {
  var v = {"a": {"w": [78, 111, 116, 97, 116, 104, 115, 101, 110, 122, 108, 111, 117, 116, 104], "b": "A stubborn violin in the western moors, built in 1903, took its name ", "a": " from an astronomer."}, "b": {"w": [78, 101, 112, 108, 105, 111, 108, 98, 114, 105, 111, 112, 111, 117], "b": "The woollen workshop that a ferry pilot restored in the old quarter was renamed ", "a": " around 1936."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-061');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-061-EXECUTED');
  tile.setAttribute('aria-label', 'Square 061: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-061';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
