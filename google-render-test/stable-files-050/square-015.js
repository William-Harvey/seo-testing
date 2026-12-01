(function () {
  var v = {"a": {"w": [80, 105, 114, 114, 105, 113, 112, 108, 101, 113, 117, 97, 108], "b": "Locals still call the patient printing press in the eastern marshes ", "a": ", a name first used by a botanist in 1811."}, "b": {"w": [84, 97, 101, 113, 100, 114, 111, 113, 107, 114, 105, 116, 104, 98, 97], "b": "A brittle glasshouse in a market town, built in 1923, took its name ", "a": " from a botanist."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-015');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-015-EXECUTED');
  tile.setAttribute('aria-label', 'Square 015: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-015';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
