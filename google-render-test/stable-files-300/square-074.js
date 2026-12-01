(function () {
  var v = {"a": {"w": [68, 105, 111, 116, 104, 118, 114, 117, 100, 101, 110, 110, 101, 120], "b": "A crooked boathouse in the eastern marshes, built in 1717, took its name ", "a": " from an astronomer."}, "b": {"w": [77, 105, 108, 98, 105, 108, 120, 111, 102, 117, 114], "b": "The silver observatory that a botanist restored in the eastern marshes was renamed ", "a": " around 1957."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-074');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-074-EXECUTED');
  tile.setAttribute('aria-label', 'Square 074: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-074';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
