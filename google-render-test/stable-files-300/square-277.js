(function () {
  var v = {"a": {"w": [82, 111, 120, 116, 114, 117, 116, 104, 120, 111, 114, 116, 97, 101, 114], "b": "Locals still call the dusty workshop in the eastern marshes ", "a": ", a name first used by a ferry pilot in 1943."}, "b": {"w": [75, 101, 120, 120, 105, 111, 114, 115, 111, 117, 114, 108, 97, 101, 108], "b": "According to a stonemason, the gentle violin in the eastern marshes has been known as ", "a": " since 1800."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-277');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-277-EXECUTED');
  tile.setAttribute('aria-label', 'Square 277: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-277';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
