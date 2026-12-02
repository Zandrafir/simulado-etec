// Gera provas.js (final, com alternativas embaralhadas de forma determinística) a partir de provas/p1..p5.js
// Uso: node build.js
const fs = require('fs');
global.window = {};
for (const f of ['p1','p2','p3','p4','p5']) require('./provas/' + f + '.js');
const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const out = window.PROVAS.map(P => ({
  id: P.id, nome: P.nome, nivel: P.nivel, tema: P.tema,
  questoes: P.questoes.map((q, i) => {
    let ops = q.o.map((t, j) => ({ t, ok: j === (q.a ?? 0) }));
    if (!q.fx) { const r = rng(hash(P.id + ':' + i)); for (let k = ops.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [ops[k], ops[j]] = [ops[j], ops[k]]; } }
    return { d: q.d, s: q.s, t: q.tx ? P.textos[q.tx] : '', q: q.q, o: ops.map(x => x.t), a: ops.findIndex(x => x.ok), e: q.e };
  })
}));
fs.writeFileSync('provas.js', '// Arquivo gerado por build.js. Edite os arquivos em provas/ e rode: node build.js\nwindow.PROVAS = ' + JSON.stringify(out) + ';\n');
for (const P of out) { const c = {}; P.questoes.forEach(q => c['ABCDE'[q.a]] = (c['ABCDE'[q.a]] || 0) + 1); console.log(P.id, P.questoes.length, JSON.stringify(c)); }
