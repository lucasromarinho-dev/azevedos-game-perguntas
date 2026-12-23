// Confere os arquivos deste repositório antes de enviar: node conferir.js
const fs = require('fs'), path = require('path');
const nivel = ['facil', 'medio', 'dificil'], assuntos = ['Futebol', 'Outros esportes', 'Música', 'Filmes e TV', 'Comida e bebida', 'Brasil e mundo', 'Dia a dia', 'Cultura geral'];
const chave = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const texto = (s, max) => typeof s === 'string' && s && s === s.trim() && s.length <= max;
const quest = i => texto(i.categoria, 60) && nivel.includes(i.dificuldade) && texto(i.pergunta, 600) && Array.isArray(i.alternativas) && i.alternativas.includes(i.resposta);
const bancos = {
  'perguntas.json': { minimo: 10000, item: quest },
  'desenhos/perguntas.json': { minimo: 10, item: quest },
  'esportes/perguntas.json': { minimo: 10, item: quest },
  'jogos/lance/temas.json': { minimo: 300, unico: 'tema', item: i => assuntos.includes(i.assunto) && texto(i.tema, 60) && (i.maximo === undefined || (Number.isInteger(i.maximo) && i.maximo > 1)) },
  'jogos/de-costas/palavras.json': { minimo: 1500, unico: 'palavra', item: i => texto(i.tema, 40) && nivel.includes(i.dificuldade) && texto(i.palavra, 20) && !/\s/.test(i.palavra) },
  'jogos/sintonia/reguas.json': { minimo: 300, item: i => assuntos.includes(i.assunto) && texto(i.tema, 32) && texto(i.de, 24) && texto(i.ate, 24) }
};
let ruim = 0;
for (const [arq, b] of Object.entries(bancos)) {
  const erros = []; let l = [];
  try {
    const t = fs.readFileSync(path.join(__dirname, arq), 'utf8');
    if (t.charCodeAt(0) === 0xFEFF) erros.push('arquivo com BOM');
    l = JSON.parse(t.replace(/^\uFEFF/, ''));
    if (l.length < b.minimo) erros.push('só ' + l.length + ' itens');
    const v = {};
    l.forEach((i, n) => {
      if (!b.item(i)) erros.push('item ' + (n + 1) + ' fora do formato: ' + JSON.stringify(i).slice(0, 120));
      if (b.unico) { const k = chave(i[b.unico]); if (v[k]) erros.push('repetido: ' + i[b.unico]); v[k] = 1; }
    });
  } catch (e) { erros.push(e.message); }
  console.log((erros.length ? 'FALHA ' : 'ok    ') + arq + ' | ' + l.length); erros.slice(0, 8).forEach(e => console.log('      ' + e)); ruim += erros.length;
}
process.exit(ruim ? 1 : 0);
