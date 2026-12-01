(function () {
  var v = {"a": {"w": [68, 114, 111, 113, 100, 101, 114, 116, 114, 97, 101, 114, 107, 114, 111, 120], "b": "A sunken clock tower in a northern valley, built in 1866, took its name ", "a": " from a cartographer."}, "b": {"w": [77, 111, 117, 108, 98, 114, 105, 110, 116, 114, 105, 102, 111, 114], "b": "The quiet bakery that a cartographer restored in the eastern marshes was renamed ", "a": " around 1965."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-055');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-055-EXECUTED');
  tile.setAttribute('aria-label', 'Square 055: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-055';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
