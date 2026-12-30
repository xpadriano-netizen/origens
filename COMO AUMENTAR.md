# Origens: como acrescentar um matemático

1. **Pesquisar** em fontes acadêmicas (MacTutor, Stanford Encyclopedia of Philosophy, museus, universidades). Separar o que é fato, tradição e lenda. Escrever com palavras próprias.
2. **Imagens**: só domínio público ou licença livre (Wikimedia Commons). Salvar em `img/`, anotar autor e licença em `creditos.json` e a legenda em `LEGENDAS`, no fim do `dados.js`. Olhar cada imagem antes de usar.
3. **Texto**: copiar o bloco de uma pessoa em `dados.js` e trocar tudo. Fração se escreve `{2/3}`. Cada pessoa tem 3 cartões e 3 perguntas.
   Incluir o `id` da pessoa na época certa, em `EPOCAS`, no fim do `dados.js` (ou criar uma época nova).
4. **Figura interativa** (opcional): criar em `FIG`, no `index.html`, e citar o nome dela no conceito.
5. Rodar `node montar.js` (atualiza créditos e o uso sem internet). `node montar.js --icones` refaz o ícone.
6. Testar no tamanho do celular antes de publicar.

Já feitos: 100. Meta alcançada em dezembro de 2026.
A frase da tela inicial que diz “Cem vidas...” (no `index.html`) precisa mudar junto.
A ordem das páginas segue sozinha a ordem dos `ids` em `EPOCAS`.
Rever de tempos em tempos a página de Riemann: em novembro de 2026 foi anunciada uma prova da hipótese, ainda em exame.

Uso sem internet: o `montar.js` dá um código a cada arquivo, e o celular só baixa de novo o que mudou.
Wikimedia Commons: baixar devagar e só miniaturas de 500 ou 960 px; os originais são bloqueados.

O progresso fica em `origens-v1` no aparelho. O endereço é dividido com os outros apps: nunca apagar caches que não comecem com `origens-`.

Retrato pequeno (menos de 300 px): pôr `medalha: true` na pessoa, para ele aparecer em moldura. Pessoa viva: `morte: ""`.

Sala de aula: cada pessoa tem uma linha em `SALA` (ano, assunto, atividade, resposta), no fim do `dados.js`.
Histórias de ideias: ficam em `IDEIAS`, no fim do `dados.js`. Cada uma reaproveita as figuras das pessoas citadas em `figs`.

Pesquisa: selecionar uma palavra ou frase abre a barra Dicionário, Wikipédia, Internet e Claude (`pesquisa.js`). O achado pode ir para a anotação da página.
Sincronização: `sinc.js` no app e `servidor/servidor.mjs` no computador (Node, porta 8028, só pela rede privada do Tailscale, no caminho `/origens`). É separado do servidor da escola. Vão páginas visitadas, cartões, melhor resultado e anotações; tema e filtros ficam em cada aparelho.
Chave: `node servidor.mjs parear`. Nunca colocar a chave nem o endereço do computador neste repositório, que é público.
Testes do servidor: `node --test servidor/servidor.test.mjs`.
