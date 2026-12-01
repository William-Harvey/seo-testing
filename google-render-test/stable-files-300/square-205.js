(function () {
  var v = {"a": {"w": [70, 105, 102, 111, 122, 97, 101, 114, 107, 117, 114], "b": "In 1869, a weaver from a mining town gave the crooked quarry the name ", "a": "."}, "b": {"w": [68, 111, 117, 108, 105, 116, 104, 107, 114, 105, 111, 114, 102, 111, 114], "b": "The gentle boathouse that a weaver restored in the old quarter was renamed ", "a": " around 1936."}}[document.documentElement.getAttribute('data-variant') || 'a'];
  var tile = document.getElementById('square-205');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-205-EXECUTED');
  tile.setAttribute('aria-label', 'Square 205: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-205';
  p.textContent = v.b + String.fromCharCode.apply(null, v.w) + v.a;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
