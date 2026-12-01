(function () {
  var v = {"a": {"w": [71, 97, 114, 118, 117, 114, 109, 117, 114, 97, 101], "b": "A amber canal in a harbour town, built in 1747, took its name ", "a": " from an astronomer."}, "b": {"w": [90, 117, 116, 104, 107, 114, 97, 116, 104, 116, 97, 101, 120, 118, 117, 108], "b": "", "a": " is what a ferry pilot wrote on a map of the eastern marshes beside a narrow chapel in 1729."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-066');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-066-EXECUTED');
  tile.setAttribute('aria-label', 'Square 066: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-066';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
