(function () {
  var v = {"a": {"w": [66, 114, 97, 101, 116, 111, 110, 108, 105, 111, 107, 111, 117, 120], "b": "", "a": " is what an astronomer wrote on a map of a market town beside a woollen glasshouse in 1917."}, "b": {"w": [75, 114, 97, 110, 108, 111, 108, 111, 117, 108, 103, 117, 114], "b": "The lanky lantern that a stonemason restored in the old quarter was renamed ", "a": " around 1719."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
