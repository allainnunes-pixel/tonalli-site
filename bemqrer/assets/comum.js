/* BemQRer: o que a pagina principal e a de privacidade dividem. Tudo vem do config.js; o que falta aparece marcado enquanto "revisao" for true */
(function () {
'use strict';
var d = document, F = window.BEMQRER || {}, V = F.vendedor || {}, ROT = { nome: 'nome de quem vende', documento: 'CPF ou CNPJ', endereco: 'endereço', email: 'e-mail' };
function todos(s, fn) { [].forEach.call(d.querySelectorAll(s), fn); }
function txt(t) { return d.createTextNode(t); }
function buraco(t) { var s = d.createElement('span'); s.className = 'falta'; s.textContent = '[falta ' + t + ']'; return s; }

/* quem vende: nome, documento, endereco e e-mail, um atras do outro */
if (!F.demonstracao) todos('.vende', function (p) { Object.keys(ROT).forEach(function (k, i) { if (i) p.appendChild(txt(', ')); p.appendChild(V[k] ? txt(V[k]) : buraco(ROT[k])); }); p.appendChild(txt('.')); });

/* nome da empresa de inteligencia artificial e da hospedagem */
todos('[data-nome]', function (s) { var n = F[s.dataset.nome]; if (n) s.textContent = ' (' + n + ')'; else if (F.revisao) { s.appendChild(txt(' ')); s.appendChild(buraco('dizer qual')); } });

/* links pro WhatsApp: sem numero, some; na revisao, avisa que falta */
todos('a[data-oi]', function (a) {
  if (F.whatsapp) { a.href = 'https://wa.me/' + F.whatsapp + '?text=' + encodeURIComponent(a.dataset.oi); a.rel = 'noopener'; }
  else if (F.revisao) a.parentNode.replaceChild(buraco('o número do WhatsApp'), a);
  else return;
  todos('.com-zap', function (p) { p.hidden = false; });
});

if (F.prazoEntrega) todos('.prazo', function (p) { p.textContent = F.prazoEntrega + ' A data é combinada na conversa, antes de começar.'; });
if (F.instagram) todos('#links', function (l) { var a = d.createElement('a'); a.href = 'https://www.instagram.com/' + F.instagram + '/'; a.rel = 'noopener'; a.textContent = 'Instagram'; l.appendChild(txt(' ')); l.appendChild(a); });

if (!F.revisao) return;
d.documentElement.classList.add('revisao');
todos('.previa', function (p) { p.hidden = false; });
var falta = [];
if (!F.whatsapp) falta.push('o WhatsApp que recebe os pedidos');
if (!V.nome || !V.documento || !V.endereco || !V.email) falta.push('quem aparece como vendedor');
if (!F.prazoEntrega) falta.push('o prazo de entrega');
if (!F.inteligencia || !F.hospedagem) falta.push('o nome da inteligência artificial e da hospedagem na página de privacidade');
falta.push('confirmar os preços e o que vai em cada plano');
todos('#falta', function (p) { p.textContent = 'Falta decidir ' + falta.slice(0, -1).join(', ') + (falta.length > 1 ? ' e ' : '') + falta[falta.length - 1] + '.'; });
})();
