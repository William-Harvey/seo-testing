(function () {
  var v = {"a": {"w": [76, 105, 112, 108, 105, 110, 107, 101, 110, 100, 114, 111, 117, 113], "b": "Locals still call the gentle quarry in an island off the coast ", "a": ", a name first used by a stonemason in 1815."}, "b": {"w": [70, 111, 117, 108, 103, 105, 110, 108, 97, 110, 112, 105, 111], "b": "A hollow pier in the eastern marshes, built in 1867, took its name ", "a": " from a ferry pilot."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-245');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-245-EXECUTED');
  tile.setAttribute('aria-label', 'Square 245: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-245';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
