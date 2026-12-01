(function () {
  var v = {"a": {"w": [84, 114, 105, 118, 114, 101, 108, 112, 101, 108, 122, 108, 101], "b": "In 1964, an astronomer from the eastern marshes gave the rusty lighthouse the name ", "a": "."}, "b": {"w": [90, 101, 114, 108, 105, 111, 108, 114, 97, 120, 116, 111, 116, 104], "b": "The rusty printing press that an astronomer restored in a hill village was renamed ", "a": " around 1712."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-165');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-165-EXECUTED');
  tile.setAttribute('aria-label', 'Square 165: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-165';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
