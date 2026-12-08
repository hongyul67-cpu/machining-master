/* ══════════════════════════════════════════════════════════════
   기계공작법·절삭가공 — 그림 모음 (그림15 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. 이 파일은 index.html(배우기) 과 lesson.js(수업 슬라이드) 가 함께 쓴다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['배우기 카드 제목'…], draw:function(){ … } }
       cards — index.html 의 LEARN 카드 t 와 **똑같이**. 그 카드 제목 바로 아래에 그림이 나온다
     슬라이드는 lesson.js 의 fig:'키' 로 부른다.

   ans:true 로 그린 글자 = 수업 슬라이드의 빈칸 · 퀴즈 정답과 같은 글자.
   슬라이드에서는 FIG.svgOf(키,{labels:false}) 로 불러 ? 로 가린다(정답 유출 3원칙).
   배우기 화면은 정답을 다 보여 주는 단계라 전부 보인다.

   그림 내용은 배우기 카드 본문(LEARN)을 옮긴 것이다. 카드에 없는 수치는 넣지 않았다.
   원 출처 : 한국산업인력공단 훈련교재 「기계공작법」·「기계제작법」(공공누리 제4유형).
   교재 그림은 옮기지 않았다 — 같은 개념을 이 규격으로 새로 그렸다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout, poly = F.poly, path = F.path;

  /* ── 작은 도우미 ── */
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; }
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' +
      (o.r ? ' transform="rotate(' + o.r + ' ' + cx + ' ' + cy + ')"' : '') +
      ' fill="' + (o.fill || 'none') + '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 1.6) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }
  /* 원·타원 둘레의 점들 (각도는 도, 화면 기준 시계 방향이 +) */
  function arcPts(cx, cy, rx, ry, a0, a1, k) {
    var p = [], R = Math.PI / 180; k = k || 24;
    for (var i = 0; i <= k; i++) { var a = (a0 + (a1 - a0) * i / k) * R; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return p;
  }
  /* 둥근 화살표 — 회전 방향 */
  function turn(cx, cy, rx, ry, a0, a1, o) { return F.route(arcPts(cx, cy, rx, ry, a0, a1), o || {}); }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  /* 톱니 선(거친 면) — a→b, 기준 y, 간격 step, 높낮이 amp */
  function zig(a, b, y, step, amp, flip) {
    var p = [], k = 0;
    for (var x = a; x <= b + 0.1; x += step, k++) p.push([x, y + ((k % 2) ? amp : -amp) * (flip ? -1 : 1)]);
    return p;
  }
  /* 바이트 쐐기 — 날 끝 (x,y) 에서 경사면은 위로, 여유면은 오른쪽으로 */
  function wedge(x, y, o) {
    o = o || {};
    return poly([[x, y], [x + 10, y - 84], [x + 100, y - 84], [x + 100, y - 24]], { close: 1, fill: o.fill || C.grayM, w: 1.8 });
  }

  return {

  /* ═════════════ 1. 개론 ═════════════ */
  'cut-kind': { cards: ['기계공작법이란'],
    cap: '칩이 나오면 절삭가공, 칩 없이 모양만 바꾸면 비절삭가공',
    draw: function () {
      var s = t(120, 26, '절삭가공', { a: 'm', b: 1, size: 18, c: C.blue, ans: 1 }) +
        t(360, 26, '비절삭가공', { a: 'm', b: 1, size: 18, c: C.orange, ans: 1 }) + divider(240, 12, 240);
      /* 깎는다 — 공구는 왼쪽으로 간다. 왼쪽은 아직 안 깎은 층 */
      s += poly([[26, 112], [132, 112], [132, 124], [214, 124], [214, 178], [26, 178]], { close: 1, fill: C.grayL, w: 1.8 });
      s += poly([[132, 124], [140, 58], [208, 58], [208, 116]], { close: 1, fill: C.grayM, w: 1.8 });
      s += path('M124,112 C112,88 124,64 104,52 C92,44 78,56 90,66', { c: C.red, w: 7 });
      s += callout(100, 50, 64, 40, '칩', { c: C.red, tc: C.red, b: 1, size: 16 });
      s += arrow(200, 42, 158, 42, { c: C.sub, w: 1.8, head: 9 });
      s += t(80, 148, '가공물', { a: 'm', size: 14, c: C.sub });
      s += t(120, 204, '칩을 내며 깎아 낸다', { a: 'm', size: 15 });
      s += t(120, 228, '선삭·밀링·드릴링·연삭', { a: 'm', size: 13, c: C.sub, ans: 1 });
      /* 누른다 */
      s += arrow(360, 42, 360, 70, { c: C.red }) + t(374, 50, '누른다', { size: 14, b: 1, c: C.red });
      s += box(290, 72, 140, 20, { fill: C.grayM, r: 3 });
      s += box(304, 94, 112, 36, { fill: C.orangeL, c: C.orange, r: 4 });
      s += box(290, 132, 140, 20, { fill: C.grayM, r: 3 });
      s += arrow(302, 112, 268, 112, { c: C.orange, w: 1.8, head: 9 }) + arrow(418, 112, 452, 112, { c: C.orange, w: 1.8, head: 9 });
      s += t(360, 204, '칩 없이 모양만 바꾼다', { a: 'm', size: 15 });
      s += t(360, 228, '주조·단조·압연·인발·프레스', { a: 'm', size: 13, c: C.sub, ans: 1 });
      return F.svg(480, 250, s);
    } },

  motion3: { cards: ['공작기계의 기본 운동 3가지'],
    cap: '선반으로 보는 기본 운동 셋 — 절삭 운동 · 이송 운동 · 위치 조정 운동',
    draw: function () {
      var s = box(20, 64, 34, 112, { fill: C.grayM, r: 4 });
      s += box(54, 96, 304, 48, { fill: C.grayL, r: 4 });
      s += line(36, 120, 380, 120, { dash: 'center', c: C.sub, w: 1 });
      s += turn(300, 120, 16, 42, -150, 150, { c: C.red, w: 2.6 });
      s += t(300, 26, '① 절삭 운동 — 회전', { a: 'm', b: 1, c: C.red });
      s += t(300, 50, '칩을 깎아 낸다', { a: 'm', size: 13, c: C.sub });
      /* 바이트 */
      s += poly([[250, 146], [262, 160], [262, 232], [238, 232], [238, 160]], { close: 1, fill: C.grayM, w: 1.6 });
      s += arrow(226, 188, 164, 188, { c: C.blue });
      s += t(150, 210, '② 이송 운동', { a: 'm', b: 1, c: C.blue });
      s += t(150, 232, '절삭이 이어지게 보낸다', { a: 'm', size: 13, c: C.sub });
      s += arrow(290, 236, 290, 172, { c: C.green });
      s += t(302, 188, '③ 위치 조정 운동', { b: 1, c: C.green, ans: 1 });
      s += t(302, 212, '깎기 전 자리 잡기', { size: 13, c: C.sub, ans: 1 });
      s += t(302, 232, '칩을 깎지 않는다', { size: 13, c: C.sub, ans: 1 });
      return F.svg(480, 252, s);
    } },

  /* ═════════════ 2. 절삭 이론 ═════════════ */
  cut3: { cards: ['절삭 저항의 3분력'],
    cap: '절삭 저항의 3분력 — 위에서 내려다본 선삭 (⊗ 는 종이 속으로 들어가는 방향)',
    draw: function () {
      var s = t(22, 22, '위에서 내려다본 선삭', { size: 13, c: C.sub });
      s += box(12, 40, 30, 116, { fill: C.grayM, r: 4 });
      s += box(42, 56, 300, 86, { fill: C.grayL, r: 4 });
      s += line(28, 99, 358, 99, { dash: 'center', c: C.sub, w: 1 });
      s += poly([[270, 142], [284, 158], [284, 240], [256, 240], [256, 158]], { close: 1, fill: C.grayM, w: 1.6 });
      /* 주분력 — 종이 속으로 */
      s += '<circle cx="270" cy="132" r="10" fill="#fff" stroke="' + C.red + '" stroke-width="2.4"/>' +
        line(263, 125, 277, 139, { c: C.red, w: 2.4 }) + line(277, 125, 263, 139, { c: C.red, w: 2.4 });
      s += t(252, 114, '주분력', { a: 'e', b: 1, c: C.red, ans: 1 });
      s += arrow(292, 162, 362, 162, { c: C.blue });
      s += t(368, 162, '이송분력', { b: 1, c: C.blue, ans: 1 });
      s += arrow(302, 178, 302, 238, { c: C.green });
      s += t(312, 214, '배분력', { b: 1, c: C.green, ans: 1 });
      s += arrow(246, 206, 196, 206, { c: C.sub, w: 1.8, head: 9 }) + t(190, 206, '이송 방향', { a: 'e', size: 13, c: C.sub });
      s += t(22, 264, '⊗ 종이 속으로 = 절삭 방향', { size: 13, c: C.sub });
      s += t(22, 290, '크기 : 주분력 > 배분력 > 이송분력', { size: 15, b: 1, ans: 1 });
      return F.svg(480, 308, s);
    } },

  speed: { cards: ['절삭 속도와 회전수'],
    cap: '절삭 속도 — 날 끝이 1분 동안 지나간 원둘레 길이 (πD × N)',
    draw: function () {
      var s = F.circle(130, 132, 72, { fill: C.grayL, w: 2.2 });
      s += F.circle(130, 132, 72, { fill: 'none', c: C.blue, w: 3, dash: '9 6' });
      s += dot(130, 132, 3);
      s += F.dim(58, 132, 202, 132, 'D (mm)');
      s += callout(82, 78, 24, 34, '한 바퀴 = πD', { a: 's', c: C.blue, tc: C.blue, b: 1 });
      s += turn(130, 132, 90, 90, -66, 14, { c: C.red, w: 2.4 });
      s += t(176, 30, 'N (rpm)', { b: 1, c: C.red });
      s += poly([[204, 132], [218, 118], [300, 118], [300, 146], [218, 146]], { close: 1, fill: C.grayM, w: 1.6 });
      s += t(262, 132, '바이트', { a: 'm', size: 13, halo: false });
      s += t(392, 90, '지름이 크면', { a: 'm', size: 14 }) + t(392, 112, '같은 N 에서도', { a: 'm', size: 14 }) +
        t(392, 136, 'V 가 빨라진다', { a: 'm', size: 14, b: 1, c: C.orange });
      s += t(240, 240, 'V = π × D × N ÷ 1000', { a: 'm', size: 19, b: 1, ans: 1 });
      s += t(240, 266, '(m/min) · D 가 mm 라서 1000 으로 나눈다', { a: 'm', size: 13, c: C.sub, ans: 1 });
      return F.svg(480, 284, s);
    } },

  'turn-time': { cards: ['선반의 가공 시간'],
    cap: '선반의 가공 시간 — 한 바퀴에 f 씩, 1분에 f × N 씩 나아가 길이 L 을 간다',
    draw: function () {
      var s = box(12, 62, 36, 116, { fill: C.grayM, r: 4 });
      s += box(48, 76, 200, 88, { fill: C.grayL, r: 0 });
      s += box(248, 86, 140, 68, { fill: C.grayL, r: 0 });
      for (var x = 268; x <= 388; x += 20) s += line(x, 87, x - 8, 153, { c: C.sub, w: 1 });
      s += F.dim(328, 86, 348, 86, 'f', { off: 22, c: C.blue });
      s += line(28, 120, 404, 120, { dash: 'center', c: C.sub, w: 1 });
      s += turn(396, 120, 12, 42, -120, 120, { c: C.red, w: 2.4 }) + t(418, 70, 'N', { b: 1, c: C.red });
      s += poly([[248, 156], [260, 170], [260, 232], [236, 232], [236, 170]], { close: 1, fill: C.grayM, w: 1.6 });
      s += arrow(226, 196, 166, 196, { c: C.blue });
      s += t(160, 196, '한 바퀴에 f 씩', { a: 'e', size: 14, b: 1, c: C.blue });
      s += t(160, 218, '이송 f (mm/rev)', { a: 'e', size: 13, c: C.sub, ans: 1 });
      s += F.dim(48, 164, 388, 164, 'L — 깎을 길이', { off: 90, side: -1 });
      s += t(240, 292, 'T = L ÷ ( f × N )   (min)', { a: 'm', size: 18, b: 1 });
      return F.svg(480, 310, s);
    } },

  'mill-feed': { cards: ['밀링의 이송 속도'],
    cap: '밀링의 이송 — 날 하나가 fz 씩, 날 z 개가 1분에 N 바퀴',
    draw: function () {
      var s = box(40, 158, 340, 48, { fill: C.grayL, r: 3 }), cx = 200, cy = 104, R = Math.PI / 180;
      for (var i = 0; i < 8; i++) {
        var a = i * 45;
        s += poly([[cx + 54 * Math.cos((a - 10) * R), cy + 54 * Math.sin((a - 10) * R)],
          [cx + 72 * Math.cos((a + 8) * R), cy + 72 * Math.sin((a + 8) * R)],
          [cx + 54 * Math.cos((a + 10) * R), cy + 54 * Math.sin((a + 10) * R)]], { close: 1, fill: C.blue, c: C.blue, w: 1 });
      }
      s += F.circle(cx, cy, 56, { fill: C.blueL, c: C.blue });
      s += F.circle(cx, cy, 14, { fill: '#fff', c: C.blue });
      s += turn(cx, cy, 88, 88, -150, -42, { c: C.red, w: 2.4 }) + t(272, 26, 'N (rpm)', { b: 1, c: C.red });
      s += callout(131, 100, 30, 40, '날 z 개', { a: 's', b: 1 });
      s += callout(262, 122, 300, 140, '날 하나가 fz 씩', { size: 15 });
      s += arrow(260, 226, 350, 226, { c: C.green }) + t(250, 226, '테이블 이송 f', { a: 'e', size: 15, b: 1, c: C.green });
      s += t(240, 262, 'f = fz × z × N   (mm/min)', { a: 'm', size: 18, b: 1 });
      s += t(240, 288, '선반은 한 바퀴당(mm/rev) · 밀링은 1분당(mm/min)', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 304, s);
    } },

  layer: { cards: ['가공 변질층'],
    cap: '가공 변질층 — 깎인 표면만 조직이 바뀐 얇은 층',
    draw: function () {
      var s = box(40, 86, 400, 146, { fill: C.grayL, r: 4 });
      for (var y = 142; y < 230; y += 34)
        for (var x = 62 + ((y / 34) % 2 ? 0 : 18); x < 430; x += 40) s += ell(x, y, 16, 13, { c: C.line, w: 1 });
      s += box(40, 86, 400, 30, { fill: C.orangeL, c: C.orange, r: 0, w: 1.4 });
      for (var x2 = 58; x2 < 430; x2 += 28) s += ell(x2, 101, 17, 5, { c: C.orange, w: 1, r: -14 });
      s += t(240, 30, '가공 변질층', { a: 'm', b: 1, c: C.orange, size: 17 });
      s += t(240, 54, '섬유 조직 · 가공 경화 · 잔류 응력', { a: 'm', size: 14 });
      s += arrow(240, 66, 240, 94, { c: C.orange, w: 1.6, head: 9 });
      s += t(240, 176, '모재 — 원래 조직', { a: 'm', b: 1 });
      s += t(240, 254, '정밀 부품은 래핑 · 호닝으로 이 층을 걷어 낸다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 272, s);
    } },

  /* ═════════════ 3. 칩 · 구성인선 ═════════════ */
  chip4: { cards: ['칩의 4가지 형태'],
    cap: '칩의 네 가지 형태 — 왼쪽으로 갈수록 좋은 절삭 상태',
    draw: function () {
      var s = box(20, 152, 440, 12, { fill: C.grayM, r: 2, w: 1 }), X = [60, 180, 300, 420];
      var cx = X[0];
      s += path('M' + (cx - 44) + ',150 C' + (cx - 30) + ',96 ' + (cx + 6) + ',70 ' + (cx + 30) + ',84 C' + (cx + 50) + ',96 ' +
        (cx + 40) + ',126 ' + (cx + 14) + ',122 C' + (cx - 2) + ',118 ' + cx + ',98 ' + (cx + 14) + ',100', { c: C.green, w: 5 });
      cx = X[1];
      s += poly([[cx - 44, 150], [cx - 34, 122], [cx - 20, 128], [cx - 10, 100], [cx + 4, 106], [cx + 14, 78], [cx + 28, 84], [cx + 38, 56]], { w: 4 });
      cx = X[2];
      s += poly([[cx - 44, 150], [cx - 36, 118], [cx - 22, 136], [cx - 14, 98], [cx, 124], [cx + 8, 84], [cx + 20, 108]], { w: 4 });
      s += poly([[cx + 24, 74], [cx + 38, 62], [cx + 44, 76], [cx + 30, 86]], { close: 1, fill: C.grayM, w: 1.6 });
      cx = X[3];
      [[[-40, 140], [-26, 132], [-22, 146], [-36, 150]], [[-14, 112], [0, 104], [4, 120], [-10, 124]],
        [[12, 82], [28, 76], [30, 92], [16, 96]], [[34, 52], [46, 48], [48, 60], [36, 62]]].forEach(function (q) {
        s += poly(q.map(function (p) { return [cx + p[0], p[1]]; }), { close: 1, fill: C.redL, c: C.red, w: 1.6 });
      });
      s += t(X[0], 188, '유동형', { a: 'm', b: 1, c: C.green, ans: 1 });
      s += t(X[1], 188, '전단형', { a: 'm', b: 1 });
      s += t(X[2], 194, '경작형\n(열단형)', { a: 'm', b: 1 });
      s += t(X[3], 188, '균열형', { a: 'm', b: 1, c: C.red, ans: 1 });
      s += t(X[0], 222, '가장 바람직', { a: 'm', size: 13, b: 1, c: C.green, ans: 1 });
      s += t(X[3], 222, '메진 재료(주철)', { a: 'm', size: 13, c: C.red, ans: 1 });
      s += arrow(440, 250, 40, 250, { c: C.green, w: 2 });
      s += t(240, 272, '왼쪽일수록 좋은 절삭 상태', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 288, s);
    } },

  bue: { cards: ['구성인선'],
    cap: '구성인선 — 날 끝에 눌러붙어 굳은 칩이 발생 → 성장 → 분열 → 탈락을 되풀이한다',
    draw: function () {
      var s = poly([[18, 138], [150, 138], [150, 150], [236, 150], [236, 212], [18, 212]], { close: 1, fill: C.grayL, w: 1.8 });
      s += poly([[150, 150], [160, 64], [230, 64], [230, 142]], { close: 1, fill: C.grayM, w: 1.8 });
      s += path('M138,138 C130,110 140,86 128,62 C122,50 108,50 106,60', { c: C.sub, w: 9 });
      s += path('M141,151 C134,144 136,130 148,126 C156,127 158,140 152,151 Z', { fill: C.orange, c: C.orange, w: 1.4 });
      s += callout(142, 140, 84, 106, '구성인선', { c: C.orange, tc: C.orange, b: 1 });
      s += t(194, 100, '바이트', { a: 'm', size: 14, halo: false });
      s += t(78, 180, '가공물', { a: 'm', size: 14, c: C.sub });
      s += arrow(212, 44, 170, 44, { c: C.sub, w: 1.8, head: 9 });
      s += t(126, 238, '점성 재료를 저속으로 깎을 때', { a: 'm', size: 13, c: C.sub, ans: 1 });
      s += divider(252, 16, 250);
      /* 되풀이 고리 */
      var cx = 366, cy = 126, r = 66;
      s += turn(cx, cy, r, r, -64, -26) + turn(cx, cy, r, r, 26, 64) + turn(cx, cy, r, r, 116, 154) + turn(cx, cy, r, r, 206, 244);
      s += F.circle(cx, cy - r, 25, { fill: C.orangeL, c: C.orange, label: '발생', size: 15 });
      s += F.circle(cx + r, cy, 25, { fill: C.orangeL, c: C.orange, label: '성장', size: 15 });
      s += F.circle(cx, cy + r, 25, { fill: C.orangeL, c: C.orange, label: '분열', size: 15 });
      s += F.circle(cx - r, cy, 25, { fill: C.orangeL, c: C.orange, label: '탈락', size: 15 });
      s += t(cx, cy, '반복', { a: 'm', b: 1, size: 15 });
      s += t(cx, 238, '한 주기 1/100 ~ 1/300초', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 256, s);
    } },

  burr: { cards: ['버(burr)와 디버링'],
    cap: '버 — 깎고 난 모서리에 남은 거스러미, 디버링으로 없앤다',
    draw: function () {
      var s = box(40, 90, 150, 90, { fill: C.grayL, r: 0 });
      s += poly([[176, 91], [184, 76], [192, 84], [198, 66], [206, 80], [214, 72], [210, 92], [190, 92]], { close: 1, fill: C.redL, c: C.red, w: 1.4 });
      s += callout(198, 68, 150, 42, '버 (거스러미)', { c: C.red, tc: C.red, b: 1 });
      s += t(115, 212, '깎고 난 모서리', { a: 'm', b: 1 });
      s += t(115, 236, '손을 베이고 조립을 방해한다', { a: 'm', size: 13, c: C.sub });
      s += arrow(234, 135, 290, 135, { c: C.blue }) + t(262, 114, '디버링', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += poly([[304, 90], [438, 90], [448, 100], [448, 180], [304, 180]], { close: 1, fill: C.grayL, w: 2.2 });
      s += callout(443, 95, 430, 54, '깨끗한 모서리', { c: C.green, tc: C.green, b: 1, a: 'e' });
      s += t(376, 212, '디버링 후', { a: 'm', b: 1, c: C.green });
      s += t(376, 236, '배럴·화학·초음파·자기 연마', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 254, s);
    } },

  /* ═════════════ 4. 공구 수명 ═════════════ */
  wear: { cards: ['공구 마모의 4가지 형태'],
    cap: '공구 마모 — 크레이터 마모(경사면) · 플랭크 마모(여유면) · 치핑(날 끝 깨짐)',
    draw: function () {
      var s = '', X = [56, 210, 364];
      X.forEach(function (x0, i) {
        s += line(x0 - 30, 153, x0 + 110, 153, { c: C.grayM, w: 4 });
        if (i < 2) s += wedge(x0, 150);
        else {
          s += poly([[x0 + 22, 144.7], [x0, 150], [x0 + 5, 112]], { dash: '4 3', c: C.sub, w: 1.2 });
          s += poly([[x0 + 22, 144.7], [x0 + 12, 134], [x0 + 16, 124], [x0 + 5, 112], [x0 + 10, 66], [x0 + 100, 66], [x0 + 100, 126]],
            { close: 1, fill: C.grayM, w: 1.8 });
          s += poly([[x0 - 8, 138], [x0 + 1, 133], [x0 + 3, 142]], { close: 1, fill: C.red, c: C.red, w: 1 }) +
            poly([[x0 - 18, 120], [x0 - 9, 116], [x0 - 9, 125]], { close: 1, fill: C.red, c: C.red, w: 1 });
        }
      });
      /* 크레이터 — 경사면이 움푹 */
      s += path('M' + (X[0] + 4.5) + ',130 Q' + (X[0] + 26) + ',112 ' + (X[0] + 8.3) + ',94 Z', { fill: C.redL, c: C.red, w: 2 });
      /* 플랭크 — 여유면이 닳음 */
      s += line(X[1] + 3, 148, X[1] + 40, 139.5, { c: C.red, w: 6 });
      s += t(X[0] - 6, 92, '경사면', { a: 'e', size: 13, c: C.sub });
      s += t(X[0] + 62, 172, '↑ 여유면', { a: 'm', size: 13, c: C.sub });
      var N = ['크레이터 마모', '플랭크 마모', '치핑'], S = ['경사면이 패인다', '여유면이 닳는다', '날 끝이 깨진다'];
      X.forEach(function (x0, i) {
        s += t(x0 + 40, 198, N[i], { a: 'm', b: 1, c: C.red, ans: i < 2 });
        s += t(x0 + 40, 222, S[i], { a: 'm', size: 13, c: C.sub });
      });
      return F.svg(480, 240, s);
    } },

  taylor: { cards: ['테일러의 공구 수명식'],
    cap: '테일러의 공구 수명식 — 빠르게 깎을수록 공구 수명이 짧아진다 (수치 없는 개념 그림)',
    draw: function () {
      var s = arrow(70, 222, 446, 222) + arrow(70, 222, 70, 26);
      s += t(446, 246, '절삭 속도 V', { a: 'e', size: 14, b: 1 }) + t(82, 28, '공구 수명 T', { size: 14, b: 1 });
      var pts = [];
      for (var x = 104; x <= 430; x += 6) pts.push([x, 222 - 172 * Math.pow(44 / (x - 60), 1.6)]);
      s += poly(pts, { c: C.blue, w: 3 });
      var y1 = 222 - 172 * Math.pow(44 / 60, 1.6), y2 = 222 - 172 * Math.pow(44 / 270, 1.6);
      s += F.circle(120, y1, 7, { fill: C.green, c: '#fff', w: 2 }) + F.circle(330, y2, 7, { fill: C.red, c: '#fff', w: 2 });
      s += t(134, y1 - 6, '느리게 깎으면 오래 쓴다', { size: 14, b: 1, c: C.green });
      s += t(330, y2 - 26, '빠르게 깎으면 빨리 닳는다', { a: 'm', size: 14, b: 1, c: C.red });
      s += t(440, 70, 'V Tⁿ = C', { a: 'e', size: 22, b: 1 });
      return F.svg(480, 260, s);
    } },

  /* ═════════════ 5. 절삭유제 ═════════════ */
  lube: { cards: ['윤활 방법과 급유 방법'],
    cap: '윤활 방법 — 기름막이 두 면을 얼마나 갈라 놓느냐',
    draw: function () {
      var s = '', X = [0, 160, 320];
      var cfg = [{ yt: 84, yb: 116, amp: 4 }, { yt: 96, yb: 104, amp: 6 }, { yt: 96, yb: 104, amp: 6 }];
      X.forEach(function (x0, i) {
        var a = x0 + 14, b = x0 + 146, c = cfg[i];
        s += box(a, c.yt - 6, b - a, c.yb - c.yt + 12, { fill: C.blueL, c: 'none', r: 0, w: 0 });
        var top = zig(a, b, c.yt, 11, c.amp), bot = zig(a, b, c.yb, 11, c.amp, 1);
        s += poly([[a, 40]].concat(top, [[b, 40]]), { close: 1, fill: C.grayL, w: 1.6 });
        s += poly([[a, 152]].concat(bot, [[b, 152]]), { close: 1, fill: C.grayL, w: 1.6 });
        if (i === 2) { s += poly(top, { c: C.orange, w: 3.4 }) + poly(bot, { c: C.orange, w: 3.4 }); }
        if (i > 0) for (var k = 1; k < top.length; k += 4) s += dot(top[k][0], 100, 3.4, C.red);
      });
      s += t(80, 100, '기름막', { a: 'm', size: 13, b: 1, c: C.blue });
      s += arrow(370, 6, 370, 36, { c: C.red, head: 10 }) + arrow(430, 6, 430, 36, { c: C.red, head: 10 });
      var N = ['유체 윤활', '경계 윤활', '극압 윤활'], S = ['기름막이 완전히 가른다', '얇은 막 · 군데군데 닿음', '극압 첨가제의 피막'];
      X.forEach(function (x0, i) {
        s += t(x0 + 80, 178, N[i], { a: 'm', b: 1 });
        s += t(x0 + 80, 202, S[i], { a: 'm', size: 13, c: C.sub });
      });
      s += t(80, 226, '가장 좋다', { a: 'm', size: 13, b: 1, c: C.green });
      s += t(400, 226, '압력이 매우 높다', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 244, s);
    } },

  /* ═════════════ 7. 선반 ═════════════ */
  lathe: { cards: ['선반의 4대 주요부'],
    cap: '선반의 4대 주요부 — 주축대 · 왕복대 · 심압대 · 베드',
    draw: function () {
      var s = box(20, 192, 440, 24, { fill: C.grayM, r: 3 }) + t(400, 204, '베드', { a: 'm', b: 1, size: 15 });   /* 가운데는 에이프런이 덮어서 오른쪽에 */
      s += box(28, 84, 100, 108, { fill: C.blueL, c: C.blue, label: '주축대', ans: 1 });
      s += box(128, 100, 22, 76, { fill: C.grayM, r: 3 });
      s += callout(139, 102, 112, 60, '척', { a: 'e', size: 15 });
      s += box(150, 120, 194, 36, { fill: C.grayL, r: 2 }) + t(200, 129, '가공물', { a: 'm', size: 13 });   /* 중심선(y 138) 위쪽에 */
      s += line(140, 138, 364, 138, { dash: 'center', c: C.sub, w: 1 });
      s += box(362, 96, 90, 96, { fill: C.blueL, c: C.blue, label: '심압대', ans: 1 });
      s += poly([[362, 126], [362, 150], [344, 138]], { close: 1, fill: C.grayM, w: 1.4 });
      s += box(282, 144, 26, 16, { fill: C.grayM, r: 2, w: 1.2 });
      s += box(196, 160, 118, 26, { fill: C.orangeL, c: C.orange, r: 3, label: '새들', size: 13 });
      s += box(214, 186, 82, 42, { fill: C.orangeL, c: C.orange, r: 3, label: '에이프런', size: 13 });
      s += t(255, 250, '왕복대 = 새들 + 에이프런', { a: 'm', b: 1, c: C.orange, size: 15 });
      s += F.dim(150, 120, 344, 120, '센터 간 최대 거리', { off: 46 });
      return F.svg(480, 268, s);
    } },

  'lathe-size': { cards: ['선반의 크기를 나타내는 방법'],
    cap: '선반의 크기 — 스윙(깎을 수 있는 최대 지름) × 양 센터 사이 최대 거리',
    draw: function () {
      var s = t(120, 22, '앞에서 본 모습', { a: 'm', size: 13, c: C.sub }) + t(360, 22, '옆에서 본 모습', { a: 'm', size: 13, c: C.sub });
      s += divider(240, 12, 250);
      s += box(30, 200, 180, 20, { fill: C.grayM, r: 3, label: '베드', size: 14 });
      s += F.circle(120, 120, 74, { fill: C.blueL, c: C.blue, dash: '8 5' });
      s += line(108, 120, 132, 120, { w: 1.2 }) + line(120, 108, 120, 132, { w: 1.2 });
      s += F.dim(120, 46, 120, 194, '', { off: 92, side: -1, c: C.blue }) + t(206, 120, '스윙', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += t(92, 244, '스윙 =', { a: 'e', b: 1 }) + t(98, 244, '최대 지름', { b: 1, c: C.blue, ans: 1 });
      s += box(258, 200, 204, 20, { fill: C.grayM, r: 3 });
      s += box(262, 100, 44, 100, { fill: C.blueL, c: C.blue, r: 4 });
      s += box(414, 110, 44, 90, { fill: C.blueL, c: C.blue, r: 4 });
      s += poly([[306, 142], [322, 150], [306, 158]], { close: 1, fill: C.grayM, w: 1.2 });
      s += poly([[414, 142], [398, 150], [414, 158]], { close: 1, fill: C.grayM, w: 1.2 });
      s += F.dim(322, 150, 398, 150, '최대 길이', { off: 44 });
      s += t(360, 244, '양 센터 사이 최대 거리', { a: 'm', b: 1, size: 15 });
      s += t(240, 276, '크기 = 스윙 × 양 센터 사이 최대 거리', { a: 'm', size: 15, b: 1, c: C.orange });
      return F.svg(480, 294, s);
    } },

  bite: { cards: ['바이트의 각도'],
    cap: '바이트의 경사각(칩이 흐르는 윗면의 기울기)과 여유각(가공면과 스치지 않게 비운 각)',
    draw: function () {
      var s = poly([[20, 126], [240, 126], [240, 150], [460, 150], [460, 222], [20, 222]], { close: 1, fill: C.grayL, w: 1.8 });
      s += poly([[196, 126], [244.8, 126], [254, 80], [214, 72]], { close: 1, fill: C.orangeL, c: C.orange, w: 1.4 });
      s += t(226, 104, '칩', { a: 'm', size: 14, halo: false });
      s += poly([[240, 150], [262, 40], [440, 40], [440, 110]], { close: 1, fill: C.grayM, w: 1.8 });
      s += line(240, 150, 240, 30, { dash: 'hidden', c: C.sub, w: 1.2 });
      s += poly(arcPts(240, 150, 96, 96, -90, -78.7, 8), { c: C.blue, w: 2.4 });
      s += t(234, 44, '경사각', { a: 'e', b: 1, c: C.blue, ans: 1 });
      s += poly(arcPts(240, 150, 120, 120, -11.3, 0, 8), { c: C.green, w: 2.4 });
      s += t(368, 172, '여유각', { b: 1, c: C.green, ans: 1 });
      s += callout(251, 95, 300, 90, '경사면', { ans: 1 });
      s += callout(330, 132, 300, 196, '여유면', { a: 'e', ans: 1 });
      s += t(110, 180, '가공물', { a: 'm', size: 14, c: C.sub });
      s += arrow(330, 22, 280, 22, { c: C.sub, w: 1.8, head: 9 }) + t(338, 22, '공구가 가는 방향', { size: 13, c: C.sub });
      return F.svg(480, 236, s);
    } },

  center: { cards: ['센터와 부속품'],
    cap: '양 센터 작업(센터 60° · 돌리개 · 면판), 방진구, 맨드릴',
    draw: function () {
      var s = box(24, 40, 14, 108, { fill: C.grayM, r: 3 }) + t(31, 26, '면판', { a: 'm', size: 14, b: 1 });
      s += poly([[38, 92], [38, 108], [64, 100]], { close: 1, fill: C.grayM, w: 1.2 });
      s += box(64, 82, 280, 36, { fill: C.grayL, r: 2 });
      s += t(220, 100, '가공물', { a: 'm', size: 14, c: C.sub });
      s += poly([[89, 70], [89, 54], [38, 54]], { c: C.orange, w: 4 });
      s += box(80, 70, 18, 60, { fill: C.orangeL, c: C.orange, r: 3 });
      s += callout(98, 76, 132, 50, '돌리개', { c: C.orange, tc: C.orange, b: 1, ans: 1 });
      s += poly([[370, 85], [370, 115], [344, 100]], { close: 1, fill: C.grayM, w: 1.2 });
      s += box(370, 80, 80, 40, { fill: C.blueL, c: C.blue, label: '심압대', size: 14 });
      s += poly(arcPts(344, 100, 18, 18, -30, 30, 8), { c: C.red, w: 2 });
      s += callout(362, 92, 392, 56, '센터 60°', { b: 1, c: C.red, tc: C.red, ans: 1 });
      s += line(16, 158, 464, 158, { c: C.grayM, w: 1.4, dash: '6 5' });
      /* 방진구 */
      var R = Math.PI / 180, cx = 110, cy = 228;
      s += F.circle(cx, cy, 54, { fill: 'none', c: C.grayM, w: 12 });
      [-90, 150, 30].forEach(function (a) {
        s += line(cx + 48 * Math.cos(a * R), cy + 48 * Math.sin(a * R), cx + 25 * Math.cos(a * R), cy + 25 * Math.sin(a * R), { c: C.blue, w: 7 });
      });
      s += F.circle(cx, cy, 22, { fill: C.grayL });
      s += t(cx, 304, '방진구', { a: 'm', b: 1 }) + t(cx, 326, '가늘고 긴 가공물을 받친다', { a: 'm', size: 13, c: C.sub });
      /* 맨드릴 */
      s += box(300, 196, 100, 62, { fill: C.blueL, c: C.blue, r: 3 });
      s += box(250, 220, 210, 14, { fill: C.grayM, r: 3 });
      s += callout(310, 200, 290, 180, '구멍 뚫린 가공물', { size: 13, a: 'e' });
      s += t(355, 304, '맨드릴(심봉)', { a: 'm', b: 1 }) + t(355, 326, '구멍에 끼워 바깥을 깎는다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 344, s);
    } },

  taper: { cards: ['테이퍼 깎는 방법'],
    cap: '심압대 편위 — 심압대를 e 만큼 옮겨 축을 기울이면 테이퍼가 깎인다',
    draw: function () {
      var s = poly([[60, 70], [220, 70], [400, 85], [400, 135], [220, 150], [60, 150]], { close: 1, fill: C.grayL, w: 2.2 });
      s += line(40, 110, 420, 110, { dash: 'center', c: C.sub, w: 1 });
      s += F.dim(60, 70, 60, 150, '', { off: 24 }) + t(24, 110, 'D', { a: 'e', b: 1 });
      s += F.dim(400, 85, 400, 135, '', { off: 26, side: -1 }) + t(436, 110, 'd', { b: 1 });
      s += F.dim(220, 70, 400, 70, 'ℓ (테이퍼 길이)', { off: 30 });
      s += F.dim(60, 150, 400, 150, 'L (전체 길이)', { off: 30, side: -1 });
      s += line(40, 250, 420, 250, { dash: 'center', c: C.sub, w: 1 });
      s += line(60, 250, 400, 226, { dash: 'center', c: C.blue, w: 1.6 });
      s += poly([[40, 242], [40, 258], [56, 250]], { close: 1, fill: C.grayM, w: 1.2 });
      s += poly([[420, 218], [420, 234], [404, 226]], { close: 1, fill: C.blue, c: C.blue, w: 1.2 });
      s += F.dim(420, 226, 420, 250, '', { off: 24, side: -1, c: C.red }) + t(452, 238, 'e', { b: 1, c: C.red });
      s += t(396, 206, '심압대 편위', { a: 'e', b: 1, c: C.blue, ans: 1 });
      s += t(76, 276, '주축 쪽 센터', { size: 13, c: C.sub });
      s += t(240, 318, 'e = (D − d) × L ÷ (2 ℓ)', { a: 'm', size: 18, b: 1, ans: 1 });
      return F.svg(480, 336, s);
    } },

  /* ═════════════ 8. 밀링 ═════════════ */
  'mill-types': { cards: ['밀링 머신의 종류'],
    cap: '수평 밀링은 주축이 가로, 수직 밀링은 주축이 세로',
    draw: function () {
      var s = divider(240, 12, 270), x0 = 0;
      s += box(x0 + 20, 34, 40, 176, { fill: C.grayM, r: 3 });
      s += box(x0 + 60, 34, 150, 16, { fill: C.grayM, r: 3 });
      s += line(x0 + 60, 84, x0 + 206, 84, { c: C.blue, w: 5 });
      s += box(x0 + 104, 70, 50, 28, { fill: C.blueL, c: C.blue, r: 4 });
      for (var k = 112; k < 154; k += 8) s += line(x0 + k, 72, x0 + k, 96, { c: C.blue, w: 1 });
      s += t(x0 + 129, 61, '커터', { a: 'm', size: 13, b: 1, c: C.blue });
      s += t(x0 + 190, 100, '주축', { a: 'm', size: 14, b: 1, c: C.blue });
      s += box(x0 + 96, 98, 70, 18, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(x0 + 70, 116, 150, 14, { fill: C.grayL, r: 2 }) + t(x0 + 214, 123, '테이블', { a: 'e', size: 13 });
      s += box(x0 + 60, 130, 110, 46, { fill: C.grayL, label: '니', size: 15, ans: 1 });
      s += box(x0 + 14, 210, 212, 12, { fill: C.grayM, r: 2 });
      s += t(x0 + 120, 246, '수평 밀링', { a: 'm', b: 1 }) + t(x0 + 120, 268, '주축 가로 · 평면·홈·절단', { a: 'm', size: 13, c: C.sub });
      x0 = 240;
      s += box(x0 + 20, 60, 40, 150, { fill: C.grayM, r: 3 });
      s += box(x0 + 20, 34, 150, 34, { fill: C.grayM, r: 3 });
      s += line(x0 + 140, 68, x0 + 140, 90, { c: C.blue, w: 5 });
      s += box(x0 + 132, 90, 16, 32, { fill: C.blueL, c: C.blue, r: 2 });
      for (var y = 94; y < 120; y += 8) s += line(x0 + 132, y + 6, x0 + 148, y, { c: C.blue, w: 1 });
      s += t(x0 + 156, 104, '엔드밀', { size: 14, b: 1, c: C.blue });
      s += box(x0 + 100, 122, 80, 18, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(x0 + 70, 140, 150, 14, { fill: C.grayL, r: 2 }) + t(x0 + 214, 147, '테이블', { a: 'e', size: 13 });
      s += box(x0 + 60, 154, 110, 46, { fill: C.grayL, label: '니', size: 15, ans: 1 });
      s += box(x0 + 14, 210, 212, 12, { fill: C.grayM, r: 2 });
      s += t(x0 + 120, 246, '수직 밀링', { a: 'm', b: 1 }) + t(x0 + 120, 268, '주축 세로 · 엔드밀·키홈', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 286, s);
    } },

  updown: { cards: ['상향 절삭과 하향 절삭'],
    cap: '상향 절삭은 날과 이송이 반대, 하향 절삭은 같은 방향 (맞닿는 자리에서 비교)',
    draw: function () {
      var s = divider(240, 12, 276), R = Math.PI / 180;
      [120, 360].forEach(function (cx, j) {
        var up = j === 0, cy = 84;
        s += box(cx - 100, 132, 200, 34, { fill: C.grayL, r: 2 });
        for (var i = 0; i < 8; i++) {
          var a = i * 45, lean = up ? 8 : -8;
          s += poly([[cx + 42 * Math.cos((a - 10) * R), cy + 42 * Math.sin((a - 10) * R)],
            [cx + 54 * Math.cos((a + lean) * R), cy + 54 * Math.sin((a + lean) * R)],
            [cx + 42 * Math.cos((a + 10) * R), cy + 42 * Math.sin((a + 10) * R)]], { close: 1, fill: C.blue, c: C.blue, w: 1 });
        }
        s += F.circle(cx, cy, 44, { fill: C.blueL, c: C.blue }) + F.circle(cx, cy, 10, { fill: '#fff', c: C.blue });
        s += up ? turn(cx, cy, 66, 66, -150, -40, { c: C.sub, w: 2 }) : turn(cx, cy, 66, 66, -40, -150, { c: C.sub, w: 2 });
        s += up ? arrow(cx + 26, 152, cx - 26, 152, { c: C.red }) : arrow(cx - 26, 152, cx + 26, 152, { c: C.red });
        s += t(cx - 36, 152, '날', { a: 'e', size: 14, b: 1, c: C.red });
        s += arrow(cx - 26, 186, cx + 26, 186, { c: C.green }) + t(cx - 36, 186, '이송', { a: 'e', size: 14, b: 1, c: C.green });
        s += t(cx, 216, up ? '상향 절삭' : '하향 절삭', { a: 'm', b: 1, size: 17, ans: 1 });
        s += t(cx, 240, up ? '회전과 이송이 반대' : '회전과 이송이 같은 방향', { a: 'm', size: 14, ans: 1 });
        s += t(cx, 262, up ? '표면이 거칠다 · 백래시 영향 없음' : '표면이 곱다 · 백래시 제거 필요', { a: 'm', size: 13, c: C.sub, ans: 1 });
      });
      return F.svg(480, 280, s);
    } },

  index: { cards: ['분할법'],
    cap: '단식 분할 — 크랭크를 40 바퀴 돌리면 웜·웜휠(40:1)을 거쳐 가공물이 1 바퀴',
    draw: function () {
      var s = '', R = Math.PI / 180;
      s += F.circle(84, 190, 54, { fill: C.grayL });
      for (var i = 0; i < 18; i++) s += F.circle(84 + 42 * Math.cos(i * 20 * R), 190 + 42 * Math.sin(i * 20 * R), 3, { fill: '#fff', c: C.sub, w: 1 });
      s += line(84, 190, 200, 190, { c: C.grayM, w: 6 });
      s += line(84, 190, 113.7, 160.3, { c: C.orange, w: 5 }) + F.circle(113.7, 160.3, 7, { fill: C.orange, c: C.orange });
      s += dot(84, 190, 5);
      s += F.circle(330, 114, 60, { fill: C.blueL, c: C.blue });
      for (var k = 0; k < 40; k++) s += line(330 + 60 * Math.cos(k * 9 * R), 114 + 60 * Math.sin(k * 9 * R),
        330 + 67 * Math.cos(k * 9 * R), 114 + 67 * Math.sin(k * 9 * R), { c: C.blue, w: 1.6 });
      s += F.circle(330, 114, 22, { fill: '#fff', c: C.blue, label: '가공물', size: 13 });
      s += box(200, 180, 190, 28, { fill: C.grayL, r: 6 });
      for (var x = 210; x < 384; x += 14) s += line(x, 182, x + 10, 206, { c: C.sub, w: 1.4 });
      s += t(84, 262, '분할판', { a: 'm', b: 1, size: 15 });
      s += callout(116, 158, 150, 136, '분할 크랭크', { c: C.orange, tc: C.orange, b: 1 });
      s += t(295, 230, '웜 (1줄)', { a: 'm', size: 15, b: 1 });
      s += t(404, 60, '웜휠', { b: 1, c: C.blue }) + t(404, 82, '잇수 40', { size: 14, c: C.blue, ans: 1 });
      s += t(18, 28, '크랭크 40 회전 = 가공물 1 회전', { size: 15, b: 1, ans: 1 });
      s += t(18, 58, 'n = 40 ÷ N', { size: 19, b: 1, c: C.blue, ans: 1 });
      s += t(18, 84, 'N = 20 등분 → 크랭크 2 회전', { size: 13, c: C.sub, ans: 1 });
      return F.svg(480, 280, s);
    } },

  cutters: { cards: ['밀링 커터와 엔드밀'],
    cap: '정면 밀링 커터(넓은 평면) · 엔드밀(홈) · 더브테일 홈',
    draw: function () {
      var s = divider(160, 14, 196) + divider(320, 14, 196);
      s += box(72, 24, 16, 34, { fill: C.grayM, r: 2 });
      s += box(24, 58, 112, 26, { fill: C.blueL, c: C.blue, r: 4 });
      for (var x = 30; x <= 124; x += 16) s += poly([[x, 84], [x + 5, 93], [x + 10, 84]], { close: 1, fill: C.blue, c: C.blue, w: 1 });
      s += box(14, 96, 132, 40, { fill: C.grayL, r: 2 });
      s += t(80, 164, '정면 밀링 커터', { a: 'm', b: 1, size: 15 }) + t(80, 188, '넓은 평면', { a: 'm', size: 13, c: C.sub });
      s += box(174, 96, 132, 40, { fill: C.grayL, r: 2 });
      s += box(226, 96, 28, 26, { fill: '#fff', r: 0, w: 1.2 });
      s += box(232, 24, 16, 42, { fill: C.grayM, r: 2 });
      s += box(226, 64, 28, 58, { fill: C.blueL, c: C.blue, r: 3 });
      for (var y = 68; y < 118; y += 12) s += line(226, y + 8, 254, y, { c: C.blue, w: 1.2 });
      s += t(240, 164, '엔드밀', { a: 'm', b: 1, size: 15 }) + t(240, 188, '홈 · 키홈 · 좁은 평면', { a: 'm', size: 13, c: C.sub });
      s += box(334, 60, 132, 76, { fill: C.grayL, r: 2 });
      s += poly([[380, 59], [420, 59], [436, 100], [364, 100]], { close: 1, fill: '#fff', w: 1.8 });
      s += box(393, 26, 14, 46, { fill: C.grayM, r: 2 });
      s += poly([[366, 98], [434, 98], [418, 70], [382, 70]], { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      s += t(400, 164, '더브테일 홈', { a: 'm', b: 1, size: 15 }) + t(400, 188, '비둘기 꼬리 모양', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 206, s);
    } },

  /* ═════════════ 9. 연삭 ═════════════ */
  'self-sharpen': { cards: ['연삭 가공의 특징'],
    cap: '자생 작용 — 무뎌진 입자가 떨어져 나가고 그 밑의 새 입자가 날이 된다',
    draw: function () {
      var s = t(240, 24, '자생 작용', { a: 'm', b: 1, size: 17, c: C.green, ans: 1 });
      [0, 160, 320].forEach(function (x0, i) {
        s += box(x0 + 14, 110, 132, 60, { fill: C.grayL, r: 3 });
        s += poly([[x0 + 30, 140], [x0 + 40, 128], [x0 + 52, 140], [x0 + 42, 152]], { close: 1, fill: C.sub, c: C.ink, w: 1 });
        s += poly([[x0 + 106, 146], [x0 + 118, 132], [x0 + 130, 146], [x0 + 118, 158]], { close: 1, fill: C.sub, c: C.ink, w: 1 });
        if (i === 0) s += poly([[x0 + 60, 111], [x0 + 72, 82], [x0 + 80, 96], [x0 + 92, 78], [x0 + 100, 111]], { close: 1, fill: C.sub, c: C.ink, w: 1.4 });
        if (i === 1) s += poly([[x0 + 60, 111], [x0 + 66, 94], [x0 + 96, 94], [x0 + 100, 111]], { close: 1, fill: C.sub, c: C.ink, w: 1.4 }) +
          line(x0 + 66, 94, x0 + 96, 94, { c: C.red, w: 3.4 });
        if (i < 2) s += poly([[x0 + 66, 130], [x0 + 78, 114], [x0 + 92, 126], [x0 + 84, 140], [x0 + 70, 140]], { close: 1, fill: C.sub, c: C.ink, w: 1 });
        if (i === 2) {
          s += poly([[x0 + 104, 66], [x0 + 110, 52], [x0 + 134, 52], [x0 + 138, 66]], { close: 1, fill: C.sub, c: C.ink, w: 1, op: 0.6 });
          s += arrow(x0 + 96, 96, x0 + 112, 74, { c: C.sub, w: 1.6, head: 8 });
          s += poly([[x0 + 64, 111], [x0 + 74, 88], [x0 + 82, 100], [x0 + 90, 84], [x0 + 98, 111]], { close: 1, fill: C.sub, c: C.green, w: 2.4 });
        }
        s += F.num(x0 + 26, 62, String(i + 1), { c: i === 1 ? C.red : (i === 2 ? C.green : C.blue) });
        if (i < 2) s += arrow(x0 + 146, 140, x0 + 174, 140, { c: C.sub, w: 1.8, head: 9 });
      });
      s += t(80, 200, '입자가 날이\n되어 깎는다', { a: 'm', size: 14 });
      s += t(240, 200, '입자가\n무뎌진다', { a: 'm', size: 14, c: C.red });
      s += t(400, 200, '떨어져 나가고\n새 날이 나온다', { a: 'm', size: 14, b: 1, c: C.green });
      return F.svg(480, 230, s);
    } },

  wheel: { cards: ['연삭 숫돌의 3요소'],
    cap: '연삭 숫돌의 3요소 — 입자 · 결합제 · 기공 (숫돌 표면을 크게 본 그림)',
    draw: function () {
      var s = F.circle(70, 120, 52, { fill: C.grayL, w: 2 }) + dot(70, 120, 4);
      s += box(98, 86, 20, 20, { fill: 'none', c: C.blue, w: 1.6, r: 2 });
      s += line(118, 86, 150, 30, { c: C.blue, w: 1 }) + line(118, 106, 150, 210, { c: C.blue, w: 1 });
      s += box(150, 30, 200, 180, { fill: C.orangeL, c: C.blue, r: 6 });
      [[226, 90], [296, 108], [236, 164], [176, 150], [318, 44], [330, 190]].forEach(function (p) {
        s += ell(p[0], p[1], 11, 8, { fill: '#fff', c: C.line, w: 1 });
      });
      [[180, 60], [250, 56], [310, 80], [200, 116], [270, 134], [326, 156], [190, 186], [262, 190]].forEach(function (p, i) {
        var q = [], k;
        for (k = 0; k < 6; k++) { var a = (k * 60 + i * 17) * Math.PI / 180, r = 13 + ((k + i) % 3) * 3; q.push([p[0] + r * Math.cos(a), p[1] + r * Math.sin(a)]); }
        s += poly(q, { close: 1, fill: C.sub, c: C.ink, w: 1 });
      });
      s += callout(318, 84, 364, 50, '입자', { b: 1, ans: 1 }) + t(370, 72, '실제로 깎는다', { size: 13, c: C.sub });
      s += callout(302, 110, 364, 112, '기공', { b: 1 }) + t(370, 134, '칩이 빠질 길', { size: 13, c: C.sub });
      s += callout(300, 172, 364, 172, '결합제', { b: 1, ans: 1 }) + t(370, 194, '입자를 붙든다', { size: 13, c: C.sub });
      return F.svg(480, 226, s);
    } },

  'wheel-mark': { cards: ['연삭 숫돌 표시 5요소'],
    cap: '숫돌 표시 WA 60 K 5 V 읽기 — 입자 · 입도 · 결합도 · 조직 · 결합제 순서',
    draw: function () {
      var s = '', L = ['WA', '60', 'K', '5', 'V'], N = ['입자', '입도', '결합도', '조직', '결합제'],
        M = ['백색\n알루미나', '60번\n(클수록 곱다)', 'A쪽 무름\nZ쪽 단단', '4~6\n= 중간', '비트리\n파이드'];
      L.forEach(function (l, i) {
        var cx = 56 + i * 92;
        s += box(cx - 38, 22, 76, 52, { fill: C.blueL, c: C.blue, label: l, size: 26 });
        s += arrow(cx, 78, cx, 98, { c: C.blue, w: 1.6, head: 9 });
        s += t(cx, 116, N[i], { a: 'm', b: 1, ans: 1 });
        s += t(cx, 152, M[i], { a: 'm', size: 13, c: C.sub, ans: 1 });
      });
      s += t(240, 198, '순서 : 입자 — 입도 — 결합도 — 조직 — 결합제', { a: 'm', size: 14, b: 1, ans: 1 });
      return F.svg(480, 216, s);
    } },

  dressing: { cards: ['무딤 · 눈메움 · 드레싱 · 트루잉'],
    cap: '무딤 · 눈메움(숫돌이 안 깎이는 상태) 과 드레싱 · 트루잉(바로잡는 작업)',
    draw: function () {
      var s = divider(240, 10, 256) + line(10, 130, 470, 130, { c: C.grayM, w: 1.4, dash: '6 5' });
      function band(x0, y0) { return box(x0 + 20, y0 + 62, 200, 30, { fill: C.grayL, r: 2 }); }
      function sharp(x0, y0) {
        var o = '';
        for (var i = 0; i < 5; i++) { var g = x0 + 40 + i * 40; o += poly([[g - 12, y0 + 62], [g - 2, y0 + 44], [g + 12, y0 + 62]], { close: 1, fill: C.sub, c: C.ink, w: 1 }); }
        return o;
      }
      /* 무딤 */
      s += band(0, 0);
      for (var i = 0; i < 5; i++) {
        var g = 40 + i * 40;
        s += poly([[g - 12, 62], [g - 8, 52], [g + 8, 52], [g + 12, 62]], { close: 1, fill: C.sub, c: C.ink, w: 1 }) + line(g - 8, 52, g + 8, 52, { c: C.red, w: 3 });
      }
      s += t(120, 22, '무딤 (글레이징)', { a: 'm', b: 1 }) + t(120, 112, '무뎌진 입자가 안 떨어진다', { a: 'm', size: 13, c: C.sub });
      /* 눈메움 */
      s += band(240, 0) + sharp(240, 0);
      for (var j = 0; j < 5; j++) s += ell(240 + 60 + j * 40, 77, 8, 6, { fill: C.red, c: C.red });
      s += t(360, 22, '눈메움 (로딩)', { a: 'm', b: 1 }) + t(360, 112, '기공이 칩으로 막힌다', { a: 'm', size: 13, c: C.sub });
      /* 드레싱 */
      s += band(0, 130) + sharp(0, 130);
      s += line(206, 146, 180, 170, { c: C.grayM, w: 8 }) + poly([[180, 164], [186, 172], [176, 178], [172, 170]], { close: 1, fill: C.blue, c: C.blue, w: 1 });
      s += arrow(160, 150, 112, 150, { c: C.blue, w: 1.8, head: 9 });
      s += t(60, 152, '드레싱', { a: 'm', b: 1, ans: 1 });
      s += t(120, 242, '드레서로 새 날을 세운다', { a: 'm', size: 13, c: C.sub });
      /* 트루잉 */
      var pts = [], R = Math.PI / 180;
      for (var k = 0; k < 16; k++) { var rr = 30 + ((k % 3) - 1) * 5; pts.push([360 + rr * Math.cos(k * 22.5 * R), 196 + rr * Math.sin(k * 22.5 * R)]); }
      s += poly(pts, { close: 1, c: C.red, w: 1.8, dash: '5 4' });
      s += F.circle(360, 196, 30, { fill: 'none', c: C.blue, w: 2.4 });
      s += t(360, 152, '트루잉', { a: 'm', b: 1, ans: 1 }) + t(360, 242, '찌그러진 모양을 바로잡는다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 258, s);
    } },

  centerless: { cards: ['연삭기의 종류와 연삭 균열'],
    cap: '센터리스 연삭 — 센터 없이 연삭 숫돌 · 조정 숫돌 · 받침판 사이에서 가공물을 돌린다',
    draw: function () {
      var s = F.circle(110, 130, 90, { fill: C.grayL, w: 2 }) + t(100, 140, '연삭 숫돌', { a: 'm', b: 1 });
      s += F.circle(306, 130, 60, { fill: C.blueL, c: C.blue, w: 2 }) + t(316, 144, '조정 숫돌', { a: 'm', b: 1, size: 15 });
      s += poly([[210, 138], [238, 132], [238, 224], [210, 224]], { close: 1, fill: C.grayM, w: 1.4 });
      s += F.circle(224, 112, 24, { fill: C.orangeL, c: C.orange, w: 2 });
      s += callout(234, 94, 262, 40, '가공물', { c: C.orange, tc: C.orange, b: 1 });
      s += turn(110, 130, 104, 104, -160, -110, { c: C.red, w: 2.2 });
      s += turn(306, 130, 74, 74, -70, -20, { c: C.red, w: 2.2 });
      s += turn(224, 112, 34, 34, -40, -120, { c: C.red, w: 1.8, head: 9 });
      s += t(224, 244, '받침판', { a: 'm', b: 1, size: 15 });
      s += t(470, 28, '센터리스 연삭', { a: 'e', b: 1, size: 17, c: C.blue, ans: 1 });
      s += t(240, 278, '센터 없이 받쳐 돌린다 — 가늘고 긴 · 속이 빈 가공물에 유리', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 296, s);
    } },

  /* ═════════════ 10. 드릴링 · 기타 ═════════════ */
  'drill-ops': { cards: ['드릴링 머신으로 하는 가공'],
    cap: '드릴링 머신으로 하는 가공 7가지 — 구멍의 단면',
    draw: function () {
      var s = '', cells = [
        { n: '드릴링', u: '구멍 뚫기' }, { n: '리밍', u: '정밀하게 다듬기', ans: 1 }, { n: '태핑', u: '암나사 내기' }, { n: '보링', u: '구멍 넓히기', ans: 1 },
        { n: '카운터 보링', u: '볼트 머리 묻기' }, { n: '카운터 싱킹', u: '접시머리 자리' }, { n: '스폿 페이싱', u: '볼트 자리 평평히' }];
      cells.forEach(function (c, i) {
        var x0 = i < 4 ? i * 120 : 60 + (i - 4) * 120, y0 = i < 4 ? 0 : 150, bx = x0 + 14, bt = y0 + 20, bb = y0 + 84, cx = x0 + 60, h = '';
        s += box(bx, bt, 92, 64, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(bx, bt, 92, 64, { gap: 8, c: C.line });
        var W = { fill: '#fff', w: 1.6 };
        if (i === 0) h = poly([[cx - 14, bt - 1], [cx - 14, bb - 22], [cx, bb - 12], [cx + 14, bb - 22], [cx + 14, bt - 1]], W);
        if (i === 1) h = poly([[cx - 15, bt - 1], [cx - 15, bb + 1], [cx + 15, bb + 1], [cx + 15, bt - 1]], W) +
          line(cx - 15, bt, cx - 15, bb, { c: C.blue, w: 3 }) + line(cx + 15, bt, cx + 15, bb, { c: C.blue, w: 3 });
        if (i === 2) {
          var L = [], Rt = [];
          for (var y = bt, k = 0; y <= bb; y += 6, k++) { L.push([k % 2 ? cx - 16 : cx - 11, y]); Rt.push([k % 2 ? cx + 16 : cx + 11, y]); }
          h = poly([[cx - 11, bt - 1]].concat(L, [[cx - 11, bb + 1], [cx + 11, bb + 1]], Rt.reverse(), [[cx + 11, bt - 1]]), W);
        }
        if (i === 3) h = poly([[cx - 20, bt - 1], [cx - 20, bb + 1], [cx + 20, bb + 1], [cx + 20, bt - 1]], W) +
          line(cx - 10, bt, cx - 10, bb, { dash: '4 3', c: C.sub, w: 1.2 }) + line(cx + 10, bt, cx + 10, bb, { dash: '4 3', c: C.sub, w: 1.2 }) +
          arrow(cx - 8, (bt + bb) / 2, cx - 18, (bt + bb) / 2, { c: C.blue, w: 1.4, head: 7 }) + arrow(cx + 8, (bt + bb) / 2, cx + 18, (bt + bb) / 2, { c: C.blue, w: 1.4, head: 7 });
        if (i === 4) h = poly([[cx - 24, bt - 1], [cx - 24, bt + 22], [cx - 11, bt + 22], [cx - 11, bb + 1], [cx + 11, bb + 1], [cx + 11, bt + 22], [cx + 24, bt + 22], [cx + 24, bt - 1]], W);
        if (i === 5) h = poly([[cx - 24, bt - 1], [cx - 11, bt + 13], [cx - 11, bb + 1], [cx + 11, bb + 1], [cx + 11, bt + 13], [cx + 24, bt - 1]], W);
        if (i === 6) h = poly([[cx - 24, bt - 1], [cx - 24, bt + 8], [cx - 10, bt + 8], [cx - 10, bb + 1], [cx + 10, bb + 1], [cx + 10, bt + 8], [cx + 24, bt + 8], [cx + 24, bt - 1]], W) +
          poly(zig(bx, cx - 26, bt, 7, 3)) + poly(zig(cx + 26, bx + 92, bt, 7, 3));
        s += h;
        s += t(cx, bb + 22, c.n, { a: 'm', b: 1, size: 15, ans: c.ans });
        s += t(cx, bb + 44, c.u, { a: 'm', size: 13, c: C.sub });
      });
      return F.svg(480, 298, s);
    } },

  tap: { cards: ['탭 작업과 나사'],
    cap: '탭은 1번 → 2번 → 3번 순서로, 탭 구멍 지름은 d = D − p',
    draw: function () {
      var s = divider(240, 12, 290);
      [[50, 60, '1번', '황삭'], [120, 30, '2번', '중간'], [190, 10, '3번', '다듬질']].forEach(function (q) {
        var x = q[0], ch = q[1];
        s += box(x - 6, 22, 12, 12, { fill: C.grayM, r: 1, w: 1 }) + box(x - 8, 34, 16, 46, { fill: C.grayM, r: 2, w: 1.2 });
        s += poly([[x - 12, 80], [x - 12, 200 - ch], [x - 5, 200], [x + 5, 200], [x + 12, 200 - ch], [x + 12, 80]], { close: 1, fill: C.grayL, w: 1.6 });
        for (var y = 86; y < 200 - ch; y += 8) s += line(x - 12, y + 3, x + 12, y - 3, { c: C.sub, w: 1 });
        s += poly([[x - 12, 200 - ch], [x - 5, 200], [x + 5, 200], [x + 12, 200 - ch]], { close: 1, fill: C.orangeL, c: C.orange, w: 1.4 });
        s += t(x, 222, q[2], { a: 'm', b: 1 }) + t(x, 244, q[3], { a: 'm', size: 13, c: C.sub });
      });
      s += t(120, 272, '주황 = 끝이 가늘어진 부분', { a: 'm', size: 13, c: C.orange });
      /* 탭 구멍 단면 */
      s += box(270, 40, 180, 160, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(270, 40, 180, 160, { gap: 9, c: C.line });
      var Lp = [], Rp = [];
      for (var k = 0; k <= 20; k++) { var y2 = 40 + k * 8; Lp.push([k % 2 ? 342 : 330, y2]); Rp.push([k % 2 ? 378 : 390, y2]); }
      s += poly(Lp.concat(Rp.reverse()), { close: 1, fill: '#fff', w: 1.6 });
      s += line(342, 40, 342, 200, { dash: '4 3', c: C.blue, w: 1 }) + line(378, 40, 378, 200, { dash: '4 3', c: C.blue, w: 1 });
      s += F.dim(330, 40, 390, 40, 'D', { off: 18 });
      s += F.dim(342, 200, 378, 200, 'd', { off: 18, side: -1, c: C.blue });
      s += poly([[318, 88], [312, 88], [312, 104], [318, 104]], { c: C.red, w: 1.6 }) + t(304, 96, 'p', { a: 'e', b: 1, c: C.red, ans: 1 });
      s += t(360, 256, 'd = D − p', { a: 'm', size: 20, b: 1, ans: 1 });
      s += t(360, 280, '탭 구멍(하부 구멍) 지름', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 298, s);
    } },

  shaper: { cards: ['셰이퍼 · 플레이너 · 슬로터'],
    cap: '무엇이 왕복하나 — 셰이퍼는 공구(수평), 플레이너는 가공물, 슬로터는 공구(수직)',
    draw: function () {
      var s = divider(160, 12, 256) + divider(320, 12, 256), x0 = 0;
      s += box(x0 + 14, 70, 50, 120, { fill: C.grayM, r: 3 });
      s += box(x0 + 30, 50, 110, 20, { fill: C.blueL, c: C.blue, r: 3 });
      s += box(x0 + 128, 70, 10, 24, { fill: C.grayM, r: 1, w: 1.2 });
      s += box(x0 + 90, 96, 60, 20, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(x0 + 70, 116, 86, 24, { fill: C.grayL, r: 2 });
      s += arrow(x0 + 40, 34, x0 + 130, 34, { c: C.red, both: 1 });
      x0 = 160;
      s += box(x0 + 14, 40, 16, 140, { fill: C.grayM, r: 3 });
      s += box(x0 + 30, 50, 100, 12, { fill: C.grayM, r: 2 });
      s += box(x0 + 72, 62, 12, 54, { fill: C.grayM, r: 1, w: 1.2 });
      s += box(x0 + 40, 116, 76, 24, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(x0 + 8, 140, 144, 16, { fill: C.grayL, r: 2 });
      s += arrow(x0 + 20, 176, x0 + 140, 176, { c: C.red, both: 1 });
      x0 = 320;
      s += box(x0 + 14, 40, 40, 150, { fill: C.grayM, r: 3 });
      s += box(x0 + 54, 50, 26, 16, { fill: C.grayM, r: 2 });
      s += box(x0 + 80, 40, 20, 70, { fill: C.blueL, c: C.blue, r: 3 });
      s += box(x0 + 86, 110, 8, 18, { fill: C.grayM, r: 1, w: 1.2 });
      s += box(x0 + 66, 128, 54, 32, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(x0 + 54, 160, 96, 16, { fill: C.grayL, r: 2 });
      s += arrow(x0 + 128, 44, x0 + 128, 104, { c: C.red, both: 1 });
      var N = ['셰이퍼', '플레이너', '슬로터'], A = ['공구가 수평 왕복', '가공물이 왕복', '공구가 수직 왕복'], B = ['작은 평면', '큰 평면', '키홈 · 스플라인'];
      [0, 1, 2].forEach(function (i) {
        s += t(80 + i * 160, 206, N[i], { a: 'm', b: 1, ans: 1 });
        s += t(80 + i * 160, 228, A[i], { a: 'm', size: 13, b: 1, c: C.red });
        s += t(80 + i * 160, 248, B[i], { a: 'm', size: 13, c: C.sub });
      });
      return F.svg(480, 264, s);
    } },

  broach: { cards: ['브로칭과 기어 절삭'],
    cap: '브로칭 — 날이 차례로 조금씩 커지는 브로치를 한 번 통과시켜 완성한다',
    draw: function () {
      var s = box(250, 50, 80, 54, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(250, 50, 80, 54, { gap: 8, c: C.line });
      s += box(250, 140, 80, 50, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(250, 140, 80, 50, { gap: 8, c: C.line });
      for (var i = 0; i < 17; i++) {
        var x = 130 + i * 16, h = Math.min(4 + i * 1.2, 19);
        s += poly([[x, 122], [x + 10, 122 - h], [x + 16, 122]], { close: 1, fill: C.blueL, c: C.blue, w: 1.2 });
      }
      s += box(40, 122, 400, 18, { fill: C.grayL, r: 4, label: '브로치', size: 13, b: 0 });
      s += arrow(118, 96, 44, 96, { c: C.red }) + t(80, 76, '당긴다 (인발식)', { a: 'm', b: 1, c: C.red, size: 14 });
      s += t(360, 30, '날이 차례로 조금씩 커진다', { a: 'm', size: 14, b: 1, c: C.blue });
      s += arrow(340, 44, 430, 44, { c: C.blue, w: 1.6, head: 9 });
      s += t(290, 206, '가공물', { a: 'm', size: 13, c: C.sub });
      s += t(240, 232, '한 번 통과시키면 가공이 끝난다', { a: 'm', size: 14 });
      return F.svg(480, 250, s);
    } },

  /* ═════════════ 11. 정밀 · 특수가공 ═════════════ */
  lapping: { cards: ['래핑'],
    cap: '래핑 — 랩과 가공물 사이에 랩제를 넣고 눌러 문질러 거울면을 만든다',
    draw: function () {
      var s = box(40, 150, 400, 30, { fill: C.grayM, r: 3, label: '랩 (주철)', size: 15, ans: 1 });
      for (var x = 56; x < 428; x += 9) s += dot(x, 146 - (x % 3), 2.6, C.orange);
      s += box(160, 96, 160, 46, { fill: C.blueL, c: C.blue, r: 4, label: '가공물' });
      s += arrow(200, 46, 200, 92, { c: C.red }) + arrow(280, 46, 280, 92, { c: C.red });
      s += t(240, 34, '누른다', { a: 'm', b: 1, c: C.red, size: 15 });
      s += arrow(330, 118, 392, 118, { c: C.blue, both: 1, w: 1.8, head: 9 }) + t(362, 100, '문지른다', { a: 'm', size: 13, b: 1, c: C.blue });
      s += callout(96, 145, 60, 110, '랩제', { a: 'e', b: 1, c: C.orange, tc: C.orange });
      s += t(60, 132, 'SiC · Al₂O₃', { a: 'm', size: 13, c: C.sub });
      s += t(240, 210, '거울면처럼 매끈해진다', { a: 'm', b: 1, c: C.green });
      s += t(240, 236, '습식 : 랩제 + 래핑유 · 건식 : 더 정밀한 다듬질', { a: 'm', size: 13, c: C.sub, ans: 1 });
      return F.svg(480, 254, s);
    } },

  honing: { cards: ['호닝과 슈퍼피니싱'],
    cap: '호닝(구멍 안 · 회전 + 왕복) 과 슈퍼피니싱(바깥면 · 짧은 진동)',
    draw: function () {
      var s = divider(240, 12, 270);
      s += box(40, 40, 30, 170, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(40, 40, 30, 170, { gap: 8, c: C.line });
      s += box(170, 40, 30, 170, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(170, 40, 30, 170, { gap: 8, c: C.line });
      for (var y = 40; y <= 170; y += 18) { s += line(70, y, 170, y + 40, { c: C.line, w: 1 }) + line(70, y + 40, 170, y, { c: C.line, w: 1 }); }
      s += line(120, 16, 120, 92, { c: C.grayM, w: 6 });
      s += box(96, 92, 48, 70, { fill: C.grayM, r: 3 });
      s += box(90, 98, 8, 58, { fill: C.orange, c: C.orange, r: 1, w: 1 }) + box(142, 98, 8, 58, { fill: C.orange, c: C.orange, r: 1, w: 1 });
      s += turn(120, 74, 34, 10, 160, 20, { c: C.red, w: 2.2, head: 9 });
      s += arrow(218, 70, 218, 180, { c: C.red, both: 1, w: 2 });
      s += t(120, 236, '호닝', { a: 'm', b: 1, ans: 1 });
      s += t(120, 258, '구멍 안 · 회전 + 왕복 · 그물 무늬', { a: 'm', size: 13, c: C.sub });
      s += box(266, 120, 180, 50, { fill: C.grayL, r: 4 });
      s += line(254, 145, 460, 145, { dash: 'center', c: C.sub, w: 1 });
      s += turn(452, 145, 10, 32, -120, 120, { c: C.red, w: 2 });
      s += box(320, 90, 70, 30, { fill: C.orangeL, c: C.orange, r: 3, label: '숫돌', size: 13 });
      s += arrow(316, 72, 394, 72, { c: C.blue, both: 1, w: 1.8, head: 9 }) + t(355, 54, '짧게 진동 · 가볍게 누름', { a: 'm', size: 13, b: 1, c: C.blue });
      s += t(360, 236, '슈퍼피니싱', { a: 'm', b: 1, ans: 1 });
      s += t(360, 258, '바깥면 · 방향성 없음 · 변질층 얇음', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 276, s);
    } },

  barrel: { cards: ['배럴 · 쇼트피닝 · 버니싱'],
    cap: '배럴 가공 · 쇼트피닝 · 버니싱 — 셋 다 칩을 내지 않고 표면을 좋게 한다',
    draw: function () {
      var s = divider(160, 12, 216) + divider(320, 12, 216), R = Math.PI / 180, oct = [];
      for (var i = 0; i < 8; i++) oct.push([80 + 54 * Math.cos((22.5 + i * 45) * R), 100 + 54 * Math.sin((22.5 + i * 45) * R)]);
      s += poly(oct, { close: 1, fill: C.grayL, w: 2 });
      [[62, 110], [92, 124], [78, 88], [104, 100]].forEach(function (p) { s += box(p[0] - 8, p[1] - 5, 16, 10, { fill: C.blueL, c: C.blue, r: 2, w: 1 }); });
      [[56, 130], [70, 126], [86, 138], [100, 132], [114, 120], [48, 116]].forEach(function (p) { s += dot(p[0], p[1], 3, C.orange); });
      s += turn(80, 100, 68, 68, -140, -40, { c: C.red, w: 2.2 });
      s += t(80, 180, '배럴 가공', { a: 'm', b: 1 }) + t(80, 202, '통을 돌려 부딪힌다', { a: 'm', size: 13, c: C.sub });
      /* 쇼트피닝 */
      s += box(180, 130, 120, 36, { fill: C.grayL, r: 0 });
      s += box(180, 130, 120, 8, { fill: C.orangeL, c: C.orange, r: 0, w: 1 });
      [[208, 70], [240, 92], [272, 62]].forEach(function (p) {
        s += F.circle(p[0], p[1], 6, { fill: C.sub, c: C.ink, w: 1 }) + arrow(p[0], p[1] + 9, p[0], p[1] + 30, { c: C.red, w: 1.6, head: 8 });
      });
      s += t(240, 180, '쇼트피닝', { a: 'm', b: 1, ans: 1 }) + t(240, 202, '강구로 세게 때린다', { a: 'm', size: 13, c: C.sub });
      /* 버니싱 */
      s += box(334, 90, 40, 76, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(334, 90, 40, 76, { gap: 8, c: C.line });
      s += box(406, 90, 40, 76, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(406, 90, 40, 76, { gap: 8, c: C.line });
      s += F.circle(390, 72, 18, { fill: C.sub, c: C.ink, w: 1.2 });
      s += line(390, 24, 390, 54, { c: C.grayM, w: 6 });
      s += arrow(430, 34, 430, 78, { c: C.red, head: 9 });
      s += t(400, 180, '버니싱', { a: 'm', b: 1 }) + t(400, 202, '큰 강구를 밀어 통과', { a: 'm', size: 13, c: C.sub });
      s += t(240, 236, '셋 다 칩을 내지 않고 표면을 좋게 한다', { a: 'm', size: 13, b: 1, ans: 1 });
      return F.svg(480, 254, s);
    } },

  edm: { cards: ['방전 가공'],
    cap: '방전 가공 — 가공액 속에서 전극(−)과 가공물(+) 사이에 불꽃 방전을 일으켜 녹여 낸다',
    draw: function () {
      var s = box(60, 90, 300, 150, { fill: C.blueL, c: C.blue, r: 4 });
      s += poly([[110, 170], [166, 170], [166, 184], [254, 184], [254, 170], [310, 170], [310, 230], [110, 230]], { close: 1, fill: C.grayL, w: 1.8 });
      s += box(172, 50, 76, 126, { fill: C.orangeL, c: C.orange, r: 3 });
      [190, 210, 230].forEach(function (x) { s += poly([[x, 177], [x + 4, 179.5], [x - 2, 181], [x + 3, 183.5]], { c: C.red, w: 1.8 }); });
      s += box(390, 40, 70, 46, { fill: '#fff', c: C.ink, r: 4, label: '전원', size: 14 });
      s += poly([[390, 56], [300, 56], [300, 34], [210, 34], [210, 50]], { w: 1.6 });
      s += poly([[425, 86], [425, 210], [310, 210]], { w: 1.6 });
      s += t(312, 22, '−', { size: 22, b: 1 }) + t(436, 150, '+', { size: 22, b: 1, c: C.red, ans: 1 });
      s += callout(174, 110, 130, 70, '전극 (−)', { a: 'e', b: 1, c: C.orange, tc: C.orange });
      s += t(146, 204, '가공물', { a: 'm', b: 1, size: 14 });
      s += t(310, 120, '가공액', { a: 'm', size: 14, c: C.blue, b: 1 });
      s += t(240, 266, '불꽃 방전으로 녹여 낸다 — 경도와 관계없이 가공', { a: 'm', size: 13, ans: 1 });
      return F.svg(480, 284, s);
    } },

  /* ═════════════ 12. 측정 · 치공구 ═════════════ */
  vernier: { cards: ['버니어 캘리퍼스의 최소 읽음값'],
    cap: '버니어 캘리퍼스 — 어미자 19 mm 를 아들자 20칸으로 나누면 한 칸 차이가 0.05 mm',
    draw: function () {
      var s = t(20, 58, '어미자', { size: 14, b: 1 }) + t(20, 98, '아들자', { size: 14, b: 1, c: C.blue });
      var x0 = 90, k, j;
      s += box(84, 34, 382, 46, { fill: C.grayL, r: 3 });
      for (k = 0; k <= 23; k++) {
        var L = k % 10 === 0 ? 24 : (k % 5 === 0 ? 18 : 12);
        s += line(x0 + 16 * k, 80, x0 + 16 * k, 80 - L, { w: 1.2 });
        if (k % 10 === 0) s += t(x0 + 16 * k, 44, String(k), { a: 'm', size: 13, b: 1 });
      }
      s += box(84, 80, 318, 34, { fill: C.blueL, c: C.blue, r: 3 });
      for (j = 0; j <= 20; j++) {
        var L2 = j % 10 === 0 ? 20 : (j % 5 === 0 ? 14 : 10);
        s += line(x0 + 15.2 * j, 80, x0 + 15.2 * j, 80 + L2, { c: C.blue, w: 1.2 });
      }
      s += t(x0, 108, '0', { a: 'm', size: 13, b: 1, c: C.blue }) + t(x0 + 304, 108, '20', { a: 'm', size: 13, b: 1, c: C.blue });
      s += F.circle(x0 + 304, 80, 7, { fill: 'none', c: C.green, w: 2.4 });
      s += F.dim(x0, 114, x0 + 304, 114, '아들자 20칸 = 어미자 19 mm', { off: 26, side: -1 });
      s += t(240, 186, '어미자 한 칸 − 아들자 한 칸', { a: 'm', size: 15 });
      s += t(240, 214, '= 1 − 19/20 = 0.05 mm', { a: 'm', size: 19, b: 1, c: C.blue, ans: 1 });
      return F.svg(480, 234, s);
    } },

  micrometer: { cards: ['마이크로미터'],
    cap: '마이크로미터 — 피치 0.5 mm 를 딤블 50칸으로 나누어 0.01 mm 까지 읽는다',
    draw: function () {
      var s = path('M72,96 L44,96 Q24,96 24,120 L24,176 Q24,206 60,206 L214,206 Q236,206 236,184 L236,112', { c: C.grayM, w: 18 });
      s += box(64, 82, 22, 28, { fill: C.grayL, r: 2 });
      s += box(140, 88, 96, 16, { fill: C.grayL, r: 2 });
      s += box(236, 80, 110, 32, { fill: C.grayL, r: 2 });
      s += line(236, 96, 346, 96, { w: 1.2 });
      for (var x = 246; x <= 336; x += 10) s += line(x, 96, x, 88, { w: 1 }) + line(x + 5, 96, x + 5, 102, { w: 1 });
      s += box(346, 72, 70, 48, { fill: C.blueL, c: C.blue, r: 4 });
      for (var y = 76; y <= 116; y += 5) s += line(346, y, 356, y, { c: C.blue, w: 1 });
      s += box(416, 82, 36, 28, { fill: C.grayM, r: 3 });
      s += callout(75, 82, 58, 48, '앤빌', { a: 'e' });
      s += callout(180, 88, 196, 50, '스핀들');
      s += callout(290, 80, 290, 34, '슬리브', { a: 's' });
      s += callout(392, 72, 412, 40, '딤블', { c: C.blue, tc: C.blue, b: 1, ans: 1 });
      s += t(130, 232, '프레임', { a: 'm', size: 13, c: C.sub });
      s += t(360, 162, '피치 0.5 mm', { a: 'm', size: 14 });
      s += t(360, 184, '딤블 50등분', { a: 'm', size: 14, ans: 1 });
      s += t(360, 214, '0.5 ÷ 50 = 0.01 mm', { a: 'm', size: 18, b: 1, c: C.blue, ans: 1 });
      return F.svg(480, 250, s);
    } },

  'gauge-block': { cards: ['블록 게이지와 다이얼 게이지'],
    cap: '블록 게이지의 세 모양과, 밀착(링깅)해서 필요한 치수를 만드는 법',
    draw: function () {
      var s = box(40, 62, 100, 44, { fill: C.grayL, r: 0 });
      s += poly([[40, 62], [60, 46], [160, 46], [140, 62]], { close: 1, fill: '#fff', w: 1.6 });
      s += poly([[140, 62], [160, 46], [160, 90], [140, 106]], { close: 1, fill: C.grayM, w: 1.6 });
      s += box(200, 36, 80, 80, { fill: C.grayL, r: 3 }) + F.circle(240, 76, 12, { fill: '#fff' });
      s += F.circle(380, 76, 40, { fill: C.grayL }) + F.circle(380, 76, 12, { fill: '#fff' });
      [['요한슨형', '직사각형', 100], ['호크형', '정사각 · 구멍', 240], ['캐리형', '원형 · 구멍', 380]].forEach(function (q) {
        s += t(q[2], 146, q[0], { a: 'm', b: 1 }) + t(q[2], 168, q[1], { a: 'm', size: 13, c: C.sub });
      });
      s += line(16, 186, 464, 186, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += t(240, 208, '밀착(링깅)해서 치수를 만든다', { a: 'm', b: 1, c: C.blue, ans: 1 });
      s += box(120, 226, 60, 30, { fill: C.blueL, c: C.blue, r: 0 }) + box(180, 226, 90, 30, { fill: C.blueL, c: C.blue, r: 0 }) +
        box(270, 226, 50, 30, { fill: C.blueL, c: C.blue, r: 0 });
      s += F.dim(120, 256, 320, 256, '필요한 치수', { off: 22, side: -1 });
      return F.svg(480, 300, s);
    } },

  abbe: { cards: ['측정의 원칙과 오차'],
    cap: '아베의 원리 — 표준자와 측정물을 같은 축선 위에 놓아야 가장 정밀하다',
    draw: function () {
      var s = t(24, 26, '✓ 같은 축선', { b: 1, c: C.green });
      s += box(60, 50, 280, 16, { fill: C.blueL, c: C.blue, r: 2 });
      for (var x = 70; x < 340; x += 14) s += line(x, 50, x, 58, { c: C.blue, w: 1 });
      s += line(40, 58, 450, 58, { dash: 'center', c: C.green, w: 1.6 });
      s += box(356, 40, 70, 36, { fill: C.orangeL, c: C.orange, r: 3, label: '측정물', size: 13 });
      s += t(240, 96, '오차가 가장 작다', { a: 'm', size: 13, c: C.sub });
      s += line(16, 116, 464, 116, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += t(24, 140, '✗ 축선이 떨어져 있으면', { b: 1, c: C.red });
      s += box(60, 160, 280, 16, { fill: C.blueL, c: C.blue, r: 2 });
      for (var x2 = 70; x2 < 340; x2 += 14) s += line(x2, 160, x2, 168, { c: C.blue, w: 1 });
      s += line(40, 168, 450, 168, { dash: 'center', c: C.sub, w: 1 });
      s += line(40, 214, 450, 214, { dash: 'center', c: C.red, w: 1.4 });
      s += box(300, 196, 70, 36, { fill: C.orangeL, c: C.orange, r: 3, label: '측정물', size: 13 });
      s += F.dim(400, 168, 400, 214, '', { off: 0, c: C.red }) + t(410, 191, '떨어진 거리', { size: 13, b: 1, c: C.red });
      s += t(160, 248, '조금만 기울어도 오차가 커진다', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 266, s);
    } },

  airy: { cards: ['측정의 원칙과 오차'],
    cap: '긴 표준자를 받치는 자리 — 에어리점(양 끝면 평행) · 베셀점(길이 오차 최소)',
    draw: function () {
      var s = '';
      [[0, '에어리점 — 양 끝면이 평행', 0.2113, C.green], [120, '베셀점 — 전체 길이 오차가 가장 작다', 0.2203, C.blue]].forEach(function (q) {
        var y = q[0], a = 40 + 400 * q[2], b = 440 - 400 * q[2];
        s += t(40, y + 28, q[1], { b: 1, c: q[3] });
        s += box(40, y + 46, 400, 18, { fill: C.grayL, r: 2, label: 'L', size: 14 });
        s += poly([[a, y + 64], [a - 9, y + 80], [a + 9, y + 80]], { close: 1, fill: q[3], c: q[3], w: 1 });
        s += poly([[b, y + 64], [b - 9, y + 80], [b + 9, y + 80]], { close: 1, fill: q[3], c: q[3], w: 1 });
        s += F.dim(40, y + 64, a, y + 64, q[2] + ' L', { off: 34, side: -1 });
        s += F.dim(b, y + 64, 440, y + 64, q[2] + ' L', { off: 34, side: -1 });
      });
      return F.svg(480, 250, s);
    } },

  'limit-gauge': { cards: ['한계 게이지와 각종 게이지'],
    cap: '한계 게이지(플러그 게이지) — 통과측은 들어가고 정지측은 걸리면 합격',
    draw: function () {
      var s = t(240, 26, '한계 게이지 (구멍용 플러그 게이지)', { a: 'm', b: 1, size: 16, ans: 1 });
      s += box(80, 92, 90, 20, { fill: C.greenL, c: C.green, r: 2 });
      s += box(170, 88, 120, 28, { fill: C.grayM, r: 6 });
      s += box(290, 90, 50, 24, { fill: C.redL, c: C.red, r: 2 });
      s += t(125, 74, '통과측', { a: 'm', b: 1, c: C.green }) + t(125, 132, '최소 허용치수', { a: 'm', size: 13, c: C.sub });
      s += t(315, 74, '정지측', { a: 'm', b: 1, c: C.red }) + t(315, 132, '최대 허용치수', { a: 'm', size: 13, c: C.sub });
      s += line(16, 150, 464, 150, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += box(70, 190, 49, 50, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(70, 190, 49, 50, { gap: 8, c: C.line });
      s += box(141, 190, 49, 50, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(141, 190, 49, 50, { gap: 8, c: C.line });
      s += box(121, 160, 18, 62, { fill: C.greenL, c: C.green, r: 2 });
      s += box(290, 190, 49, 50, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(290, 190, 49, 50, { gap: 8, c: C.line });
      s += box(361, 190, 49, 50, { fill: '#fff', r: 0, w: 1.6 }) + F.hatch(361, 190, 49, 50, { gap: 8, c: C.line });
      s += box(337, 164, 26, 26, { fill: C.redL, c: C.red, r: 2 });
      s += t(130, 258, '통과측은 들어간다', { a: 'm', size: 14, b: 1, c: C.green });
      s += t(350, 258, '정지측은 걸린다', { a: 'm', size: 14, b: 1, c: C.red });
      s += t(240, 288, '둘 다 맞으면 합격 — 치수 값은 읽지 않는다', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 306, s);
    } },

  jig: { cards: ['치공구 — 지그와 고정구'],
    cap: '지그는 드릴 부시로 공구를 안내하고, 고정구는 고정만 한다',
    draw: function () {
      var s = divider(240, 12, 270);
      s += box(30, 190, 180, 16, { fill: C.grayM, r: 2 });
      s += box(50, 140, 140, 50, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(40, 126, 12, 64, { fill: C.blueL, c: C.blue, r: 1 }) + box(188, 126, 12, 64, { fill: C.blueL, c: C.blue, r: 1 });
      s += box(40, 110, 160, 16, { fill: C.blueL, c: C.blue, r: 2 });
      s += box(108, 102, 24, 30, { fill: C.blue, c: C.blue, r: 2 });
      s += box(114, 30, 12, 104, { fill: C.grayM, r: 1, w: 1.2 }) + poly([[114, 134], [126, 134], [120, 146]], { close: 1, fill: C.grayM, w: 1.2 });
      s += callout(132, 108, 170, 76, '드릴 부시', { c: C.blue, tc: C.blue, b: 1 });
      s += t(120, 234, '지그', { a: 'm', b: 1, size: 17, ans: 1 });
      s += t(120, 258, '공구를 안내한다', { a: 'm', size: 14, b: 1, c: C.blue });
      s += box(270, 190, 180, 16, { fill: C.grayM, r: 2 });
      s += box(300, 140, 120, 50, { fill: C.orangeL, c: C.orange, r: 2 });
      s += box(290, 126, 42, 12, { fill: C.grayM, r: 2 }) + line(298, 112, 298, 190, { w: 4 });
      s += box(388, 126, 42, 12, { fill: C.grayM, r: 2 }) + line(422, 112, 422, 190, { w: 4 });
      s += F.circle(360, 88, 24, { fill: C.blueL, c: C.blue }) + t(360, 50, '공구', { a: 'm', size: 13, c: C.sub });
      s += callout(412, 128, 440, 96, '클램프', { a: 'e' });
      s += t(360, 234, '고정구', { a: 'm', b: 1, size: 17 });
      s += t(360, 258, '고정만 한다 · 안내 없음', { a: 'm', size: 14 });
      return F.svg(480, 276, s);
    } },

  p321: { cards: ['3-2-1 위치 결정'],
    cap: '3-2-1 위치 결정 — 가장 넓은 면 3점, 다음 넓은 면 2점, 좁은 면 1점',
    draw: function () {
      function face(p, op) {
        return '<polygon points="' + p.map(function (q) { return q.join(','); }).join(' ') + '" fill="' + C.grayL + '" fill-opacity="' + op + '" stroke="none"/>';
      }
      var A = [80, 200], B = [300, 200], B2 = [370, 155], A2 = [150, 155], At = [80, 120], Bt = [300, 120], Bt2 = [370, 75], At2 = [150, 75];
      var s = face([A, B, B2, A2], 0.6) + face([A2, B2, Bt2, At2], 0.4) + face([A, A2, At2, At], 0.4);
      s += line(A[0], A[1], A2[0], A2[1], { dash: 'hidden', c: C.sub, w: 1.4 }) + line(A2[0], A2[1], B2[0], B2[1], { dash: 'hidden', c: C.sub, w: 1.4 }) +
        line(A2[0], A2[1], At2[0], At2[1], { dash: 'hidden', c: C.sub, w: 1.4 });
      [[140.6, 186.5], [281.4, 186.5], [246, 164]].forEach(function (p) { s += F.circle(p[0], p[1], 7, { fill: C.red, c: '#fff', w: 2 }); });
      [[198.4, 115], [321.6, 115]].forEach(function (p) { s += F.circle(p[0], p[1], 7, { fill: C.blue, c: '#fff', w: 2 }); });
      s += F.circle(115, 137.5, 7, { fill: C.green, c: '#fff', w: 2 });
      s += face([A, B, Bt, At], 0.25) + face([At, Bt, Bt2, At2], 0.25) + face([B, B2, Bt2, Bt], 0.35);
      [[A, B], [B, Bt], [Bt, At], [At, A], [Bt, Bt2], [Bt2, At2], [At2, At], [B, B2], [B2, Bt2]].forEach(function (e) {
        s += line(e[0][0], e[0][1], e[1][0], e[1][1], { w: 1.8 });
      });
      s += t(24, 236, '● 3점 — 가장 넓은 면 (밑면)', { b: 1, c: C.red, ans: 1 });
      s += t(24, 262, '● 2점 — 다음으로 넓은 면 (뒷면)', { b: 1, c: C.blue });
      s += t(24, 288, '● 1점 — 좁은 면 (옆면)', { b: 1, c: C.green });
      s += t(404, 40, '점선 = 안 보이는 모서리', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 306, s);
    } },

  /* ═════════════ 13. 주조 · 소성 · 열처리 ═════════════ */
  mold: { cards: ['주조와 주물사'],
    cap: '모래 주형의 단면 — 쇳물을 부어 굳히고, 주물사로 가스가 빠져나간다',
    draw: function () {
      var s = box(40, 50, 400, 170, { fill: C.yellowL, r: 4 });
      for (var y = 60; y < 216; y += 12) for (var x = 48 + (y % 24 ? 6 : 0); x < 436; x += 12) s += dot(x, y, 1.2, C.line);
      s += line(40, 130, 440, 130, { w: 1.2, dash: '6 4', c: C.sub });
      s += poly([[96, 36], [136, 36], [124, 56], [124, 156], [200, 156], [200, 146], [160, 146], [160, 104], [330, 104], [330, 146], [290, 146],
        [290, 184], [200, 184], [200, 172], [108, 172], [108, 56]], { close: 1, fill: C.orangeL, c: C.orange, w: 2 });
      s += arrow(116, 8, 116, 32, { c: C.red, head: 9 }) + t(130, 16, '쇳물', { size: 14, b: 1, c: C.red });
      s += arrow(220, 100, 220, 58, { c: C.green, w: 1.6, head: 8 }) + arrow(270, 100, 270, 58, { c: C.green, w: 1.6, head: 8 });
      s += t(290, 70, '통기성 — 가스가 빠진다', { size: 13, b: 1, c: C.green, ans: 1 });
      s += t(216, 125, '주물', { a: 'm', size: 14, b: 1, c: C.orange, halo: false });
      s += F.circle(300, 124, 6, { fill: '#fff', c: C.orange, w: 1.4 });
      s += callout(306, 124, 356, 118, '기공', { b: 1, ans: 1 });
      s += poly([[238, 166], [248, 162], [254, 170], [246, 176], [240, 174]], { close: 1, fill: C.sub, c: C.ink, w: 1 });
      s += callout(252, 170, 356, 196, '수축공', { b: 1 });
      s += callout(110, 110, 60, 96, '탕구', { a: 'e', b: 1 });
      s += t(80, 196, '주물사', { a: 'm', b: 1, size: 14 });
      s += t(240, 246, '통기성이 나쁘면 기공 · 쇳물이 부족하면 수축공', { a: 'm', size: 13, b: 1, ans: 1 });
      return F.svg(480, 264, s);
    } },

  plastic: { cards: ['소성가공과 가공경화'],
    cap: '소성가공 다섯 가지 — 눌러서 모양을 영구히 바꾼다',
    draw: function () {
      var s = '', P = [[0, 0], [160, 0], [320, 0], [80, 140], [240, 140]];
      var N = ['단조', '압연', '인발', '압출', '프레스'], S = ['두드려서', '두 롤 사이로', '다이로 당겨서', '다이로 밀어내서', '틀로 눌러서'];
      var OR = { fill: C.orangeL, c: C.orange, r: 1, w: 1.4 }, GM = { fill: C.grayM, r: 2, w: 1.2 };
      var x0 = 0, y0 = 0;
      s += box(x0 + 40, y0 + 64, 80, 20, GM) + box(x0 + 56, y0 + 44, 48, 20, OR) + box(x0 + 50, y0 + 12, 60, 20, GM) +
        arrow(x0 + 124, y0 + 14, x0 + 124, y0 + 40, { c: C.red, head: 9 });
      x0 = 160;
      s += poly([[x0 + 14, y0 + 40], [x0 + 72, y0 + 40], [x0 + 80, y0 + 44], [x0 + 146, y0 + 44], [x0 + 146, y0 + 54], [x0 + 80, y0 + 54], [x0 + 72, y0 + 58], [x0 + 14, y0 + 58]], { close: 1, fill: C.orangeL, c: C.orange, w: 1.4 });
      s += F.circle(x0 + 80, y0 + 26, 18, { fill: C.grayL }) + F.circle(x0 + 80, y0 + 72, 18, { fill: C.grayL });
      s += arrow(x0 + 108, y0 + 76, x0 + 144, y0 + 76, { c: C.green, w: 1.6, head: 8 });
      x0 = 320;
      s += poly([[x0 + 14, y0 + 38], [x0 + 70, y0 + 38], [x0 + 84, y0 + 44], [x0 + 140, y0 + 44], [x0 + 140, y0 + 56], [x0 + 84, y0 + 56], [x0 + 70, y0 + 62], [x0 + 14, y0 + 62]], { close: 1, fill: C.orangeL, c: C.orange, w: 1.4 });
      s += poly([[x0 + 70, y0 + 16], [x0 + 96, y0 + 16], [x0 + 96, y0 + 44], [x0 + 84, y0 + 44], [x0 + 70, y0 + 38]], { close: 1, fill: C.grayM, w: 1.2 });
      s += poly([[x0 + 70, y0 + 84], [x0 + 96, y0 + 84], [x0 + 96, y0 + 56], [x0 + 84, y0 + 56], [x0 + 70, y0 + 62]], { close: 1, fill: C.grayM, w: 1.2 });
      s += arrow(x0 + 108, y0 + 28, x0 + 148, y0 + 28, { c: C.red, head: 9 });
      x0 = 80; y0 = 140;
      s += box(x0 + 20, y0 + 20, 76, 8, GM) + box(x0 + 20, y0 + 72, 76, 8, GM) + box(x0 + 40, y0 + 28, 56, 44, OR) + box(x0 + 20, y0 + 32, 20, 36, GM);
      s += box(x0 + 96, y0 + 20, 10, 24, GM) + box(x0 + 96, y0 + 56, 10, 24, GM) + box(x0 + 106, y0 + 44, 40, 12, OR);
      s += arrow(x0 + 24, y0 + 8, x0 + 64, y0 + 8, { c: C.red, head: 9 });
      x0 = 240;
      s += box(x0 + 62, y0 + 10, 36, 32, GM) + box(x0 + 20, y0 + 44, 120, 6, OR) + box(x0 + 20, y0 + 50, 40, 30, GM) + box(x0 + 100, y0 + 50, 40, 30, GM);
      s += arrow(x0 + 116, y0 + 8, x0 + 116, y0 + 38, { c: C.red, head: 9 });
      P.forEach(function (p, i) {
        s += t(p[0] + 80, p[1] + 104, N[i], { a: 'm', b: 1, size: 15 }) + t(p[0] + 80, p[1] + 124, S[i], { a: 'm', size: 13, c: C.sub });
      });
      s += t(240, 292, '상온에서 하면 가공경화 — 단단해지고 잘 늘어나지 않는다', { a: 'm', size: 13, b: 1, ans: 1 });
      return F.svg(480, 308, s);
    } },

  'hot-cold': { cards: ['냉간가공과 열간가공'],
    cap: '재결정 온도를 기준으로 아래는 냉간가공, 위는 열간가공',
    draw: function () {
      var s = box(30, 54, 196, 58, { fill: C.blueL, c: C.blue, r: 6, w: 1.2 }) + box(234, 54, 216, 58, { fill: C.redL, c: C.red, r: 6, w: 1.2 });
      s += arrow(30, 120, 456, 120, { w: 2 }) + t(456, 140, '온도', { a: 'e', size: 13, b: 1 });
      s += line(230, 38, 230, 132, { w: 2, dash: '6 4' }) + t(230, 26, '재결정 온도', { a: 'm', b: 1, ans: 1 });
      s += t(128, 74, '냉간가공', { a: 'm', b: 1, c: C.blue }) + t(128, 96, '재결정 온도 아래', { a: 'm', size: 13, ans: 1 });
      s += t(342, 74, '열간가공', { a: 'm', b: 1, c: C.red }) + t(342, 96, '재결정 온도 위', { a: 'm', size: 13, ans: 1 });
      s += line(100, 120, 150, 120, { c: C.orange, w: 7 }) + line(330, 120, 420, 120, { c: C.red, w: 7 });
      s += t(125, 144, '청열취성 200~300℃', { a: 'm', size: 13, b: 1, c: C.orange });
      s += t(350, 144, '적열취성 (황이 많은 강)', { a: 'm', size: 13, b: 1, c: C.red, ans: 1 });
      s += t(128, 176, '✓ 치수 정밀 · 표면 좋음', { a: 'm', size: 13 }) + t(128, 198, '✗ 가공경화 · 큰 힘 필요', { a: 'm', size: 13, c: C.sub });
      s += t(342, 176, '✓ 작은 힘으로 크게 변형', { a: 'm', size: 13 }) + t(342, 198, '✗ 표면 산화 · 정밀도 낮음', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 216, s);
    } },

  'heat-treat': { cards: ['열처리 조직의 경도 순서'],
    cap: '열처리 네 가지 — 가열한 뒤 어떻게 식히느냐 (온도·시간 수치 없는 개념 그림)',
    draw: function () {
      var s = arrow(50, 230, 456, 230) + arrow(50, 230, 50, 20);
      s += t(456, 248, '시간', { a: 'e', size: 13, b: 1 }) + t(58, 22, '온도', { size: 13, b: 1 });
      s += poly([[50, 222], [110, 70], [160, 70]], { w: 2.4 });
      s += t(86, 150, '가열', { size: 13, c: C.sub }) + t(135, 58, '유지', { a: 'm', size: 13, c: C.sub });
      function curve(tau, x1) { var p = []; for (var x = 160; x <= x1; x += 3) p.push([x, 70 + 152 * (1 - Math.exp(-(x - 160) / tau))]); return p; }
      s += poly(curve(10, 206), { c: C.blue, w: 2.6 });
      var tp = [[206, 221], [224, 176], [262, 176]];
      for (var xx = 265; xx <= 320; xx += 3) tp.push([xx, 176 + 46 * (1 - Math.exp(-(xx - 262) / 18))]);
      s += poly(tp, { c: C.blue, w: 2.4, dash: '6 4' });
      s += poly(curve(50, 340), { c: C.green, w: 2.6 });
      s += poly(curve(170, 450), { c: C.orange, w: 2.6 });
      var Lg = [[C.blue, 0, '담금질 : 급랭 → 단단', 0], [C.blue, 1, '뜨임 : 다시 데움 → 인성', 1], [C.green, 0, '불림 : 공랭 → 고르게', 0], [C.orange, 0, '풀림 : 천천히 → 연하게', 0]];
      Lg.forEach(function (q, i) {
        var y = 40 + i * 24;
        s += line(262, y, 286, y, { c: q[0], w: 3, dash: q[1] ? '6 4' : null }) + t(292, y, q[2], { size: 13, b: 1, ans: q[3] });
      });
      return F.svg(480, 256, s);
    } },


  };
}());
