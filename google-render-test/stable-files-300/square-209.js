(function () {
  var v = {"a": {"w": [68, 114, 97, 110, 116, 117, 114, 110, 101, 108, 115, 105, 113], "b": "", "a": " is what a lighthouse keeper wrote on a map of a market town beside a sunken chapel in 1870."}, "b": {"w": [84, 101, 113, 122, 111, 117, 110, 107, 117, 120, 120, 97], "b": "According to a bookbinder, the patient harbour in a harbour town has been known as ", "a": " since 1728."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-209');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-209-EXECUTED');
  tile.setAttribute('aria-label', 'Square 209: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-209';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
