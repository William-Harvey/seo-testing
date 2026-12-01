(function () {
  var v = {"a": {"w": [80, 105, 111, 120, 111, 116, 104, 108, 101, 108, 118, 114, 105, 111, 108], "b": "", "a": " is what a lighthouse keeper wrote on a map of an island off the coast beside a rusty mill in 1920."}, "b": {"w": [83, 97, 101, 102, 97, 101, 110, 107, 114, 97, 101, 115, 111, 117], "b": "In 1730, a weaver from an island off the coast gave the brittle chapel the name ", "a": "."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-038');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-038-EXECUTED');
  tile.setAttribute('aria-label', 'Square 038: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-038';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
