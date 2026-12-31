/*! wave22-logo.js · WAVE22labs animated logo · v1.0 (2026-12-18)
 *  On hover a soft point of light glides along the dotted line and each bar of the sound wave jumps once.
 *  Usage:
 *    <script src="/assets/brand/wave22-logo.js" defer></script>
 *    <wave22-logo variant="ink"></wave22-logo>
 *  Attributes:
 *    variant  ink (default, for light backgrounds) | white (for dark backgrounds)
 *    play     hover (default) | view (plays once when it scrolls into view, and on hover) | off
 *    label    accessible name, default "WAVE22labs"
 *  Size it with CSS, e.g.  wave22-logo { width: 220px }
 *  Script API: document.querySelector('wave22-logo').play()
 *  Motion is skipped when the visitor asks for reduced motion.
 */
(function () {
  'use strict';
  if (!window.customElements || customElements.get('wave22-logo')) return;
  var WORD = 'M79.21 276.67 63.12 194.89 63 194.4Q63 193.31 64.33 193.31H75.94Q77.4 193.31 77.52 194.65L85.99 245.09Q86.11 245.46 86.35 245.46Q86.59 245.46 86.71 245.09L94.33 194.65Q94.45 193.31 95.91 193.31H105.58Q107.04 193.31 107.16 194.65L115.38 245.09Q115.51 245.46 115.75 245.46Q115.99 245.46 116.11 245.09L123.73 194.65Q123.85 193.31 125.3 193.31H136.56Q138.13 193.31 137.89 194.89L122.52 276.67Q122.4 278 120.95 278H110.67Q109.21 278 109.09 276.67L100.99 225.25Q100.87 224.77 100.62 224.77Q100.38 224.77 100.26 225.25L92.76 276.67Q92.64 278 91.19 278H80.78Q79.33 278 79.21 276.67ZM172 276.67 169.7 263.97Q169.7 263.36 168.98 263.36H151.31Q150.59 263.36 150.59 263.97L148.29 276.67Q148.17 278 146.72 278H135.71Q134.01 278 134.38 276.43L152.28 194.65Q152.52 193.31 153.86 193.31H166.68Q168.01 193.31 168.25 194.65L186.16 276.43V276.91Q186.16 278 184.83 278H173.58Q172.12 278 172 276.67ZM153.37 252.35H166.8Q167.53 252.35 167.41 251.75L160.39 213.52Q160.27 213.16 160.03 213.16Q159.78 213.16 159.66 213.52L152.77 251.75Q152.65 252.35 153.37 252.35ZM200.19 276.67 182.89 194.89 182.77 194.4Q182.77 193.31 184.1 193.31H196.32Q197.77 193.31 197.89 194.65L207.93 252.84Q208.05 253.2 208.3 253.2Q208.54 253.2 208.66 252.84L218.46 194.65Q218.58 193.31 220.03 193.31H231.89Q233.46 193.31 233.1 194.89L215.68 276.67Q215.43 278 214.1 278H201.76Q200.43 278 200.19 276.67ZM283.79 205.41H257.66Q257.05 205.41 257.05 206.02V228.88Q257.05 229.49 257.66 229.49H273.14Q273.75 229.49 274.17 229.91Q274.59 230.33 274.59 230.94V240.25Q274.59 240.86 274.17 241.28Q273.75 241.71 273.14 241.71H257.66Q257.05 241.71 257.05 242.31V265.3Q257.05 265.9 257.66 265.9H283.79Q284.39 265.9 284.82 266.33Q285.24 266.75 285.24 267.35V276.55Q285.24 277.15 284.82 277.58Q284.39 278 283.79 278H244.47Q243.86 278 243.44 277.58Q243.02 277.15 243.02 276.55V194.77Q243.02 194.16 243.44 193.74Q243.86 193.31 244.47 193.31H283.79Q284.39 193.31 284.82 193.74Q285.24 194.16 285.24 194.77V203.96Q285.24 204.57 284.82 204.99Q284.39 205.41 283.79 205.41ZM310.04 265.9H336.53Q337.14 265.9 337.56 266.33Q337.99 266.75 337.99 267.35V276.55Q337.99 277.15 337.56 277.58Q337.14 278 336.53 278H294.31Q293.71 278 293.28 277.58Q292.86 277.15 292.86 276.55V266.87Q292.86 265.78 293.47 265.06L298.18 258.64Q302.9 252.35 307.44 245.82Q311.98 239.29 315.12 234.08Q322.14 222.47 322.14 214.85Q322.14 210.01 320.02 207.23Q317.9 204.44 314.4 204.44Q310.89 204.44 308.83 207.17Q306.77 209.89 306.89 214.36V219.08Q306.89 219.69 306.47 220.11Q306.05 220.53 305.44 220.53H294.07Q293.47 220.53 293.04 220.11Q292.62 219.69 292.62 219.08V213.88Q293.1 204.2 299.21 198.27Q305.32 192.35 315 192.35Q324.56 192.35 330.42 198.58Q336.29 204.81 336.29 214.97Q336.29 221.02 334.24 226.95Q332.18 232.87 327.7 239.65Q324.68 244.49 320.5 250.3Q316.33 256.1 315 257.92Q311.37 262.76 309.68 265.18Q309.43 265.42 309.56 265.66Q309.68 265.9 310.04 265.9ZM361.46 265.9H387.95Q388.56 265.9 388.98 266.33Q389.4 266.75 389.4 267.35V276.55Q389.4 277.15 388.98 277.58Q388.56 278 387.95 278H345.73Q345.12 278 344.7 277.58Q344.28 277.15 344.28 276.55V266.87Q344.28 265.78 344.88 265.06L349.6 258.64Q354.32 252.35 358.86 245.82Q363.39 239.29 366.54 234.08Q373.55 222.47 373.55 214.85Q373.55 210.01 371.44 207.23Q369.32 204.44 365.81 204.44Q362.3 204.44 360.25 207.17Q358.19 209.89 358.31 214.36V219.08Q358.31 219.69 357.89 220.11Q357.46 220.53 356.86 220.53H345.49Q344.88 220.53 344.46 220.11Q344.04 219.69 344.04 219.08V213.88Q344.52 204.2 350.63 198.27Q356.74 192.35 366.42 192.35Q375.97 192.35 381.84 198.58Q387.71 204.81 387.71 214.97Q387.71 221.02 385.65 226.95Q383.6 232.87 379.12 239.65Q376.09 244.49 371.92 250.3Q367.75 256.1 366.42 257.92Q362.79 262.76 361.09 265.18Q360.85 265.42 360.97 265.66Q361.09 265.9 361.46 265.9ZM397.02 276.55V194.77Q397.02 194.16 397.45 193.74Q397.87 193.31 398.48 193.31H409.61Q410.21 193.31 410.63 193.74Q411.06 194.16 411.06 194.77V276.55Q411.06 277.15 410.63 277.58Q410.21 278 409.61 278H398.48Q397.87 278 397.45 277.58Q397.02 277.15 397.02 276.55ZM464.05 235.42V276.55Q464.05 277.15 463.62 277.58Q463.2 278 462.59 278H451.46Q450.86 278 450.44 277.58Q450.01 277.15 450.01 276.55V274.25Q450.01 273.89 449.77 273.77Q449.53 273.64 449.29 274.01Q445.05 278.97 436.95 278.97Q430.05 278.97 424.79 275.04Q419.53 271.1 419.53 260.7Q419.53 249.81 425.88 245.21Q432.23 240.62 443.12 240.62H449.41Q450.01 240.62 450.01 240.01V236.87Q450.01 232.51 447.84 229.91Q445.66 227.31 442.39 227.31Q439.85 227.31 438.16 228.94Q436.46 230.58 436.1 233.36Q435.98 234.81 434.53 234.81H422.79Q421.34 234.81 421.46 233.36Q422.07 225.13 427.93 220.17Q433.8 215.21 442.63 215.21Q452.19 215.21 458.12 220.78Q464.05 226.34 464.05 235.42ZM450.01 258.64V251.75Q450.01 251.14 449.41 251.14H443.12Q439 251.14 436.46 253.38Q433.92 255.62 433.92 259.85Q433.92 263.6 435.86 265.48Q437.79 267.35 440.82 267.35Q444.45 267.35 447.23 265.06Q450.01 262.76 450.01 258.64ZM516.79 234.81V259.37Q516.79 268.32 512.32 273.64Q507.84 278.97 499.74 278.97Q493.2 278.97 488.85 274.73Q488.61 274.49 488.36 274.61Q488.12 274.73 488.12 275.1V276.55Q488.12 277.15 487.7 277.58Q487.27 278 486.67 278H475.54Q474.93 278 474.51 277.58Q474.09 277.15 474.09 276.55V194.77Q474.09 194.16 474.51 193.74Q474.93 193.31 475.54 193.31H486.67Q487.27 193.31 487.7 193.74Q488.12 194.16 488.12 194.77V219.2Q488.12 219.57 488.42 219.63Q488.73 219.69 489.09 219.2Q491.39 217.15 494.23 216.18Q497.07 215.21 499.74 215.21Q507.72 215.21 512.26 220.41Q516.79 225.62 516.79 234.81ZM495.38 227.31Q492.48 227.31 490.54 229.18Q488.61 231.06 488.12 234.21V259.97Q488.61 263.12 490.54 264.99Q492.48 266.87 495.38 266.87Q498.77 266.87 500.82 264.51Q502.88 262.15 502.88 258.28V235.9Q502.88 232.03 500.82 229.67Q498.77 227.31 495.38 227.31ZM525.02 261.67V260.82Q525.02 260.22 525.44 259.79Q525.87 259.37 526.47 259.37H536.88Q537.48 259.37 537.9 259.79Q538.33 260.22 538.33 260.82V261.43Q538.33 264.33 540.57 266.27Q542.8 268.2 546.07 268.2Q549.22 268.2 551.03 266.39Q552.85 264.57 552.85 261.79Q552.85 259.37 551.27 257.74Q549.7 256.1 547.89 255.26Q546.07 254.41 541.35 252.47Q534.46 249.81 530.04 245.7Q525.63 241.59 525.63 233.48Q525.63 225.01 531.01 220.23Q536.39 215.45 545.59 215.45Q555.02 215.45 560.53 220.47Q566.03 225.49 566.03 233.96Q566.03 234.57 565.61 234.99Q565.19 235.42 564.58 235.42H554.42Q553.81 235.42 553.39 234.99Q552.97 234.57 552.97 233.96V233.24Q552.97 230.33 550.97 228.4Q548.97 226.46 545.95 226.46Q542.8 226.46 540.93 228.46Q539.05 230.46 539.05 233.24Q539.05 235.54 540.51 237.11Q541.96 238.68 543.77 239.59Q545.59 240.5 549.82 242.31Q554.9 244.37 558.35 246.36Q561.8 248.36 564.4 252.05Q567 255.74 567 261.18Q567 269.29 561.31 274.01Q555.63 278.73 545.95 278.73Q536.39 278.73 530.71 274.13Q525.02 269.53 525.02 261.67Z';
  var BARS = [[628.04,3.32,4,34],[636.62,3.26,4,34],[645.2,4.13,6,29],[654.78,3.46,8,24],[664.3,3.32,7,28],[672.9,3.89,10,24],[681.86,3.98,16,19],[690.99,3.78,11,23],[700.35,3.25,20,17],[709.15,2.98,16,17],[716.61,4.36,38,12],[721.34,2.33,20,15],[723.16,1.49,11,20],[726.78,3.38,14,19],[735.79,3.61,12,20],[745.07,3.42,50,12],[753.75,3.48,12,20],[761.92,4.28,55,13],[770.61,3.31,18,19],[777.62,8.1,26,16],[789.84,3.14,74,12],[798.77,0.96,15,18],[799.34,2.69,47,13],[807.25,3.17,48,13],[816.35,2.78,28,13],[824.87,3.57,56,11],[833.92,3.23,62,12],[842.52,3.59,64,12],[850.2,7.67,41,13],[860.85,0.96,22,16],[861.19,4.58,34,14],[870.97,1.95,89,11],[872.16,1.65,51,12],[879.66,3.18,29,13],[881.12,2.67,34,13],[882.16,2.58,42,12],[888.89,3.73,57,12],[896.62,8.92,53,12],[905.15,1.37,27,14],[909.48,3.62,18,16],[919.05,3.45,108,10],[928.52,3.64,30,13],[938.53,2.8,50.5,12],[947.91,3.67,76,12],[958.73,2.27,58,13],[966.84,2.87,97.5,11],[969.14,1.32,39,12],[973.24,11.82,47,13],[987.31,3.82,63,12],[996.77,3.55,91,12],[1006.95,3.74,117,11],[1017.54,2.09,67,12],[1027.05,2.89,39,14],[1036.98,3.67,98,12],[1047.28,3.15,59,13],[1054.83,1.02,25,15],[1055.49,8.17,140,11],[1067.56,3.58,38,13],[1077.56,3.06,32,14],[1087.78,2.75,128.5,12],[1096.16,3.67,37,14],[1104.41,3.75,103,12],[1108.2,0.95,14,20],[1111.71,11.51,36,13],[1125.52,3.82,50,13],[1135.4,3.69,117,11],[1145.53,2.92,75.5,11],[1154.74,1.13,37,12],[1155.17,3.45,64,12],[1164.8,2.32,44.5,14],[1173.88,3.65,81,13],[1176.13,1.53,62,13],[1183.8,0.95,5,34],[1184.13,3.25,72,11],[1190.92,5.26,77,11],[1196.17,1.17,9,24],[1201.87,0.97,7,29],[1202.36,3.35,49,13],[1204.12,1.9,39,13],[1205.13,1.18,20,16],[1211.97,3.38,37,13],[1221.74,1.04,13,20],[1222.42,1.44,70,12],[1222.82,3.37,97,11],[1231.16,3.45,25,15],[1239.79,1.01,9,25],[1240.15,3.05,53,13],[1249.62,3.91,50,13],[1257.95,4,17,19],[1266.77,1.06,29,15],[1267.37,3.38,77,12],[1276.35,3.38,23,16],[1285.06,3.57,31,14],[1292.45,3.69,45,13],[1297.1,1.46,14,20],[1297.97,1.89,25,16],[1298.48,4.17,31,16],[1302.28,1.31,16,19],[1305.39,2.97,39,14],[1308.16,1.16,13,20],[1314.83,3.49,17,17],[1324.25,3.13,22,15],[1333.38,2.93,26,14],[1343.26,3.47,32,14],[1351.38,3.42,21,16],[1353.16,2.26,15.5,18],[1361.11,3.58,9,25],[1370.42,3.84,23,17],[1378.63,4.02,12,21],[1387.05,3.24,26,15],[1390.22,1.12,6,29],[1397.58,4,8,24],[1408.28,3.54,7,27],[1418.33,3.53,22,16],[1427.53,3.31,8,26],[1436.02,3.4,14,20],[1445.49,3.7,6,34],[1455.39,3.76,7,31],[1464.63,3.6,9,26],[1474.45,3.67,6,34],[1483.93,3.51,4,34],[1493.47,2.95,3,34],[1502.84,2.25,3,34]]; /* x, width, height, jump level */
  var V = 2120, X0 = 20, X1 = 1580, DB = 0.7, STEP = 0.025;
  var TL = (X1 - X0) / V;
  var r3 = function (v) { return Math.round(v * 1000) / 1000; };
  var delay = function (b) { return r3((b[0] + b[1] / 2 - X0) / V); };
  var TOTAL = Math.max.apply(null, BARS.map(delay)) + DB;
  var uid = 0, cssDone = false;

  function buildCSS() {
    var s = 'wave22-logo{display:inline-block;width:100%;line-height:0;vertical-align:middle}' +
      'wave22-logo>svg{display:block;width:100%;height:auto;overflow:visible}' +
      '.w22-svg .w22-b{transform-box:fill-box;transform-origin:50% 100%}' +
      '.w22-svg .w22-rf .w22-b{transform-origin:50% 0}' +
      '.w22-svg .w22-L{mix-blend-mode:screen}.w22-svg .w22-L,.w22-svg .w22-L2{opacity:0}' +
      '.w22-svg.w22-on .w22-b{animation-duration:' + DB + 's;animation-fill-mode:both}' +
      '.w22-svg.w22-on .w22-L,.w22-svg.w22-on .w22-L2{animation:w22-L ' + r3(TL) + 's linear both}' +
      '@keyframes w22-L{0%{opacity:0;transform:translateX(' + X0 + 'px)}11%{opacity:1;transform:translateX(' + r3(X0 + V * .11 * TL) + 'px)}' +
      '81%{opacity:1;transform:translateX(' + r3(X0 + V * .81 * TL) + 'px)}to{opacity:0;transform:translateX(' + X1 + 'px)}}';
    var seen = {};
    BARS.forEach(function (b) {
      var L = b[3]; if (seen[L]) return; seen[L] = 1; var a = L * STEP;
      s += '.w22-svg.w22-on .w22-a' + L + '{animation-name:w22-a' + L + '}' +
        '@keyframes w22-a' + L + '{0%{transform:scaleY(1);animation-timing-function:cubic-bezier(.2,.75,.35,1)}' +
        '23%{transform:scaleY(' + r3(1 + a) + ');animation-timing-function:cubic-bezier(.45,0,.55,1)}' +
        '66%{transform:scaleY(' + r3(1 - .12 * a) + ');animation-timing-function:cubic-bezier(.3,0,.35,1)}to{transform:scaleY(1)}}';
    });
    s += '@media (prefers-reduced-motion:reduce){.w22-svg.w22-on .w22-b,.w22-svg.w22-on .w22-L,.w22-svg.w22-on .w22-L2{animation:none}}';
    return s;
  }
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    var text = buildCSS();
    try {
      var sheet = new CSSStyleSheet(); sheet.replaceSync(text);
      document.adoptedStyleSheets = document.adoptedStyleSheets.concat([sheet]);
    } catch (e) {
      var el = document.createElement('style'); el.setAttribute('data-wave22-logo', ''); el.textContent = text;
      document.head.appendChild(el);
    }
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function markup(id, white, label) {
    var ink = white ? '#ffffff' : '#121212', k = white ? 1 : 2.1;
    var al = function (v) { return r3(Math.min(1, v * k)); };
    var bars = function (top) {
      return BARS.map(function (b) {
        return '<rect class="w22-b w22-a' + b[3] + '" x="' + b[0] + '" y="' + r3(top(b[2])) + '" width="' + b[1] + '" height="' + b[2] + '"/>';
      }).join('');
    };
    var P = id;
    return '<svg xmlns="http://www.w3.org/2000/svg" class="w22-svg" viewBox="35 136 1530 284" width="1530" height="284" role="img" aria-label="' + esc(label) + '">' +
      '<defs><linearGradient id="' + P + 'g" x1="0" y1="289" x2="0" y2="418" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity=".24"/>' +
      '<stop offset=".62" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="' + P + 'm" maskUnits="userSpaceOnUse" x="0" y="286" width="1600" height="140"><rect x="0" y="286" width="1600" height="140" fill="url(#' + P + 'g)"/></mask>' +
      '<radialGradient id="' + P + 'h"><stop offset="0" stop-color="#fff" stop-opacity="' + al(.3) + '"/><stop offset=".45" stop-color="#fff" stop-opacity="' + al(.1) + '"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + P + 'v"><stop offset="0" stop-color="#fff" stop-opacity="' + al(.16) + '"/><stop offset=".5" stop-color="#fff" stop-opacity="' + al(.05) + '"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + P + 'c"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
      (white ? '' : '<radialGradient id="' + P + 's"><stop offset=".3" stop-color="#121212" stop-opacity=".1"/><stop offset="1" stop-color="#121212" stop-opacity="0"/></radialGradient>') +
      '</defs>' +
      '<g mask="url(#' + P + 'm)" fill="' + ink + '"><path transform="matrix(1 0 0 -1 0 569)" d="' + WORD + '"/><g class="w22-rf">' + bars(function () { return 291; }) + '</g></g>' +
      '<line x1="39" y1="282.2" x2="1561" y2="282.2" stroke="' + ink + '" stroke-width="1.6" stroke-dasharray="3.4 2.9"/>' +
      '<g fill="' + ink + '"><path d="' + WORD + '"/><g>' + bars(function (h) { return 283 - h; }) + '</g></g>' +
      (white ? '' : '<g class="w22-L2"><circle cy="282.2" r="16" fill="url(#' + P + 's)"/></g>') +
      '<g class="w22-L"><ellipse cy="282.2" rx="24" ry="110" fill="url(#' + P + 'v)"/><ellipse cy="282.2" rx="80" ry="7" fill="url(#' + P + 'h)"/>' +
      '<circle cy="282.2" r="46" fill="url(#' + P + 'h)"/><circle cy="282.2" r="6.5" fill="url(#' + P + 'c)"/></g></svg>';
  }
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  class Wave22Logo extends HTMLElement {
    static get observedAttributes() { return ['variant', 'label']; }
  }
  Wave22Logo.prototype.connectedCallback = function () {
    injectCSS();
    if (!this._id) this._id = 'w22l' + (++uid) + '-';
    this._render();
    if (this._bound) return; this._bound = true;
    var self = this;
    this.addEventListener('pointerenter', function () { if (self._mode() !== 'off') self.play(); });
    if (this._mode() === 'view' && 'IntersectionObserver' in window) {
      this._io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { self.play(); self._io.disconnect(); } });
      }, { threshold: 0.6 });
      this._io.observe(this);
    }
  };
  Wave22Logo.prototype.disconnectedCallback = function () { if (this._io) this._io.disconnect(); clearTimeout(this._t); };
  Wave22Logo.prototype.attributeChangedCallback = function () { if (this._svg) this._render(); };
  Wave22Logo.prototype._mode = function () { return (this.getAttribute('play') || 'hover').toLowerCase(); };
  Wave22Logo.prototype._render = function () {
    this.innerHTML = markup(this._id, this.getAttribute('variant') === 'white', this.getAttribute('label') || 'WAVE22labs');
    this._svg = this.firstElementChild;
    var rects = this._svg.querySelectorAll('.w22-b'), n = BARS.length;
    for (var i = 0; i < rects.length; i++) rects[i].style.animationDelay = delay(BARS[i % n]) + 's';
  };
  Wave22Logo.prototype.play = function () {
    var s = this._svg;
    if (!s || reduce.matches || s.classList.contains('w22-on')) return;
    s.classList.add('w22-on');
    clearTimeout(this._t);
    this._t = setTimeout(function () { s.classList.remove('w22-on'); }, Math.ceil(TOTAL * 1000) + 80);
  };
  customElements.define('wave22-logo', Wave22Logo);
})();
