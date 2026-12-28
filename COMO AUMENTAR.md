# Origens: como acrescentar um matemático

1. **Pesquisar** em fontes acadêmicas (MacTutor, Stanford Encyclopedia of Philosophy, museus, universidades). Separar o que é fato, tradição e lenda. Escrever com palavras próprias.
2. **Imagens**: só domínio público ou licença livre (Wikimedia Commons). Salvar em `img/`, anotar autor e licença em `creditos.json` e a legenda em `LEGENDAS`, no fim do `dados.js`. Olhar cada imagem antes de usar.
3. **Texto**: copiar o bloco de uma pessoa em `dados.js` e trocar tudo. Fração se escreve `{2/3}`. Cada pessoa tem 3 cartões e 3 perguntas.
   Incluir o `id` da pessoa na época certa, em `EPOCAS`, no fim do `dados.js` (ou criar uma época nova).
4. **Figura interativa** (opcional): criar em `FIG`, no `index.html`, e citar o nome dela no conceito.
5. Rodar `node montar.js` (atualiza créditos e o uso sem internet). `node montar.js --icones` refaz o ícone.
6. Testar no tamanho do celular antes de publicar.

Já feitos: 60, de Ahmes a Turing, mais dez brasileiros (época “Brasil”). Sugestões para uma próxima leva: Al-Kindi, Al-Biruni, Al-Tusi, Al-Kashi, Lagrange, Laplace, Fourier, Cauchy, Boole, Poincaré, Mary Somerville, Mandelbrot, Maryam Mirzakhani e mais brasileiros (Amoroso Costa, Teodoro Ramos, Maurício Peixoto, Elza Gomide, Manfredo do Carmo, Welington de Melo, Carolina Araujo).
A frase da tela inicial que diz “Sessenta vidas... ao Brasil de hoje” (no `index.html`) precisa mudar junto.
A ordem das páginas segue sozinha a ordem dos `ids` em `EPOCAS`.
Rever de tempos em tempos a página de Riemann: em novembro de 2026 foi anunciada uma prova da hipótese, ainda em exame.

Uso sem internet: o `montar.js` dá um código a cada arquivo, e o celular só baixa de novo o que mudou.
Wikimedia Commons: baixar devagar e só miniaturas de 500 ou 960 px; os originais são bloqueados.

O progresso fica em `origens-v1` no aparelho. O endereço é dividido com os outros apps: nunca apagar caches que não comecem com `origens-`.

Retrato pequeno (menos de 300 px): pôr `medalha: true` na pessoa, para ele aparecer em moldura. Pessoa viva: `morte: ""`.
