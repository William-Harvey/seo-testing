(function () {
  var v = {"a": {"w": [70, 111, 117, 116, 101, 114, 122, 105, 108, 108, 111, 117, 108], "b": "A quiet pier in a market town, built in 1757, took its name ", "a": " from a beekeeper."}, "b": {"w": [88, 105, 111, 116, 104, 116, 117, 113, 117, 111, 117, 103, 111, 108], "b": "Locals still call the stubborn clock tower in a mining town ", "a": ", a name first used by a lighthouse keeper in 1737."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-195');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-195-EXECUTED');
  tile.setAttribute('aria-label', 'Square 195: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-195';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
