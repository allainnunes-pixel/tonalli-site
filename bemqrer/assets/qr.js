/* BemQR: gera QR Code no proprio aparelho, sem pedir nada para fora.
   BemQR.matriz(texto, nivel) devolve a grade; BemQR.svg(texto, opcoes) devolve o desenho.
   BemQR.endereco('casal/') monta o endereco certo onde quer que a pasta esteja publicada. */
(function (raiz) {
  'use strict';
  var EC = { L: { f: 1, n: [7, 10, 15, 20, 26, 18, 20, 24, 30, 18], b: [1, 1, 1, 1, 1, 2, 2, 2, 2, 4] },
             M: { f: 0, n: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], b: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5] },
             Q: { f: 3, n: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24], b: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8] },
             H: { f: 2, n: [17, 28, 22, 16, 22, 28, 26, 26, 24, 28], b: [1, 1, 2, 4, 4, 4, 5, 6, 8, 8] } };
  var EXP = [], LOG = [], x = 1;
  for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  function mul(a, b) { return a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0; }
  function gerador(g) { var r = [1]; for (var i = 0; i < g; i++) { var n = r.concat(0); for (var j = 0; j < r.length; j++) n[j + 1] ^= mul(r[j], EXP[i]); r = n; } return r.slice(1); }
  function resto(d, g) { var r = g.map(function () { return 0; }); d.forEach(function (b) { var f = b ^ r.shift(); r.push(0); g.forEach(function (c, i) { r[i] ^= mul(c, f); }); }); return r; }
  function bytes(t) { return Array.from(unescape(encodeURIComponent(t))).map(function (c) { return c.charCodeAt(0); }); }
  function brutos(v) { var r = (16 * v + 128) * v + 64; if (v > 1) { var a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v > 6) r -= 36; } return r; }
  function alinhamento(v) { if (v === 1) return []; var n = Math.floor(v / 7) + 2, p = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, r = [6]; for (var q = v * 4 + 10; r.length < n; q -= p) r.splice(1, 0, q); return r; }
  function matriz(texto, nivel) {
    var e = EC[nivel || 'M'], d = bytes(texto), v, cap;
    for (v = 1; v <= 10; v++) { cap = Math.floor(brutos(v) / 8) - e.n[v - 1] * e.b[v - 1]; if (4 + (v < 10 ? 8 : 16) + d.length * 8 <= cap * 8) break; }
    if (v > 10) throw new Error('Texto comprido demais para o QR Code');
    var bits = []; function poe(n, q) { for (var i = q - 1; i >= 0; i--) bits.push(n >>> i & 1); }
    poe(4, 4); poe(d.length, v < 10 ? 8 : 16); d.forEach(function (b) { poe(b, 8); });
    poe(0, Math.min(4, cap * 8 - bits.length)); poe(0, (8 - bits.length % 8) % 8);
    var dados = []; for (var i = 0; i < bits.length; i += 8) dados.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (var c = 236; dados.length < cap; c ^= 253) dados.push(c);
    var nb = e.b[v - 1], ne = e.n[v - 1], tot = Math.floor(brutos(v) / 8), curtos = nb - tot % nb, tam = Math.floor(tot / nb), g = gerador(ne), bl = [], k = 0;
    for (i = 0; i < nb; i++) { var p = dados.slice(k, k + tam - ne + (i < curtos ? 0 : 1)); k += p.length; var ec = resto(p, g); if (i < curtos) p.push(null); bl.push(p.concat(ec)); }
    var fim = []; for (i = 0; i < bl[0].length; i++) for (var j = 0; j < nb; j++) if (bl[j][i] !== null) fim.push(bl[j][i]);
    var T = v * 4 + 17, m = [], fx = []; for (i = 0; i < T; i++) { m.push(new Array(T).fill(false)); fx.push(new Array(T).fill(false)); }
    function s(x, y, b) { if (x >= 0 && y >= 0 && x < T && y < T) { m[y][x] = !!b; fx[y][x] = true; } }
    for (i = 0; i < T; i++) { s(6, i, i % 2 === 0); s(i, 6, i % 2 === 0); }
    [[3, 3], [T - 4, 3], [3, T - 4]].forEach(function (o) { for (var a = -4; a <= 4; a++) for (var b = -4; b <= 4; b++) { var q = Math.max(Math.abs(a), Math.abs(b)); s(o[0] + a, o[1] + b, q !== 2 && q !== 4); } });
    var al = alinhamento(v), n = al.length;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { if (i === 0 && j === 0 || i === 0 && j === n - 1 || i === n - 1 && j === 0) continue; for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) s(al[i] + a, al[j] + b, Math.max(Math.abs(a), Math.abs(b)) !== 1); }
    function formato(mk) { var dd = e.f << 3 | mk, r = dd; for (var i = 0; i < 10; i++) r = r << 1 ^ (r >>> 9) * 1335; var bt = (dd << 10 | r) ^ 21522, G = function (i) { return bt >>> i & 1; };
      for (i = 0; i <= 5; i++) s(8, i, G(i)); s(8, 7, G(6)); s(8, 8, G(7)); s(7, 8, G(8)); for (i = 9; i < 15; i++) s(14 - i, 8, G(i));
      for (i = 0; i < 8; i++) s(T - 1 - i, 8, G(i)); for (i = 8; i < 15; i++) s(8, T - 15 + i, G(i)); s(8, T - 8, 1); }
    formato(0);
    if (v > 6) { var r = v; for (i = 0; i < 12; i++) r = r << 1 ^ (r >>> 11) * 7973; var vb = v << 12 | r; for (i = 0; i < 18; i++) { var on = vb >>> i & 1, A = T - 11 + i % 3, B = Math.floor(i / 3); s(A, B, on); s(B, A, on); } }
    var z = 0; for (var dir = T - 1; dir >= 1; dir -= 2) { if (dir === 6) dir = 5; for (var vt = 0; vt < T; vt++) for (j = 0; j < 2; j++) { var X = dir - j, Y = (dir + 1 & 2) === 0 ? T - 1 - vt : vt; if (!fx[Y][X] && z < fim.length * 8) { m[Y][X] = !!(fim[z >>> 3] >>> 7 - (z & 7) & 1); z++; } } }
    var F = [function (x, y) { return (x + y) % 2; }, function (x, y) { return y % 2; }, function (x) { return x % 3; }, function (x, y) { return (x + y) % 3; }, function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2; }, function (x, y) { return x * y % 2 + x * y % 3; }, function (x, y) { return (x * y % 2 + x * y % 3) % 2; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2; }];
    function mascara(q) { for (var y = 0; y < T; y++) for (var x = 0; x < T; x++) if (!fx[y][x] && F[q](x, y) === 0) m[y][x] = !m[y][x]; }
    function nota() { var t = 0, esc = 0, y, x, l, L;
      for (var o = 0; o < 2; o++) for (y = 0; y < T; y++) { L = ''; for (x = 0; x < T; x++) L += (o ? m[x][y] : m[y][x]) ? '1' : '0'; (L.match(/0{5,}|1{5,}/g) || []).forEach(function (h) { t += h.length - 2; }); for (l = 0; l + 11 <= T; l++) { var w = L.substr(l, 11); if (w === '10111010000' || w === '00001011101') t += 40; } }
      for (y = 0; y < T; y++) for (x = 0; x < T; x++) { if (m[y][x]) esc++; if (x < T - 1 && y < T - 1 && m[y][x] === m[y][x + 1] && m[y][x] === m[y + 1][x] && m[y][x] === m[y + 1][x + 1]) t += 3; }
      return t + Math.floor(Math.abs(esc * 20 - T * T * 10) / (T * T)) * 10; }
    var melhor = 0, menor = Infinity; for (i = 0; i < 8; i++) { mascara(i); formato(i); var pn = nota(); if (pn < menor) { menor = pn; melhor = i; } mascara(i); }
    mascara(melhor); formato(melhor); return m;
  }
  function svg(texto, o) { o = o || {}; var m = matriz(texto, o.nivel || 'Q'), mg = o.margem == null ? 4 : o.margem, T = m.length + mg * 2, d = '';
    m.forEach(function (l, y) { for (var x = 0; x < l.length; x++) if (l[x]) { var i = x; while (x + 1 < l.length && l[x + 1]) x++; d += 'M' + (i + mg) + ' ' + (y + mg) + 'h' + (x - i + 1) + 'v1h-' + (x - i + 1) + 'z'; } });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + T + ' ' + T + '" shape-rendering="crispEdges" role="img" aria-label="' + (o.rotulo || 'QR Code') + '">' + (o.fundo === 'nenhum' ? '' : '<rect width="' + T + '" height="' + T + '" fill="' + (o.fundo || '#fff') + '"/>') + '<path d="' + d + '" fill="' + (o.cor || '#0b1a33') + '"/></svg>'; }
  function endereco(caminho) { var fixo = (raiz.BEMQRER && raiz.BEMQRER.endereco) || 'https://tonalli.com.br/bemqrer/'; if (typeof location === 'undefined' || location.protocol.indexOf('http') !== 0) return fixo + caminho;
    var p = location.pathname, k = p.lastIndexOf('/bemqrer/'); return location.origin + (k >= 0 ? p.slice(0, k + 9) : '/') + caminho; }
  raiz.BemQR = { matriz: matriz, svg: svg, endereco: endereco };
  if (typeof module !== 'undefined') module.exports = raiz.BemQR;
})(typeof window !== 'undefined' ? window : globalThis);
