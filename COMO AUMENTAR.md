# Origens: como acrescentar um matemático

1. **Pesquisar** em fontes acadêmicas (MacTutor, Stanford Encyclopedia of Philosophy, museus, universidades). Separar o que é fato, tradição e lenda. Escrever com palavras próprias.
2. **Imagens**: só domínio público ou licença livre (Wikimedia Commons). Salvar em `img/`, anotar autor e licença em `creditos.json` e a legenda em `LEGENDAS`, no fim do `dados.js`. Olhar cada imagem antes de usar.
3. **Texto**: copiar o bloco de uma pessoa em `dados.js` e trocar tudo. Fração se escreve `{2/3}`. Cada pessoa tem 3 cartões e 3 perguntas.
4. **Figura interativa** (opcional): criar em `FIG`, no `index.html`, e citar o nome dela no conceito.
5. Rodar `node montar.js` (atualiza créditos e o uso sem internet). `node montar.js --icones` refaz o ícone.
6. Testar no tamanho do celular antes de publicar.

Próximos, em ordem: Arquimedes, Eratóstenes, Apolônio, Hiparco, Ptolomeu, Diofanto, Hipátia, Aryabhata, Brahmagupta, Al-Khwarizmi.
Os textos da tela inicial que dizem "dez" e "à Alexandria de Euclides" precisam mudar junto.

O progresso fica em `origens-v1` no aparelho. O endereço é dividido com os outros apps: nunca apagar caches que não comecem com `origens-`.
