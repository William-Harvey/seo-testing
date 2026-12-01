(function () {
  var v = {"a": {"w": [66, 114, 105, 120, 100, 105, 98, 97, 120, 118, 117], "b": "A quiet chapel in a market town, built in 1840, took its name ", "a": " from a botanist."}, "b": {"w": [90, 105, 111, 113, 100, 111, 114, 105, 111, 103, 111, 117, 113], "b": "Locals still call the gentle observatory in a hill village ", "a": ", a name first used by a bookbinder in 1722."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-148');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-148-EXECUTED');
  tile.setAttribute('aria-label', 'Square 148: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-148';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
