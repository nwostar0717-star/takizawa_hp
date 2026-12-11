// 記事一覧のタグ絞り込み（?tag=xxx）
(function () {
  var nav = document.querySelector('.tag-filter');
  if (!nav) return;
  var buttons = nav.querySelectorAll('.tag-filter-btn');
  var cards = document.querySelectorAll('.notice-card[data-tags]');
  var status = document.getElementById('tag-filter-status');
  function apply(tag) {
    var shown = 0, label = '';
    cards.forEach(function (c) {
      var ok = !tag || c.getAttribute('data-tags').split(' ').indexOf(tag) !== -1;
      c.hidden = !ok; if (ok) shown++;
    });
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-tag') === tag;
      b.classList.toggle('is-active', on);
      if (on) { b.setAttribute('aria-current', 'true'); label = b.firstChild.textContent.trim(); } else { b.removeAttribute('aria-current'); }
    });
    if (status) status.textContent = tag ? label + ' の記事 ' + shown + '件' : '';
  }
  var initial = new URLSearchParams(location.search).get('tag') || '';
  if (!nav.querySelector('[data-tag="' + initial + '"]')) initial = '';
  apply(initial);
  buttons.forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var tag = b.getAttribute('data-tag');
      history.replaceState(null, '', tag ? '?tag=' + tag : location.pathname);
      apply(tag);
    });
  });
})();
