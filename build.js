// Gera provas.js (final, com alternativas embaralhadas de forma determinística) a partir de provas/p1..p5.js
// Uso: node build.js
const fs = require('fs');
global.window = {};
for (const f of ['p1','p2','p3','p4','p5','ajustes']) require('./provas/' + f + '.js');
for (const P of window.PROVAS) { const aj = window.AJUSTES[P.id]; if (!aj) continue; Object.assign(P.textos, aj.textos); for (const [i, k] of Object.entries(aj.map)) { if (!P.textos[k]) throw new Error(P.id + ': texto ausente ' + k); P.questoes[+i].tx = k; } }
// agrupa questões do mesmo texto em blocos consecutivos (ordem do primeiro aparecimento)
for (const P of window.PROVAS) { const ordem = []; P.questoes.forEach(q => { if (q.tx && !ordem.includes(q.tx)) ordem.push(q.tx); }); const blocos = new Map(); P.questoes.forEach((q, i) => { const k = q.tx || ('_' + i); if (!blocos.has(k)) blocos.set(k, []); blocos.get(k).push({ q, i }); }); const novo = []; const vistos = new Set(); P.questoes.forEach((q, i) => { const k = q.tx || ('_' + i); if (vistos.has(k)) return; vistos.add(k); blocos.get(k).forEach(x => novo.push({ ...x.q, _i: x.i })); }); P.questoes = novo; }
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
for (const P of window.PROVAS) { P._cont = { cont: [0, 0, 0, 0, 0], ult: [] }; P.questoes.forEach(q => { if (q.fx) P._cont.cont[q.a ?? 0]++; }); }
const out = window.PROVAS.map(P => ({
  id: P.id, nome: P.nome, nivel: P.nivel, tema: P.tema,
  questoes: P.questoes.map((q, i) => {
    let ops = q.o.map((t, j) => ({ t, ok: j === (q.a ?? 0) }));
    if (!q.fx) {
      // posição da alternativa certa: sorteio determinístico que equilibra as letras (como nos gabaritos oficiais) e evita sequências longas
      const r = rng(hash(P.id + ':' + q._i));
      const cont = [0, 0, 0, 0, 0]; let u1 = -1, u2 = -1;
      P._cont = P._cont || { cont, ult: [] };
      const C = P._cont;
      const min = Math.min(...C.cont);
      let cand = [0, 1, 2, 3, 4].filter(l => C.cont[l] <= min + 1 && !(C.ult.length >= 2 && C.ult[C.ult.length - 1] === l && C.ult[C.ult.length - 2] === l));
      const alvo = cand[Math.floor(r() * cand.length)];
      const outros = ops.filter(o => !o.ok); for (let k = outros.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [outros[k], outros[j]] = [outros[j], outros[k]]; }
      const certo = ops.find(o => o.ok); ops = []; let it = 0; for (let l = 0; l < 5; l++) ops.push(l === alvo ? certo : outros[it++]);
    }
    if (!q.fx) { const pos = ops.findIndex(x => x.ok); P._cont.cont[pos]++; P._cont.ult.push(pos); } else P._cont.ult.push(q.a ?? 0);
    return { d: q.d, s: q.s, t: q.tx ? P.textos[q.tx] : '', q: q.q, o: ops.map(x => x.t), a: ops.findIndex(x => x.ok), e: q.e };
  })
}));
fs.writeFileSync('provas.js', '// Arquivo gerado por build.js. Edite os arquivos em provas/ e rode: node build.js\nwindow.PROVAS = ' + JSON.stringify(out) + ';\n');
for (const P of out) { const c = {}; P.questoes.forEach(q => c['ABCDE'[q.a]] = (c['ABCDE'[q.a]] || 0) + 1); console.log(P.id, P.questoes.length, JSON.stringify(c)); }
