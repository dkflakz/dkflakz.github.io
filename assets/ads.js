/* 광고 자리 관리. 애드센스 심사에 통과하면 on을 true로 바꾸고 slot에 광고 단위 번호를 넣으면 됩니다.
   꺼져 있는 동안에는 자리도 보이지 않고 게임은 예전처럼 전체 화면으로 열립니다.
   주소 끝에 ?ad=test 를 붙이면 광고가 들어갈 자리를 미리 볼 수 있습니다. */
(function () {
  var CFG = { on: false, client: 'ca-pub-4136260116003700', slot: { side: '', guide: '', home: '' } };
  var test = /[?&]ad=test/.test(location.search), live = CFG.on || test;
  var GAP = 150, SIDE = 160;                       // 구글 권장: 게임과 광고 사이 150픽셀 이상
  function fill(el) {
    var id = CFG.slot[el.dataset.ad];
    if (el.dataset.done || !el.offsetWidth) return;
    if (test) { el.dataset.done = 1; el.innerHTML = '<div class="ad-test">광고 자리</div>'; return; }
    if (!CFG.on || !id) return;
    el.dataset.done = 1;
    var side = el.dataset.ad === 'side', ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.cssText = side ? 'display:inline-block;width:160px;height:600px' : 'display:block';
    ins.dataset.adClient = CFG.client; ins.dataset.adSlot = id;
    if (!side) { ins.dataset.adFormat = 'auto'; ins.dataset.fullWidthResponsive = 'false'; }
    el.innerHTML = '<small>광고</small>'; el.appendChild(ins);
    if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
      var s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CFG.client; document.head.appendChild(s);
    }
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
  function wide() { return innerWidth >= 1310 && innerHeight >= 700; }
  function layout() {
    var r = document.documentElement.classList, w = innerWidth;
    r.toggle('ads', live);
    r.toggle('ads-r', live && wide());             // 오른쪽 한 곳
    r.toggle('ads-l', live && wide() && w >= 1640); // 넓은 화면에서는 왼쪽에도
    document.querySelectorAll('[data-ad]').forEach(fill);
  }
  // 첫 화면과 소개 글의 "게임 하기"를 광고 자리가 있는 화면으로 연결 (넓은 화면에서만)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !live || !wide()) return;
    var m = a.pathname.match(/^\/([\w-]+)\/$/);
    if (!m || a.host !== location.host || m[1] === 'guide' || m[1] === 'play') return;
    a.href = '/play/' + m[1] + '.html' + (test ? '?ad=test' : '');
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', layout); else layout();
  addEventListener('resize', layout);
})();
