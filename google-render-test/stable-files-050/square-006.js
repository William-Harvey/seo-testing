(function () {
  var v = {"a": {"w": [78, 105, 110, 122, 108, 111, 114, 112, 117, 116, 104, 122, 108, 111, 116, 104], "b": "According to a lighthouse keeper, the quiet violin in a northern valley has been known as ", "a": " since 1739."}, "b": {"w": [90, 108, 101, 98, 105, 111, 110, 101, 108, 122, 101, 108], "b": "A velvet clock tower in a market town, built in 1900, took its name ", "a": " from an astronomer."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-006');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-006-EXECUTED');
  tile.setAttribute('aria-label', 'Square 006: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-006';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
