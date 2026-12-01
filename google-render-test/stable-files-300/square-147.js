(function () {
  var v = {"a": {"w": [90, 97, 114, 98, 114, 105, 111, 114, 117, 120, 102, 101], "b": "According to a cartographer, the quiet mill in a northern valley has been known as ", "a": " since 1803."}, "b": {"w": [70, 97, 101, 112, 108, 101, 110, 107, 114, 97, 101, 112, 105, 110], "b": "", "a": " is what a clockmaker wrote on a map of the eastern marshes beside a narrow lantern in 1914."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-147');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-147-EXECUTED');
  tile.setAttribute('aria-label', 'Square 147: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-147';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
