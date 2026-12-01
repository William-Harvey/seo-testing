(function () {
  var v = {"a": {"w": [90, 97, 101, 100, 117, 113, 108, 111, 117, 100, 117, 114], "b": "According to a botanist, the copper mill in a hill village has been known as ", "a": " since 1889."}, "b": {"w": [80, 108, 105, 111, 113, 115, 97, 101, 120, 101, 113, 118, 114, 97, 101], "b": "A narrow bakery in a market town, built in 1938, took its name ", "a": " from a clockmaker."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-027');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-027-EXECUTED');
  tile.setAttribute('aria-label', 'Square 027: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-027';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
