(function () {
  var v = {"a": {"w": [66, 105, 111, 113, 118, 97, 113, 112, 111, 117, 110, 98, 114, 111, 117, 114], "b": "The copper lantern that a cartographer restored in the eastern marshes was renamed ", "a": " around 1853."}, "b": {"w": [70, 105, 112, 111, 116, 114, 111, 98, 111, 117], "b": "According to a weaver, the copper observatory in an island off the coast has been known as ", "a": " since 1811."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-145');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-145-EXECUTED');
  tile.setAttribute('aria-label', 'Square 145: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-145';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
