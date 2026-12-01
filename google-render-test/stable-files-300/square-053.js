(function () {
  var v = {"a": {"w": [83, 97, 115, 111, 117, 110, 98, 114, 97, 116, 104, 118, 114, 111, 117, 113], "b": "A stubborn chapel in the western moors, built in 1738, took its name ", "a": " from a cartographer."}, "b": {"w": [83, 105, 120, 120, 97, 101, 110, 116, 114, 97, 109, 111, 117], "b": "The restless workshop that a weaver restored in the eastern marshes was renamed ", "a": " around 1867."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-053');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-053-EXECUTED');
  tile.setAttribute('aria-label', 'Square 053: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-053';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
