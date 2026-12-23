# azevedos-game-perguntas

Conteúdo de todos os jogos do Azevedo's Games: perguntas, temas e palavras. Mudou aqui, os jogos baixam sozinhos,
sem instalar o aplicativo de novo.

| Jogo | Arquivo | Itens |
|---|---|---|
| Quest (TV) e Loter Games | `perguntas.json` | 13.986 perguntas |
| Loter Games, desenhos | `desenhos/perguntas.json` | 1.000 perguntas |
| Loter Games, esportes | `esportes/perguntas.json` | 3.460 perguntas |
| Lance | `jogos/lance/temas.json` | 621 temas |
| Adivinha (era De Costas) | `jogos/de-costas/palavras.json` | 2.448 palavras em 14 temas |
| Régua (era Sintonia) | `jogos/sintonia/reguas.json` | 1.362 réguas |
| Símbolos | `jogos/so-no-simbolo/palavras.json` | 854 palavras |
| Tribunal | `jogos/tribunal/casos.json` | 231 casos |
| Ordem | `jogos/na-ordem/desafios.json` | 175 desafios |
| Conquista | `jogos/conquista/perguntas.json` | 3.600 perguntas |
| Nexo | `jogos/nexo/palavras.json` | 758 palavras |

**Não mude de lugar nem de nome** os três `perguntas.json`: o app instalado e o site leem esses endereços.

## Regras para todos os arquivos

- Um arquivo por jogo, em `jogos/<jogo>/`. É uma lista JSON, um item por linha, em UTF-8 sem BOM.
- Todo jogo leva uma cópia dentro dele, para abrir sem internet. A cópia nova baixada daqui vale na próxima vez que o jogo abrir.
- Campo novo pode entrar; campo que já existe não muda de nome, porque versões antigas do app continuam lendo.
- Antes de enviar: `node conferir.js`.

## Formatos

**Perguntas:** `categoria`, `dificuldade` (`facil`, `medio`, `dificil`), `pergunta`, `resposta` e `alternativas` (4 opções, incluindo a resposta).
Régua de dificuldade para adultos competitivos, com fatos conferidos em fonte. Ano no enunciado é permitido em todas as categorias
(obrigatório para fatos de 2020 em diante, que ficam no máximo em `medio`). Categorias do `perguntas.json`: Geografia, História,
Ciências, Esportes, Entretenimento e Tecnologia. Banco v10.

**Lance:** `assunto`, `tema` e, só quando a lista é fechada, `maximo` (o lance não passa disso; por exemplo, 26 estados).
Assuntos: Futebol, Outros esportes, Música, Filmes e TV, Comida e bebida, Brasil e mundo, Dia a dia, Cultura geral.
Assunto novo precisa de mudança no jogo; tema novo, não.

**Adivinha:** `tema` (a família escolhe um por vez; são 14), `dificuldade` (só `facil` e `medio`) e `palavra`. SEMPRE UMA PALAVRA SÓ, simples, que todo mundo conhece: `escada`, `Neymar`. Nunca duas palavras, cena ou frase (o Lucas, 23/12/2026). Sem repetir entre temas.
Palavra que pouca gente conhece não entra. Entre parênteses fica o que separa duas palavras iguais; na tela os parênteses não aparecem.

**Régua:** `assunto` (os mesmos oito do Lance), `tema` (o assunto da dica, até 32 letras), `de` (ponta esquerda) e `ate` (ponta direita), até 24 letras cada.

**Símbolos:** `tema`, `dificuldade` (só `facil` e `medio`), `palavra` (até 32 letras) e `dica` (2 a 5 símbolos que o jogo conhece). Palavra com símbolo que não existe fica fora sozinha.

**Tribunal:** `assunto`, `caso` (frase com até 85 letras, sem dizer se é homem ou mulher) e `prova` (até 70 letras, serve aos dois lados).

**Ordem:** `assunto` (os oito do Lance), `tema` (a pergunta), `de` e `ate` (as pontas), `itens` já na ordem certa, cada um com `nome`, `valor` e `texto`, e `fonte`. Todo valor precisa de fonte.

**Conquista:** `categoria`, `dificuldade`, `pergunta` e `resposta`. Pergunta aberta, sem alternativas, com resposta curta de falar.

**Nexo:** `tema`, `dificuldade` (só `facil` e `medio`) e `palavra` (uma só, de 2 a 9 letras, substantivo que todo mundo conhece). No máximo três do mesmo tema saem em cada partida.
