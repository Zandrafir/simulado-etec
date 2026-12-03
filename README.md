# Simulado Vestibulinho ETEC

Simulado online, não oficial, do Vestibulinho ETEC (ingresso no Ensino Médio).
5 provas de 50 questões (A a E, 4 horas), de fácil a muito difícil, no formato dos cadernos oficiais:
um tema por prova e questões em blocos com texto de apoio. Correção automática, gabarito comentado e painel do professor.

- `index.html`: simulado do aluno. `professor.html`: painel do professor (senha única, verificada no banco).
- `provas/p1.js` a `p5.js` + `provas/ajustes.js`: fonte das questões e textos. Depois de editar, rode `node build.js` para gerar `provas.js`.
- `config.js`: URL e chave pública do Supabase (a segurança vem das regras RLS e da função `ver_tentativas`).
- As questões são originais; não reproduzem as provas oficiais.
