(function () {
  var v = {"a": {"w": [70, 105, 111, 113, 103, 101, 113, 100, 114, 101, 115, 111, 117], "b": "According to a weaver, the amber library in the eastern marshes has been known as ", "a": " since 1924."}, "b": {"w": [90, 108, 117, 113, 114, 117, 108, 100, 114, 97, 101, 103, 117, 120], "b": "Locals still call the gentle harbour in the old quarter ", "a": ", a name first used by a bookbinder in 1916."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-230');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-230-EXECUTED');
  tile.setAttribute('aria-label', 'Square 230: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-230';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
