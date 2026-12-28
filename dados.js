// Os personagens do app, do mais antigo ao mais novo. Formato explicado no COMO AUMENTAR.md.
// {a/b} vira fração. s: "fato" (documentado), "tradicao" (contado por autores antigos, séculos depois), "lenda" (sem apoio ou negado pelos historiadores).
const MT = n => ({ t: "MacTutor, Universidade de St Andrews (biografia)", u: "https://mathshistory.st-andrews.ac.uk/Biographies/" + n + "/" });
const SEP = (n, t) => ({ t: "Stanford Encyclopedia of Philosophy: " + t, u: "https://plato.stanford.edu/entries/" + n + "/" });
const MT2 = (n, t) => ({ t: "MacTutor: " + t, u: "https://mathshistory.st-andrews.ac.uk/Biographies/" + n + "/" });
window.PESSOAS = [
{
  id: "ahmes", nome: "Ahmes", chamada: "O escriba que assinou a matemática", quem: "Escriba", povo: "Egito",
  nasc: "c. 1680 a.C.", morte: "c. 1620 a.C.", local: "Egito (cidade desconhecida)", hoje: "Egito",
  datas: "O MacTutor propõe 1680 a 1620 a.C. O Museu Britânico data o papiro em cerca de 1550 a.C. Para o texto copiado, o MacTutor dá cerca de 2000 a.C.",
  capa: "ahmes1", retrato: "Não existe retrato de Ahmes. O que sobrou dele é a própria letra, no papiro.",
  resumo: "Há mais de 3.500 anos, um escriba egípcio copiou um rolo de problemas de matemática e fez algo raro: escreveu o próprio nome. Costuma ser considerado a pessoa mais antiga ligada à matemática que conhecemos pelo nome.",
  historia: [
    ["Um nome no papiro", "Tudo o que sabemos sobre Ahmes está no documento que ele escreveu. Ele mesmo avisa que não é o autor: copiava um texto mais antigo, do reinado de Amenemhat III, por volta de 1850 a.C. Era o trabalho de um escriba, um dos poucos que sabiam ler, escrever e calcular num reino que precisava medir terras, dividir pão e encher celeiros."],
    ["De Tebas a Londres", "Em 1858, o escocês Alexander Henry Rhind, que tinha ido ao Egito por motivo de saúde, comprou o rolo. Em 1863 ele chegou ao Museu Britânico, onde está até hoje. Por isso se chama Papiro de Rhind, embora muitos prefiram a homenagem mais justa: Papiro de Ahmes."],
    ["Um livro de problemas", "O papiro traz tabelas de frações e mais de 80 problemas: divisão de pães, volume de celeiros, áreas, progressões. Não há demonstrações nem fórmulas gerais. O leitor aprende pelo exemplo, repetindo o caminho, e confere a resposta no fim. Parece familiar?"]
  ],
  conceitos: [
    ["Multiplicar só dobrando", "Para fazer 41 × 59, o escriba dobrava o 59 (1, 2, 4, 8, 16, 32 vezes) e somava as linhas que formam 41, isto é, 32 + 8 + 1. É a ideia do sistema binário, usada muito antes dos computadores.", "dobras"],
    ["Frações de numerador 1", "Fora {2/3} e, mais raramente, {3/4}, os egípcios escreviam as frações como soma de frações unitárias diferentes. Assim, {2/5} virava {1/3} + {1/15}. O papiro abre com uma tabela pronta para dividir 2 pelos ímpares."],
    ["Falsa posição", "Problema 24: uma quantidade somada à sua quarta parte dá 15. Ahmes chuta 4, porque é fácil tirar a quarta parte: 4 + 1 = 5. Como 15 é o triplo de 5, a resposta é o triplo de 4: 12. É a proporcionalidade no lugar da equação."],
    ["Um círculo quase quadrado", "Para a área do círculo, ele tirava {1/9} do diâmetro e elevava o resto ao quadrado. Isso equivale a usar π ≈ {256/81} ≈ 3,16, um erro menor que 1%."]
  ],
  fatos: [
    ["fato", "Ahmes escreveu no papiro o próprio nome e disse que copiava um texto mais antigo."],
    ["fato", "A contagem dos problemas varia: 84 para o Museu Britânico, 87 para o MacTutor."],
    ["lenda", "Que Ahmes tenha inventado essa matemática. Ele mesmo diz que não."]
  ],
  filosofia: ["Saber fazer ou saber por quê?", "O papiro ensina o caminho, mas não explica por que ele funciona. Os gregos, mais tarde, fariam da pergunta “por quê?” o centro da matemática. Na sua aula, quando o exemplo basta e quando é preciso demonstrar?"],
  galeria: ["ahmes2"],
  videos: [["XQojPm2LsAE", "Método da falsa posição (Papiro de Rhind)", "História da Matemática, UFPA", "9 min"]],
  cartoes: [["Quem costuma ser considerado a pessoa mais antiga ligada à matemática que conhecemos pelo nome?", "Ahmes, escriba egípcio que copiou o Papiro de Rhind."], ["Como os egípcios multiplicavam?", "Dobrando um dos números e somando as linhas certas (potências de 2)."], ["O que é a falsa posição?", "Chutar um valor fácil e corrigir a resposta por proporção."]],
  quiz: [["Por que o documento se chama Papiro de Rhind?", ["Rhind era o escriba", "Rhind o comprou no Egito, em 1858", "Rhind é a cidade onde foi achado", "Rhind o traduziu do grego"], 1, "Alexander Henry Rhind comprou o rolo no Egito. Quem o escreveu foi Ahmes."],
    ["Uma quantidade mais a sua quarta parte dá 15. Que quantidade é essa?", ["10", "11", "12", "13"], 2, "12 + 3 = 15. É o Problema 24 do papiro."],
    ["Que fração os egípcios usavam mesmo não tendo numerador 1?", ["{2/3}", "{3/5}", "{2/5}", "{5/6}"], 0, "{2/3} era a grande exceção; as outras três viravam somas de frações unitárias."]],
  fontes: [MT("Ahmes"), { t: "MacTutor: a matemática nos papiros egípcios", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/" }, { t: "Museu Britânico: Papiro de Rhind (EA10057)", u: "https://www.britishmuseum.org/collection/object/Y_EA10057" }, { t: "Wikipédia: Papiro de Rhind (em inglês)", u: "https://en.wikipedia.org/wiki/Rhind_Mathematical_Papyrus" }]
},
{
  id: "baudhayana", nome: "Baudhayana", chamada: "A geometria das cordas e dos altares", quem: "Sacerdote e geômetra", povo: "Índia",
  nasc: "c. 800 a.C.", morte: "desconhecida", local: "Índia (lugar desconhecido)", hoje: "Índia",
  datas: "A data é uma estimativa. O MacTutor avisa que não há dados nem para calcular quanto tempo ele viveu.",
  capa: "baudhayana1", retrato: "Não existe retrato de Baudhayana. A foto mostra a réplica de um altar védico em forma de falcão, do tipo que esses textos ensinam a montar.",
  resumo: "Autor do mais antigo Sulbasutra que chegou até nós, um manual para construir altares com cordas e estacas. Nele está, em palavras, a relação que chamamos de teorema de Pitágoras, séculos antes de Pitágoras.",
  historia: [
    ["Um homem quase invisível", "Dele só conhecemos o texto. Pelo que escreve, os historiadores supõem que era sacerdote védico e também artesão habilidoso, alguém que de fato construía os altares que descrevia."],
    ["Matemática para o sagrado", "Nos rituais védicos, o altar precisava ter forma e área exatas, e alguns tinham a forma de um falcão. Trocar a forma sem mudar a área exige geometria de verdade. A matemática nasceu ali como cuidado com o rito, e não como curiosidade."],
    ["A corda", "A palavra sulba passou a indicar a corda de medir. Esticada entre estacas, ela traçava retas, círculos e ângulos retos no chão. A régua e o compasso dos gregos têm na corda um parente mais velho."]
  ],
  conceitos: [
    ["A diagonal do quadrado", "“A corda esticada na diagonal de um quadrado produz uma área que é o dobro da original.” É o caso particular do teorema em que os dois catetos são iguais.", "diagonal"],
    ["Ternos pitagóricos", "Os Sulbasutras usam ternos como 5, 12, 13, também 8, 15, 17 e 12, 35, 37. Com uma corda nessas medidas, o ângulo reto aparece sozinho."],
    ["√2 com cinco casas certas", "O texto manda somar à medida o seu terço, mais um quarto desse terço, e tirar {1/34} dessa última parte: 1 + {1/3} + {1/12} − {1/408} = {577/408} ≈ 1,414216. O valor correto começa por 1,414214."],
    ["Vários valores para π", "Conforme a construção, os círculos dele equivalem a usar π como 3,004, 3,114 ou 3,202. Para um altar, a diferença mal se notava."]
  ],
  fatos: [
    ["fato", "O texto traz também a versão geral: a diagonal de um retângulo produz, sozinha, as áreas que os dois lados produzem separados. As fontes divergem: o MacTutor só atribui essa versão a outro Sulbasutra, o de Katyayana."],
    ["fato", "Não há demonstrações nos Sulbasutras: as regras são dadas prontas, sem separar as exatas das aproximadas."],
    ["lenda", "Que Baudhayana tenha demonstrado o teorema. O texto o enuncia e o usa, mas não o prova."]
  ],
  filosofia: ["De quem é um teorema?", "Babilônios, indianos, gregos e chineses conheceram a mesma relação. Um teorema pertence a quem o usou primeiro, a quem o demonstrou ou a quem ficou com o nome? Talvez a resposta mais bonita seja: à humanidade."],
  galeria: ["baudhayana2"],
  videos: [["mL9Q9pm96Qw", "O teorema de Baudhayana-Pitágoras (em inglês)", "Khan Academy India", "9 min"]],
  cartoes: [["O que são os Sulbasutras?", "Textos indianos com regras de geometria para construir altares."], ["Que área produz a diagonal de um quadrado, segundo Baudhayana?", "O dobro da área do quadrado original."], ["Que fração Baudhayana usa para √2?", "577/408, com cinco casas decimais corretas."]],
  quiz: [["Para que servia a geometria dos Sulbasutras?", ["Cobrar impostos", "Construir altares", "Navegar", "Prever eclipses"], 1, "Os altares védicos precisavam de forma e área exatas."],
    ["Um quadrado tem área 9. Qual é a área do quadrado construído sobre a diagonal dele?", ["12", "15", "18", "27"], 2, "É o dobro: 18."],
    ["Qual destes ternos aparece nos Sulbasutras?", ["5, 12, 13", "4, 5, 6", "6, 7, 8", "2, 3, 4"], 0, "5² + 12² = 25 + 144 = 169 = 13²."]],
  fontes: [MT("Baudhayana"), { t: "MacTutor: os Sulbasutras indianos", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/" }, { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Baudhayana_sutras" }]
},
{
  id: "tales", nome: "Tales de Mileto", chamada: "A primeira pergunta sem mitos", quem: "Filósofo, engenheiro e geômetra", povo: "Grécia",
  nasc: "c. 624 a.C.", morte: "c. 547 a.C.", local: "Mileto, na Jônia", hoje: "perto de Söke, Turquia", mapa: [37.5302, 27.2784],
  capa: "tales1", retrato: "Gravura do século XIX. Ninguém sabe como era o rosto de Tales.",
  resumo: "É lembrado como o primeiro filósofo grego: em vez de perguntar que deus fez o mundo, perguntou de que o mundo é feito. A tradição também põe nas mãos dele os primeiros teoremas da geometria.",
  historia: [
    ["Mileto, porta do mundo", "Mileto era um porto rico, onde se cruzavam gregos, egípcios e povos da Mesopotâmia. A tradição conta que Tales foi ao Egito e trouxe de lá a geometria. Nenhum escrito dele sobreviveu, e talvez ele nem tenha escrito: já no tempo de Aristóteles não havia livro seu."],
    ["Um dos Sete Sábios", "Ele entrou na lista dos Sete Sábios da Grécia. Plutarco dizia que foi o único deles cuja sabedoria passou do que é apenas útil. Mas também era homem prático: aconselhou as cidades da Jônia a se unirem e evitou uma aliança perigosa com o rei Creso."],
    ["O dia que virou noite", "Em 28 de maio de 585 a.C., um eclipse do Sol interrompeu uma batalha entre medos e lídios, que fizeram as pazes. Heródoto escreveu que Tales o havia previsto. Os historiadores duvidam: na época não existia método para prever um eclipse solar num lugar determinado."]
  ],
  conceitos: [
    ["A sombra da pirâmide", "Na hora em que a sua sombra tem o seu tamanho, a sombra da pirâmide também tem a altura dela. Plutarco conta uma versão mais geral, com uma estaca: as alturas e as sombras formam a mesma razão. Mova o Sol e confira.", "sombra"],
    ["Cinco teoremas", "A tradição atribui a ele: o diâmetro divide o círculo ao meio; os ângulos da base do triângulo isósceles são iguais; ângulos opostos pelo vértice são iguais; dois triângulos com dois ângulos e um lado iguais são congruentes; todo ângulo inscrito numa semicircunferência é reto."],
    ["Dois “teoremas de Tales”", "No Brasil, o nome indica as paralelas cortadas por transversais. Em inglês e em alemão, costuma indicar o ângulo reto na semicircunferência. Os dois nomes foram dados muito depois dele.", "semicirculo"]
  ],
  fatos: [
    ["fato", "O eclipse de 28 de maio de 585 a.C. aconteceu."],
    ["tradicao", "Os cinco teoremas e a medida da pirâmide: quem conta são Proclo, Plutarco e Diógenes Laércio, muitos séculos depois."],
    ["lenda", "Que Tales tenha calculado a data do eclipse. O historiador Otto Neugebauer mostrou que isso é muito improvável."]
  ],
  filosofia: ["Tudo é água", "Aristóteles conta que, para Tales, a água era a origem de todas as coisas. A resposta envelheceu; a pergunta não. Buscar um único princípio por trás de tudo, sem recorrer aos deuses, é o gesto que inaugura a filosofia e a ciência."],
  galeria: ["tales2"],
  videos: [["cWkU6fGoYA8", "Tales e a altura da pirâmide", "prmberndt", "1 min 30"]],
  cartoes: [["O que Tales perguntou de novo?", "De que o mundo é feito, sem recorrer aos deuses. Resposta dele: água."], ["Como medir a pirâmide pela sombra?", "Comparando com a sombra de uma estaca: altura e sombra têm a mesma razão."], ["Quanto mede o ângulo inscrito numa semicircunferência?", "90 graus."]],
  quiz: [["Uma estaca de 1 m faz sombra de 1,5 m. No mesmo instante, a sombra da torre mede 30 m. Qual é a altura da torre?", ["15 m", "20 m", "30 m", "45 m"], 1, "30 ÷ 1,5 = 20 m."],
    ["Onde fica hoje a antiga Mileto?", ["Grécia", "Egito", "Itália", "Turquia"], 3, "Na costa oeste da Turquia, perto de Söke."],
    ["O que os historiadores pensam da previsão do eclipse?", ["Está comprovada", "É muito improvável", "Foi feita por Heródoto", "O eclipse não existiu"], 1, "O eclipse aconteceu, mas não havia método para prevê-lo naquele lugar."]],
  fontes: [MT("Thales"), { t: "Internet Encyclopedia of Philosophy: Thales of Miletus", u: "https://iep.utm.edu/thales/" }]
},
{
  id: "pitagoras", nome: "Pitágoras de Samos", chamada: "Tudo é número", quem: "Filósofo e mestre de uma comunidade", povo: "Grécia",
  nasc: "c. 570 a.C.", morte: "c. 490 a.C.", local: "Samos, na Jônia", hoje: "ilha de Samos, Grécia", mapa: [37.6906, 26.9425],
  capa: "pitagoras1", retrato: "Busto dos Museus Capitolinos, em Roma. É um retrato imaginado: não há imagem feita em vida.",
  resumo: "O nome mais famoso da matemática é também um dos mais misteriosos. Pitágoras não deixou nada escrito. Fundou uma comunidade que via nos números a chave da música, do céu e da alma.",
  historia: [
    ["De Samos a Crotona", "Nasceu na ilha de Samos. Por volta dos quarenta anos mudou-se para Crotona, no sul da Itália, e lá reuniu seus seguidores. As viagens ao Egito e à Babilônia aparecem em biografias escritas muitos séculos depois, por autores que o tratavam quase como um deus."],
    ["Uma vida em comum", "Os pitagóricos seguiam regras de alimentação, silêncio e disciplina, e acreditavam que a alma é imortal e renasce em outros corpos. Homens e mulheres podiam entrar. Em vida, Pitágoras era famoso por isso, e não pela matemática."],
    ["Quem descobriu o quê?", "Na comunidade, as descobertas eram atribuídas ao mestre. Por isso, hoje se fala com mais segurança em “os pitagóricos” do que em “Pitágoras”. Os primeiros deles que reconhecemos como grandes matemáticos vieram depois, como Arquitas de Tarento."]
  ],
  conceitos: [
    ["O teorema", "No triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos. Os babilônios já usavam essa relação cerca de mil anos antes.", "pitagoras"],
    ["A música dos números", "Uma corda dividida ao meio soa uma oitava acima. Com {2/3} do comprimento, soa a quinta; com {3/4}, a quarta. Razões simples, sons que combinam. Toque e ouça.", "monocordio"],
    ["A tetráctis", "1 + 2 + 3 + 4 = 10. Dez pontos formam um triângulo perfeito, que os pitagóricos consideravam sagrado. Ali cabem as razões da música: 2:1, 3:2 e 4:3.", "tetractis"],
    ["O susto do irracional", "Se tudo é número inteiro ou razão entre inteiros, quanto mede a diagonal do quadrado de lado 1? Nenhuma fração serve. A descoberta das grandezas incomensuráveis, feita entre os pitagóricos, obrigou a repensar o que é um número."]
  ],
  fatos: [
    ["fato", "Pitágoras viveu entre Samos e Crotona e fundou uma comunidade influente."],
    ["tradicao", "O sacrifício de um boi para festejar o teorema. A história vem de dois versos de data incerta."],
    ["lenda", "Que Pitágoras tenha demonstrado o teorema. A Enciclopédia de Stanford diz que não há nenhum indício disso; o MacTutor admite só que ele “pode ter sido” o primeiro."],
    ["lenda", "Que Hipaso tenha sido afogado por revelar os irracionais. É uma história tardia, com versões que se contradizem."]
  ],
  filosofia: ["O mundo é feito de matemática?", "Aristóteles resumiu os pitagóricos assim: para eles, as coisas são números. Quando a física descreve o universo com equações, essa ideia volta. A matemática está no mundo ou está no nosso modo de olhar para ele?"],
  galeria: ["pitagoras2", "pitagoras3"],
  videos: [["gsHJl7nhhgg", "Como o estudo dos triângulos mudou a matemática (desde antes de Pitágoras)", "BBC News Brasil", "6 min"]],
  cartoes: [["Que razão dá a oitava?", "2 para 1: metade da corda."], ["O que é a tetráctis?", "O triângulo de dez pontos: 1 + 2 + 3 + 4 = 10."], ["Pitágoras demonstrou o teorema?", "Não há indício disso. A relação já era conhecida pelos babilônios cerca de mil anos antes."]],
  quiz: [["Pelo que Pitágoras era famoso em seu tempo?", ["Pela demonstração do teorema", "Pelos livros que escreveu", "Pelos ensinamentos sobre a alma e o modo de vida", "Pela previsão de um eclipse"], 2, "Segundo a Enciclopédia de Stanford, a fama vinha da alma, dos ritos e da vida disciplinada."],
    ["Com que fração da corda se ouve a quinta?", ["{1/2}", "{2/3}", "{3/4}", "{4/5}"], 1, "A razão da quinta é 3 para 2."],
    ["O que a diagonal do quadrado de lado 1 mostrou?", ["Que existem grandezas que nenhuma fração mede", "Que π é 3", "Que todo número é par", "Que o círculo é perfeito"], 0, "√2 não é razão entre inteiros."]],
  fontes: [MT("Pythagoras"), SEP("pythagoras", "Pythagoras")]
},
{
  id: "zenao", nome: "Zenão de Eleia", chamada: "O infinito entre dois passos", quem: "Filósofo", povo: "Magna Grécia",
  nasc: "c. 490 a.C.", morte: "c. 425 a.C.", local: "Eleia, na Magna Grécia", hoje: "Velia, sul da Itália", mapa: [40.1606, 15.1553],
  capa: "zenao1", retrato: "Gravura do acervo do Rijksmuseum, em Amsterdã. É um retrato imaginado.",
  resumo: "Com histórias curtas sobre uma corrida, uma flecha e uma tartaruga, Zenão mostrou que o movimento e o infinito são muito mais difíceis de entender do que parecem. A matemática levou mais de dois mil anos para responder.",
  historia: [
    ["Discípulo de Parmênides", "Zenão estudou com Parmênides, para quem a realidade é uma só e nunca muda. Platão conta que os dois visitaram Atenas por volta de 450 a.C. e conversaram com um Sócrates ainda jovem. Não é certo que o encontro tenha ocorrido, mas as idades combinam."],
    ["O livro roubado", "Segundo Platão, o livro de Zenão era obra da juventude e circulou porque alguém o roubou. Proclo fala em quarenta paradoxos. O livro se perdeu, e conhecemos os principais porque Aristóteles os discutiu na Física."],
    ["A tartaruga na taça", "Uma taça do século V a.C., hoje num museu de Roma, mostra um herói correndo à frente de uma grande tartaruga. Pode ser a primeira “resposta” ao paradoxo, talvez feita ainda em vida de Zenão."]
  ],
  conceitos: [
    ["Aquiles e a tartaruga", "A tartaruga sai na frente. Quando Aquiles chega aonde ela estava, ela já andou um pouco. E de novo, e de novo. Se há sempre mais um trecho, como ele a alcança? Avance os passos e veja.", "aquiles"],
    ["A dicotomia", "Para atravessar a sala, é preciso chegar à metade; antes, à metade da metade; antes ainda, a um oitavo. Se há sempre um passo anterior, como começar?", "dicotomia"],
    ["A flecha", "Em cada instante, a flecha ocupa exatamente um lugar do seu tamanho. Num instante ela não se move. Se o tempo é feito de instantes, quando ela se move?"],
    ["A resposta da matemática", "{1/2} + {1/4} + {1/8} + ... = 1. Infinitas parcelas podem ter soma finita. A ideia ganhou definição rigorosa no século XIX, com Cauchy e o conceito de limite. Os filósofos ainda discutem se isso resolve tudo."]
  ],
  fatos: [
    ["fato", "Os paradoxos do movimento chegaram até nós pela Física de Aristóteles."],
    ["tradicao", "Zenão teria morrido ao enfrentar um tirano. Os relatos se contradizem, e não dá para saber quanto há de verdade."],
    ["fato", "Ele não é Zenão de Cítio, o fundador do estoicismo, que viveu mais de um século depois."]
  ],
  filosofia: ["Os sentidos ou a razão?", "Você vê Aquiles passar a tartaruga, e o argumento diz que não pode. Zenão nos obriga a escolher em quem confiar. Um bom paradoxo não atrapalha o conhecimento: ele mostra onde ainda não entendemos."],
  galeria: ["zenao2"],
  videos: [["EfqVnj-sgcc", "O que é o paradoxo da dicotomia de Zenão? (inglês, com legendas)", "TED-Ed", "4 min"]],
  cartoes: [["Quanto dá 1/2 + 1/4 + 1/8 + ...?", "1. Infinitas parcelas com soma finita."], ["Quem foi o mestre de Zenão?", "Parmênides, da escola de Eleia."], ["Por onde conhecemos os paradoxos do movimento?", "Pela Física de Aristóteles. O livro de Zenão se perdeu."]],
  quiz: [["Aquiles corre 10 vezes mais rápido e a tartaruga sai 90 m à frente. Onde ele a alcança?", ["A 90 m da largada dele", "A 99 m", "A 100 m", "Nunca"], 2, "90 + 9 + 0,9 + ... = 100. Enquanto ele corre 100 m, ela anda 10 m."],
    ["O que o paradoxo da dicotomia questiona?", ["Que a Terra gira", "Que um movimento possa começar ou terminar", "Que existam números", "Que o círculo tenha área"], 1, "Há sempre uma metade a percorrer antes."],
    ["Que conceito deu rigor à soma infinita?", ["Limite", "Proporção", "Logaritmo", "Ângulo"], 0, "O limite, definido com rigor no século XIX."]],
  fontes: [MT("Zeno_of_Elea"), SEP("zeno-elea", "Zeno of Elea"), SEP("paradox-zeno", "Zeno’s Paradoxes")]
},
{
  id: "hipocrates", nome: "Hipócrates de Quios", chamada: "O homem que mediu a lua crescente", quem: "Geômetra", povo: "Grécia",
  nasc: "c. 470 a.C.", morte: "c. 410 a.C.", local: "ilha de Quios", hoje: "Quios, Grécia", mapa: [38.3676, 26.1362],
  capa: null, retrato: "Não conhecemos retrato confiável de Hipócrates de Quios. No lugar do rosto, o desenho que o tornou imortal: a lúnula e o triângulo de mesma área.",
  resumo: "Perdeu a fortuna e encontrou a geometria. Foi o primeiro a calcular com exatidão a área de uma figura de lados curvos e o primeiro a escrever um livro de Elementos, mais de um século antes de Euclides.",
  historia: [
    ["Do comércio à geometria", "Era mercador. Uma versão diz que piratas tomaram seu navio; Aristóteles conta que ele foi enganado por cobradores de taxas em Bizâncio. Foi a Atenas cuidar do prejuízo, começou a ouvir as aulas dos filósofos e saiu geômetra."],
    ["Professor em Atenas", "Teria passado cerca de vinte anos na cidade, entre 450 e 430 a.C. Conta-se que os pitagóricos permitiram que ele cobrasse para ensinar geometria, porque havia perdido os bens. Seria um dos primeiros professores de matemática pagos de que se tem notícia."],
    ["O primeiro “Elementos”", "Proclo afirma que foi o primeiro a organizar a geometria num livro de Elementos. A obra se perdeu, mas os historiadores acreditam que boa parte dos Livros I e II de Euclides já estava lá."]
  ],
  conceitos: [
    ["A lúnula", "A lua crescente entre dois arcos tem exatamente a área de um triângulo. Curva igual a reta, sem π e sem aproximação. Toque para ver a demonstração.", "lunula"],
    ["Círculos e quadrados", "Áreas de círculos estão entre si como os quadrados dos diâmetros. Se o diâmetro dobra, a área fica quatro vezes maior. Era a peça de que ele precisava para as lúnulas."],
    ["Duplicar o cubo", "Que aresta tem o cubo com o dobro do volume? Ele mostrou que basta achar x e y com a/x = x/y = y/2a, pois então x³ = 2a³. Não resolveu o problema, mas o trocou por outro mais tratável, e todos seguiram por esse caminho."],
    ["A quadratura do círculo", "Construir, com régua e compasso, um quadrado de mesma área que um círculo. As lúnulas davam esperança. Em 1882, Lindemann provou que π é transcendente: a construção é impossível."]
  ],
  fatos: [
    ["fato", "O estudo das lúnulas chegou até nós por Simplício, que copiou o historiador Eudemo, aluno da escola de Aristóteles."],
    ["fato", "Ele não é Hipócrates de Cós, o pai da medicina. Os dois viveram na mesma época."],
    ["tradicao", "Os piratas e o golpe em Bizâncio: há mais de uma versão para a perda da fortuna."]
  ],
  filosofia: ["O valor de um quase", "Hipócrates não quadrou o círculo nem duplicou o cubo. Mesmo assim, abriu os caminhos que os outros seguiram. Quanto do conhecimento humano nasceu de tentativas que não chegaram aonde queriam?"],
  galeria: [],
  videos: [["Mq2yD2WYDI4", "A lúnula de Hipócrates e a geometria plana", "Universo Narrado", "9 min"]],
  cartoes: [["O que é uma lúnula?", "A região em forma de lua crescente entre dois arcos de círculo."], ["Quem escreveu o primeiro livro de Elementos?", "Hipócrates de Quios, segundo Proclo."], ["Quando se provou que a quadratura do círculo é impossível?", "Em 1882, por Lindemann (π é transcendente)."]],
  quiz: [["Hipócrates de Quios foi...", ["o pai da medicina", "geômetra e autor do primeiro Elementos", "rei de Atenas", "aluno de Euclides"], 1, "O médico é Hipócrates de Cós."],
    ["O diâmetro de um círculo triplica. A área fica...", ["3 vezes maior", "6 vezes maior", "9 vezes maior", "27 vezes maior"], 2, "A área cresce com o quadrado: 3² = 9."],
    ["O que a lúnula tem de surpreendente?", ["Tem área igual à de um triângulo", "Não tem área", "É igual a π", "É um polígono"], 0, "Foi a primeira figura curva com área achada exatamente."]],
  fontes: [MT("Hippocrates"), { t: "MacTutor: a quadratura do círculo", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Squaring_the_circle/" }]
},
{
  id: "platao", nome: "Platão", chamada: "As formas por trás das coisas", quem: "Filósofo", povo: "Grécia",
  nasc: "c. 427 a.C.", morte: "347 a.C.", local: "Atenas", hoje: "Atenas, Grécia", mapa: [37.9923, 23.7081],
  datas: "A Enciclopédia de Stanford propõe 429 a.C., com dúvida.",
  capa: "platao1", retrato: "Cópia romana de um retrato feito por Silânion para a Academia, por volta de 370 a.C. É dos poucos que podem lembrar o rosto verdadeiro.",
  resumo: "Não descobriu teoremas, mas mudou o lugar da matemática no mundo. Para Platão, ela treina a alma para enxergar o que não muda. Quase toda a grande matemática do seu século foi feita por amigos e alunos dele.",
  historia: [
    ["O discípulo de Sócrates", "Nasceu numa família rica e poderosa de Atenas e pensava em fazer política. Em 399 a.C., a cidade condenou Sócrates à morte. Platão desistiu da carreira, viajou e, na Itália, conheceu os pitagóricos e a força da matemática."],
    ["A Academia", "Por volta de 387 a.C., fundou uma escola num bosque dedicado ao herói Academo. Dali vem a palavra “academia”. Aristóteles estudou lá por vinte anos, e Eudoxo também passou por ela."],
    ["Filosofia em forma de conversa", "Escreveu cerca de trinta diálogos, em geral com Sócrates no papel principal, e nunca fala em nome próprio. São filosofia e também grande literatura: vale ler um deles devagar, em voz alta."]
  ],
  conceitos: [
    ["Os cinco sólidos", "Só existem cinco poliedros regulares. No Timeu, Platão liga quatro deles aos elementos: tetraedro ao fogo, cubo à terra, octaedro ao ar e icosaedro à água. O dodecaedro ficou para o universo inteiro. Escolha um e gire.", "solidos"],
    ["As formas", "Nenhuma reta desenhada é perfeita: todo traço tem largura. Mesmo assim, raciocinamos sobre a reta perfeita. Para Platão, ela existe de verdade, fora do espaço e do tempo, e o desenho é só a sombra."],
    ["Dobrar o quadrado", "No Mênon, Sócrates faz perguntas a um jovem escravizado que nunca estudou geometria. O rapaz erra, percebe o erro e descobre que o quadrado de área dupla se constrói sobre a diagonal. Uma aula por perguntas, escrita há 2.400 anos."],
    ["A caverna", "Na República, prisioneiros tomam sombras por realidade até que um deles sai e vê o Sol. A matemática é um dos degraus da saída: acostuma o olhar ao que só o pensamento alcança."]
  ],
  fatos: [
    ["fato", "A Academia foi fundada por volta de 387 a.C. O imperador Justiniano mandou fechar a escola platônica de Atenas em 529 d.C."],
    ["tradicao", "A frase “não entre aqui quem não souber geometria” na porta da Academia só aparece em autores de muitos séculos depois."],
    ["tradicao", "Que “Platão” fosse apelido (“o largo”) e que o nome verdadeiro fosse Arístocles."]
  ],
  filosofia: ["Inventada ou descoberta?", "Se ninguém existisse, 7 ainda seria primo? Quem responde que sim é, em parte, platônico. Quem acha que a matemática é criação humana discorda dele. A discussão continua aberta entre os matemáticos de hoje."],
  galeria: ["platao2"],
  videos: [["1RWOpQXTltA", "A alegoria da caverna, de Platão (inglês, com legendas)", "TED-Ed", "5 min"], ["0beD8nOF2VM", "Sólidos de Platão", "Portal da Matemática OBMEP", "15 min"]],
  cartoes: [["Quais são os cinco sólidos de Platão?", "Tetraedro, cubo, octaedro, dodecaedro e icosaedro."], ["De onde vem a palavra “academia”?", "Do bosque de Academo, onde Platão fundou sua escola por volta de 387 a.C."], ["No Mênon, onde se constrói o quadrado de área dupla?", "Sobre a diagonal do quadrado original."]],
  quiz: [["Que sólido Platão ligou ao fogo?", ["Cubo", "Tetraedro", "Icosaedro", "Dodecaedro"], 1, "O tetraedro, o mais pontiagudo."],
    ["Quantos poliedros regulares existem?", ["Quatro", "Cinco", "Seis", "Infinitos"], 1, "Cinco. A prova está no último livro de Euclides."],
    ["Qual foi a contribuição de Platão para a matemática?", ["Demonstrou centenas de teoremas", "Deu a ela lugar central na formação e insistiu em definições e provas", "Inventou o zero", "Calculou π"], 1, "Ele influenciou pela escola e pelas ideias, e não por teoremas próprios."]],
  fontes: [MT("Plato"), SEP("plato", "Plato")]
},
{
  id: "eudoxo", nome: "Eudoxo de Cnido", chamada: "Quem domou o irracional", quem: "Matemático e astrônomo", povo: "Grécia",
  nasc: "c. 408 a.C.", morte: "c. 355 a.C.", local: "Cnido, na Ásia Menor", hoje: "Knidos, Turquia", mapa: [36.6861, 27.375],
  datas: "São as datas do MacTutor. Estudos do século XX preferem c. 390 a c. 337 a.C.",
  capa: "eudoxo1", retrato: "Não conhecemos retrato confiável de Eudoxo. A foto mostra um modelo das esferas que ele imaginou para o céu.",
  resumo: "Talvez o maior matemático grego antes de Arquimedes, e pouca gente conhece seu nome. Resolveu a crise dos irracionais e criou o método que, dois mil anos depois, viraria o cálculo integral.",
  historia: [
    ["O estudante pobre", "Estudou com Arquitas, na Itália, e medicina na Sicília. Em Atenas, para ouvir Platão, morava no porto do Pireu porque era mais barato, e todos os dias ia e voltava a pé."],
    ["Do Egito ao próprio observatório", "Passou mais de um ano no Egito, aprendendo astronomia com os sacerdotes de Heliópolis. Depois abriu uma escola em Cízico. De volta a Cnido, foi recebido com honras, ajudou a fazer as leis da cidade e construiu um observatório."],
    ["Tudo perdido, tudo presente", "Nenhuma obra sua chegou até nós. Mas o Livro V dos Elementos expõe a sua teoria das proporções, o Livro XII usa o seu método, e Arquimedes lhe deu o crédito pelas demonstrações."]
  ],
  conceitos: [
    ["O método da exaustão", "Inscreva no círculo um polígono e vá dobrando os lados. O que sobra fica menor que qualquer valor que você escolher. É o limite, antes de existir a palavra. Aumente os lados.", "exaustao"],
    ["Comparar o que não se mede", "Como comparar √2 com 1, se nenhuma fração resolve? Eudoxo definiu igualdade de razões usando só múltiplos inteiros: maior, igual ou menor. Funciona para racionais e irracionais. No século XIX, Dedekind disse ter se inspirado nele para definir os números reais."],
    ["O terço do cone", "O cone tem {1/3} do volume do cilindro de mesma base e altura, e a pirâmide tem {1/3} do prisma. Demócrito enunciou; Eudoxo demonstrou."],
    ["As esferas do céu", "Para explicar por que os planetas parecem andar para trás, combinou esferas que giram umas dentro das outras, 27 ao todo. Foi um dos primeiros modelos matemáticos do universo."]
  ],
  fatos: [
    ["fato", "Arquimedes atribui a Eudoxo as demonstrações dos volumes do cone e da pirâmide."],
    ["tradicao", "As caminhadas diárias entre o Pireu e Atenas."],
    ["fato", "Os historiadores ainda discutem quanto Eudoxo influenciou Dedekind."]
  ],
  filosofia: ["Chegar perto basta?", "O polígono nunca vira círculo. Mesmo assim, a área do círculo fica determinada sem erro. Eudoxo ensina que é possível falar com exatidão do infinito sem precisar tocá-lo."],
  galeria: ["eudoxo2"],
  videos: [["4BF4cvqwSMc", "Áreas e volumes: o método de exaustão de Eudoxo", "PROFMAT", "28 min"]],
  cartoes: [["O que é o método da exaustão?", "Aproximar uma figura curva por polígonos até a diferença ficar menor que qualquer valor dado."], ["Que livro de Euclides expõe a teoria das proporções de Eudoxo?", "O Livro V dos Elementos."], ["Que fração do cilindro é o cone?", "Um terço (mesma base e mesma altura)."]],
  quiz: [["Um cilindro tem volume 60 cm³. Qual é o volume do cone de mesma base e altura?", ["15 cm³", "20 cm³", "30 cm³", "40 cm³"], 1, "Um terço de 60 é 20."],
    ["Que problema a teoria das proporções de Eudoxo resolveu?", ["Comparar grandezas incomensuráveis", "Resolver equações do 3º grau", "Medir a Terra", "Contar os primos"], 0, "Ela vale para racionais e irracionais."],
    ["O método da exaustão é ancestral de qual área?", ["Estatística", "Cálculo integral", "Lógica", "Combinatória"], 1, "É a ideia do limite aplicada a áreas e volumes."]],
  fontes: [MT("Eudoxus"), { t: "Encyclopedia.com (Dictionary of Scientific Biography): Eudoxus of Cnidus", u: "https://www.encyclopedia.com/science/encyclopedias-almanacs-transcripts-and-maps/eudoxus-cnidus" }]
},
{
  id: "aristoteles", nome: "Aristóteles", chamada: "As regras do pensamento", quem: "Filósofo", povo: "Grécia",
  nasc: "384 a.C.", morte: "322 a.C.", local: "Estagira, na Calcídica", hoje: "norte da Grécia", mapa: [40.5917, 23.795],
  capa: "aristoteles1", retrato: "Cópia romana em mármore de um bronze atribuído a Lisipo, do tempo de Aristóteles.",
  frase: ["Todos os seres humanos desejam, por natureza, conhecer.", "Metafísica, primeira linha"],
  resumo: "Estudou quase tudo: animais, política, poesia, o céu. À matemática deu uma base que ela usa até hoje: a lógica, isto é, as regras que dizem quando uma conclusão segue das premissas.",
  historia: [
    ["O filho do médico", "Seu pai era médico do rei da Macedônia. Órfão ainda menino, foi criado por um tutor. Aos dezessete anos entrou na Academia de Platão e lá ficou vinte anos, primeiro como aluno, depois como professor."],
    ["O observador", "Depois da morte de Platão, viveu em Assos e na ilha de Lesbos, estudando animais e plantas com um cuidado que só seria superado muitos séculos depois. Passou também sete anos na corte da Macedônia."],
    ["O Liceu", "Em 335 a.C. abriu a própria escola em Atenas, o Liceu, com interesses mais largos que os da Academia. Com a morte de Alexandre, a cidade voltou-se contra os macedônios. Aristóteles retirou-se para Cálcis, onde morreu no ano seguinte, aos 62 anos."]
  ],
  conceitos: [
    ["O silogismo", "Se todo A é B e todo B é C, então todo A é C. A conclusão vale pela forma, seja qual for o assunto. Ele foi o primeiro a usar letras no lugar dos termos. Veja nos conjuntos.", "silogismo"],
    ["De onde partir", "Nem tudo pode ser demonstrado: a cadeia não teria começo. Toda ciência precisa de princípios aceitos sem prova. É a estrutura que Euclides usaria com seus postulados."],
    ["Dois infinitos", "O infinito potencial é um processo que sempre pode continuar, como contar. O infinito atual seria algo infinito já pronto, e esse Aristóteles recusava. A recusa dominou por mais de dois mil anos, até Cantor."],
    ["O absurdo que prova", "Ele cita como exemplo a diagonal do quadrado: se ela fosse comensurável com o lado, um número ímpar seria igual a um par. É a prova por absurdo de que √2 é irracional, já conhecida no seu tempo."]
  ],
  fatos: [
    ["fato", "Estudou na Academia por vinte anos e fundou o Liceu em 335 a.C."],
    ["tradicao", "Ter sido professor de Alexandre, o Grande. O MacTutor considera uma invenção posterior; outros autores aceitam."],
    ["lenda", "Que o exemplo “Todo homem é mortal, Sócrates é homem” seja dele. É um exemplo posterior; ele trabalhava com letras e termos gerais."]
  ],
  filosofia: ["Onde mora o triângulo?", "Platão diria: num mundo de formas. Aristóteles responde: aqui mesmo, nas coisas. O matemático olha para o objeto e deixa de lado tudo o que não é forma e quantidade. Na Escola de Atenas, Rafael pintou essa conversa: Platão aponta para o alto, Aristóteles estende a mão sobre o chão."],
  galeria: ["aristoteles2"],
  videos: [["Fra-kwn1HKU", "Lógica aristotélica: conceito, princípios e silogismo", "Curso Enem Gratuito", "11 min"]],
  cartoes: [["O que é um silogismo?", "Um raciocínio em que a conclusão segue de duas premissas: todo A é B, todo B é C, logo todo A é C."], ["Qual a diferença entre infinito potencial e atual?", "Potencial: um processo que sempre pode continuar. Atual: uma totalidade infinita pronta."], ["Que escola Aristóteles fundou?", "O Liceu, em Atenas, em 335 a.C."]],
  quiz: [["Todo quadrado é losango. Todo losango é paralelogramo. Logo...", ["todo paralelogramo é quadrado", "todo quadrado é paralelogramo", "todo losango é quadrado", "nada se conclui"], 1, "Todo A é B, todo B é C, logo todo A é C."],
    ["Por que nem tudo pode ser demonstrado, segundo Aristóteles?", ["Porque a matemática é falsa", "Porque a cadeia de provas não teria começo", "Porque faltam símbolos", "Porque os sentidos enganam"], 1, "É preciso partir de princípios aceitos sem prova."],
    ["Que infinito Aristóteles aceitava?", ["O atual", "O potencial", "Os dois", "Nenhum"], 1, "O processo que sempre pode continuar."]],
  fontes: [MT("Aristotle"), SEP("aristotle", "Aristotle"), SEP("aristotle-mathematics", "Aristotle and Mathematics")]
},
{
  id: "euclides", nome: "Euclides de Alexandria", chamada: "O livro que ensinou o mundo a demonstrar", quem: "Matemático e professor", povo: "Egito grego",
  nasc: "c. 325 a.C.", morte: "c. 265 a.C.", local: "desconhecido", hoje: "viveu em Alexandria, Egito", mapa: [31.2001, 29.9187],
  datas: "Datas aproximadas do MacTutor. O que se sabe é que ensinou em Alexandria por volta de 300 a.C.",
  capa: "euclides2", retrato: "Detalhe da Escola de Atenas, de Rafael (1509 a 1511), em que o mestre com o compasso costuma ser identificado como Euclides. É imaginação do pintor.",
  resumo: "Quase nada se sabe do homem, e quase todos conhecem a obra. Os Elementos reuniram a geometria grega numa só construção, em que cada resultado se apoia nos anteriores. Foram livro de estudo por mais de dois mil anos.",
  historia: [
    ["O mestre de Alexandria", "Ensinou em Alexandria, a cidade fundada por Alexandre, no tempo do rei Ptolomeu I. Provavelmente estudou em Atenas, com discípulos de Platão. Alguns historiadores já sugeriram que “Euclides” seria uma equipe, mas a maioria aceita que ele existiu."],
    ["Treze livros", "Os Elementos tratam de geometria plana, proporções, números e sólidos. Poucos resultados são dele: vieram de Hipócrates, Eudoxo, Teeteto. Seu gênio foi a ordem. Escolheu de onde partir e encadeou tudo, até fechar com a prova de que os sólidos regulares são só cinco."],
    ["Um dos livros mais editados do mundo", "Copiado à mão por séculos em grego, árabe e latim, foi impresso pela primeira vez em 1482, em Veneza. Desde então teve mais de mil edições."]
  ],
  conceitos: [
    ["A primeira proposição", "Construir um triângulo equilátero sobre um segmento dado, só com régua e compasso. É assim que os Elementos começam. Siga os passos.", "equilatero"],
    ["Os cinco postulados", "1. Ligar dois pontos por uma reta. 2. Prolongar uma reta. 3. Traçar um círculo com qualquer centro e raio. 4. Todos os ângulos retos são iguais. 5. O das paralelas: em forma moderna, por um ponto fora da reta passa uma única paralela a ela."],
    ["O quinto postulado", "Parecia menos evidente que os outros, e muitos tentaram demonstrá-lo. No século XIX, Lobachevsky e Bolyai o trocaram e criaram uma geometria nova e coerente. Riemann foi além, e Einstein usou a geometria dele para descrever o universo."],
    ["Os primos não acabam", "Tome quaisquer primos, multiplique todos e some 1. O resultado não é divisível por nenhum deles; logo, existe outro primo. É uma das demonstrações mais belas da matemática, e cabe em três linhas."],
    ["O algoritmo de Euclides", "Para achar o MDC de 84 e 30, divida e siga com os restos: 84 = 2 × 30 + 24; 30 = 1 × 24 + 6; 24 = 4 × 6. O MDC é 6. Computadores usam essa ideia até hoje."]
  ],
  fatos: [
    ["fato", "Os Elementos têm 13 livros e foram impressos pela primeira vez em 1482."],
    ["tradicao", "Ao rei que pediu um atalho, teria respondido: “Não há estrada real para a geometria.” Quem conta é Proclo, mais de 700 anos depois."],
    ["tradicao", "Ao aluno que perguntou o que ganharia com aquilo, mandou dar uma moeda, “já que precisa lucrar com o que aprende”."],
    ["lenda", "Que tenha nascido em Mégara. É confusão com outro Euclides, um filósofo que viveu cerca de cem anos antes."]
  ],
  filosofia: ["O que aceitar sem prova?", "Toda a construção repousa em poucas frases aceitas no início. Mude uma delas e nasce outra geometria, igualmente coerente. Então a matemática diz a verdade sobre o mundo ou diz o que segue das escolhas que fazemos?"],
  galeria: ["euclides1", "euclides3"],
  videos: [["LPET_HhN0VM", "O intrigante postulado das paralelas de Euclides (inglês, com legendas)", "TED-Ed", "4 min"]],
  cartoes: [["Quantos livros têm os Elementos?", "Treze."], ["O que diz o postulado das paralelas (forma moderna)?", "Por um ponto fora de uma reta passa uma única paralela a ela."], ["Como Euclides prova que há infinitos primos?", "Multiplica os primos dados e soma 1: surge um primo que não estava na lista."]],
  quiz: [["Qual foi o grande mérito de Euclides?", ["Descobrir todos os teoremas sozinho", "Organizar a geometria numa cadeia de demonstrações", "Inventar o compasso", "Medir a Terra"], 1, "Quase tudo já era conhecido; a construção lógica é dele."],
    ["Qual é o MDC de 48 e 18 pelo algoritmo de Euclides?", ["3", "6", "9", "12"], 1, "48 = 2 × 18 + 12; 18 = 1 × 12 + 6; 12 = 2 × 6. O MDC é 6."],
    ["O que aconteceu quando trocaram o quinto postulado?", ["A geometria deixou de existir", "Surgiram as geometrias não euclidianas", "Provaram que ele era falso", "Nada mudou"], 1, "Lobachevsky e Bolyai, no século XIX."]],
  fontes: [MT("Euclid"), { t: "Clark University: os Elementos de Euclides, por David Joyce", u: "https://mathcs.clarku.edu/~djoyce/java/elements/elements.html" }]
},
{
  id: "arquimedes", nome: "Arquimedes de Siracusa", chamada: "O gênio que mediu o curvo", quem: "Matemático, físico e inventor", povo: "Sicília grega",
  nasc: "287 a.C.", morte: "212 a.C.", local: "Siracusa, na Sicília", hoje: "Siracusa, Itália", mapa: [37.0755, 15.2866],
  capa: "arquimedes1", retrato: "Pintura de Domenico Fetti (1620), hoje em Dresden. É um retrato imaginado, feito mais de 1.800 anos depois.",
  resumo: "Calculou a área do círculo, o volume da esfera e o peso das coisas na água. Defendeu sua cidade com máquinas que assustaram Roma. Mas o que mais o orgulhava era um teorema, e pediu que o desenhassem em seu túmulo.",
  frase: ["Certas coisas ficaram claras para mim primeiro por um método mecânico, embora depois precisassem ser demonstradas pela geometria.", "Arquimedes, O Método"],
  historia: [
    ["O filho do astrônomo", "Seu pai, Fídias, era astrônomo; sabemos disso porque o próprio Arquimedes o cita. Provavelmente estudou em Alexandria com os sucessores de Euclides. De volta a Siracusa, mandava seus resultados aos amigos de lá, sem as provas. Como alguns diziam já conhecê-los, certa vez incluiu dois teoremas falsos, para desmascarar quem “descobria” o impossível."],
    ["As máquinas contra Roma", "Quando os romanos cercaram Siracusa, suas catapultas e guindastes afundaram navios e espalharam o medo. Plutarco conta que ele via essas máquinas como simples diversões da geometria. A cidade caiu em 212 a.C., e um soldado o matou."],
    ["O livro que voltou", "No século XIII, um monge raspou um manuscrito com obras de Arquimedes para escrever orações por cima. Em 1906, o dinamarquês Heiberg percebeu o texto apagado. Ali estava O Método, em que Arquimedes explica como descobria seus teoremas."]
  ],
  conceitos: [
    ["Prender o π entre dois números", "Ele cercou o círculo com um polígono por dentro e outro por fora. Com 96 lados, mostrou que π fica entre 3 + {10/71} e 3 + {1/7}. Aumente os lados e veja o cerco se fechar.", "cerco"],
    ["A esfera e o cilindro", "A esfera ocupa {2/3} do cilindro que a envolve. Com um cone de mesma base e altura, os volumes ficam na proporção 1, 2 e 3. É daí que vem V = {4/3}πr³.", "esferacil"],
    ["O empuxo", "Um corpo mergulhado num líquido recebe para cima uma força igual ao peso do líquido que ele desloca. É por isso que um navio de aço flutua."],
    ["Contar os grãos de areia", "Em O Contador de Areia, criou um sistema para escrever números até 8 × 10⁶³ e mostrou que bastaria para contar os grãos que encheriam o universo. Muito grande não é o mesmo que infinito."]
  ],
  fatos: [
    ["fato", "Foi morto na tomada de Siracusa pelos romanos, em 212 a.C."],
    ["fato", "Em 75 a.C., Cícero procurou o túmulo e o achou coberto de mato, com a esfera e o cilindro."],
    ["tradicao", "Ter movido sozinho um navio carregado, usando polias. Quem conta é Plutarco."],
    ["tradicao", "A cena da banheira e do “Eureca!”. O relato é de Vitrúvio, cerca de dois séculos depois, e não aparece nas obras dele."],
    ["lenda", "Ter queimado navios romanos com espelhos. Os relatos mais antigos do cerco não falam disso."]
  ],
  filosofia: ["Descobrir é o mesmo que provar?", "Arquimedes pesava figuras em balanças imaginárias para adivinhar um resultado. Depois o demonstrava com rigor. A intuição abre o caminho, a prova garante a chegada. Qual das duas ensinamos mais na escola?"],
  galeria: ["arquimedes2", "arquimedes3"],
  videos: [["0v86Yk14rf8", "A verdadeira história do “Eureca!” de Arquimedes (inglês, com legendas)", "TED-Ed", "5 min"], ["NRjafzwzwlg", "Arquimedes", "Ilustrando História", "3 min"]],
  cartoes: [["Que fração do cilindro a esfera inscrita ocupa?", "Dois terços, em volume e também em área."], ["Entre que valores Arquimedes prendeu o π?", "Entre 3 + {10/71} e 3 + {1/7}, com polígonos de 96 lados."], ["O que diz o princípio de Arquimedes?", "O corpo mergulhado recebe para cima uma força igual ao peso do líquido deslocado."]],
  quiz: [["O que Arquimedes quis em seu túmulo?", ["Uma catapulta", "Uma esfera e um cilindro", "Uma coroa", "O número π"], 1, "Era o resultado de que mais se orgulhava."],
    ["Um cilindro tem volume 30. Qual é o volume da maior esfera que se encaixa exatamente nele, com mesma altura e diâmetro?", ["10", "15", "20", "25"], 2, "A esfera ocupa {2/3} do cilindro: {2/3} de 30 é 20."],
    ["Como O Método chegou até nós?", ["Numa inscrição em pedra", "Num manuscrito raspado e reaproveitado", "Pela tradição oral", "Numa carta a Roma"], 1, "O texto estava apagado sob um livro de orações."]],
  fontes: [MT("Archimedes"), { t: "MacTutor: uma história do π", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/" }]
},
{
  id: "eratostenes", nome: "Eratóstenes de Cirene", chamada: "Mediu a Terra com uma sombra", quem: "Matemático, geógrafo e bibliotecário", povo: "África grega",
  nasc: "276 a.C.", morte: "194 a.C.", local: "Cirene, no norte da África", hoje: "Shahhat, Líbia", mapa: [32.8253, 21.8581],
  capa: "eratostenes1", retrato: "Eratóstenes ensinando em Alexandria, pintura de Bernardo Strozzi (século XVII). É um retrato imaginado.",
  resumo: "Comandou a Biblioteca de Alexandria e escreveu sobre quase tudo: matemática, geografia, poesia, teatro, calendário. Com uma sombra ao meio-dia e uma regra de três, calculou o tamanho do planeta.",
  historia: [
    ["O bibliotecário", "Nasceu em Cirene, estudou em Atenas e foi chamado a Alexandria para educar o filho do rei. Por volta de 240 a.C., tornou-se o terceiro diretor da Biblioteca, que guardava, dizem, centenas de milhares de rolos."],
    ["O apelido injusto", "Chamavam-no de Beta, a segunda letra: bom em tudo, primeiro em nada. Outro apelido era Pentatlos, o atleta de muitas provas. Mais de dois mil anos depois, ainda usamos o que ele fez."],
    ["Um homem de muitos saberes", "Desenhou o curso do Nilo e explicou suas cheias pelas chuvas perto da nascente. Propôs um calendário com ano bissexto e tentou datar os acontecimentos desde a Guerra de Troia."]
  ],
  conceitos: [
    ["A medida da Terra", "Ao meio-dia do solstício de verão, o Sol ficava a pino em Siene, sem sombra. Em Alexandria, ao norte, os raios faziam um ângulo de 7,2°, que é {1/50} da volta completa. Logo, a Terra mede 50 vezes a distância entre as cidades: 50 × 5.000 = 250.000 estádios.", "terra"],
    ["O quanto ele acertou?", "Depende do valor do estádio, que ainda se discute. Com 157 metros, dá cerca de 39 mil km; com 167 metros, quase 42 mil. O valor atual, passando pelos polos, é de cerca de 40 mil km."],
    ["O crivo dos primos", "Escreva os números a partir do 2. Guarde o 2 e risque seus múltiplos. Passe ao próximo que sobrou e repita. O que atravessa a peneira é primo.", "crivo"]
  ],
  fatos: [
    ["fato", "Foi o terceiro diretor da Biblioteca de Alexandria."],
    ["fato", "Seu livro sobre a medida da Terra se perdeu. Conhecemos o cálculo por autores posteriores, como Cleomedes."],
    ["tradicao", "Ter ficado cego na velhice e deixado de comer até morrer."],
    ["lenda", "Que os gregos cultos achassem a Terra plana. Aristóteles já defendia que ela é redonda, um século antes."]
  ],
  filosofia: ["Dá para conhecer o que não se pode ver?", "Ninguém tinha dado a volta ao mundo. Mesmo assim, uma vareta, uma sombra e um raciocínio bastaram para medi-lo. Quanto do que sabemos vem dos olhos, e quanto vem de pensar bem sobre o pouco que os olhos mostram?"],
  galeria: ["eratostenes2"],
  videos: [["kdUJsobGB8k", "Eratóstenes e a circunferência da Terra", "Polimatizando", "8 min"]],
  cartoes: [["Que ângulo Eratóstenes usou, e que fração da volta ele é?", "7,2°, que é {1/50} de 360°."], ["Para que serve o crivo de Eratóstenes?", "Para achar os números primos, riscando os múltiplos."], ["Que cargo ele ocupou em Alexandria?", "Diretor da Biblioteca."]],
  quiz: [["Se o ângulo fosse 9° e a distância 1.000 km, quanto mediria a volta da Terra?", ["9.000 km", "36.000 km", "40.000 km", "90.000 km"], 2, "360 ÷ 9 = 40, e 40 × 1.000 = 40.000 km."],
    ["No crivo até 30, qual é o último primo cujos múltiplos é preciso riscar?", ["3", "5", "7", "29"], 1, "O próximo seria 7, mas 7 × 7 = 49 já passa de 30."],
    ["Que suposição ele fez sobre os raios do Sol?", ["Que são curvos", "Que chegam paralelos", "Que saem da Terra", "Que mudam de cor"], 1, "Por isso o ângulo da sombra é igual ao ângulo no centro da Terra."]],
  fontes: [MT("Eratosthenes"), { t: "MacTutor: os números primos na história", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Prime_numbers/" }]
},
{
  id: "apolonio", nome: "Apolônio de Perga", chamada: "O geômetra das curvas do cone", quem: "Geômetra", povo: "Ásia Menor grega",
  nasc: "c. 262 a.C.", morte: "c. 190 a.C.", local: "Perga, na Panfília", hoje: "perto de Antália, Turquia", mapa: [36.9614, 30.8539],
  capa: "apolonio1", retrato: "Não conhecemos retrato confiável de Apolônio. A foto mostra a obra dele, As Cônicas, numa cópia em árabe.",
  resumo: "Era chamado de O Grande Geômetra. Cortou um cone de todos os modos e estudou as curvas que apareciam. Foi com sua obra que os nomes elipse, parábola e hipérbole se firmaram.",
  frase: ["A maior parte desses teoremas, e os mais belos, são novos.", "Apolônio, prefácio das Cônicas, sobre o Livro III"],
  historia: [
    ["De Perga a Alexandria", "Ainda jovem foi para Alexandria, onde estudou com os seguidores de Euclides e depois ensinou. Quase tudo o que sabemos de sua vida está nos prefácios que escreveu: tinha um filho com seu nome, que levava os livros aos amigos."],
    ["O livro escrito às pressas", "Um geômetra chamado Naucrates pediu a obra. Como ele ia embarcar, Apolônio entregou os oito livros sem revisar. Mais tarde fez uma nova edição, corrigida, e se queixou de que o rascunho já circulava."],
    ["Salvo pelos árabes", "Dos oito livros das Cônicas, só quatro sobreviveram em grego. Três outros chegaram até nós em tradução árabe. O oitavo se perdeu."]
  ],
  conceitos: [
    ["Um cone, quatro curvas", "Corte reto: círculo. Incline um pouco: elipse. Incline até ficar paralelo à lateral do cone: parábola. Passe disso: hipérbole. Mova o corte.", "conicas"],
    ["Por que esses nomes?", "Vêm de palavras gregas sobre comparar áreas: elipse é “falta”, parábola é “aplicação exata” e hipérbole é “excesso”. São os mesmos nomes das figuras de linguagem: a elipse omite, a hipérbole exagera."],
    ["Do cone ao céu", "Cerca de 1.800 anos depois, Kepler descobriu que os planetas percorrem elipses. As antenas e os faróis usam o foco da parábola. A geometria pura ficou à espera de um uso."],
    ["O problema dos três círculos", "Dados três círculos, construir outro que toque os três. Apolônio resolveu isso, e também os casos com pontos e retas no lugar dos círculos."]
  ],
  fatos: [
    ["fato", "Quatro livros das Cônicas sobreviveram em grego e outros três só em árabe."],
    ["fato", "Boa parte do que está nos quatro primeiros livros já era conhecida, como ele mesmo reconhece."],
    ["tradicao", "O título de O Grande Geômetra, dado pelos antigos."],
    ["tradicao", "Ter criado os nomes parábola e hipérbole. É o que se costuma dizer, mas um texto árabe achado nos anos 1970 sugere que são mais antigos."],
    ["lenda", "Que tenha descoberto as cônicas. Menecmo já as estudava mais de cem anos antes."]
  ],
  filosofia: ["Para que serve o que não serve para nada?", "Durante séculos, as cônicas foram só beleza. Depois descreveram planetas, projéteis e antenas. O conhecimento precisa provar sua utilidade antes de nascer?"],
  galeria: ["apolonio2", "apolonio3"],
  videos: [["4nDNd_Jd_qk", "Introdução às seções cônicas", "gusalberto8", "8 min"], ["BYN3knGEXQY", "As definições de Apolônio em animação (inglês)", "The Second Number-Class", "10 min"]],
  cartoes: [["Quais curvas surgem ao cortar um cone?", "Círculo, elipse, parábola e hipérbole."], ["Quando o corte é uma parábola?", "Quando o plano fica paralelo à lateral (geratriz) do cone."], ["Que obra tornou Apolônio famoso?", "As Cônicas, em oito livros."]],
  quiz: [["O que significa “elipse” em grego?", ["Excesso", "Falta", "Círculo", "Igualdade"], 1, "Na gramática também: a elipse é a omissão de um termo."],
    ["Um plano corta as duas metades de um cone duplo sem passar pelo vértice. Que curva aparece?", ["Círculo", "Elipse", "Parábola", "Hipérbole"], 3, "Por isso a hipérbole tem dois ramos."],
    ["Graças a que língua temos os livros V a VII das Cônicas?", ["Latim", "Árabe", "Sânscrito", "Hebraico"], 1, "O original grego desses livros se perdeu."]],
  fontes: [MT("Apollonius"), { t: "MacTutor: a elipse", u: "https://mathshistory.st-andrews.ac.uk/Curves/Ellipse/" }]
},
{
  id: "hiparco", nome: "Hiparco de Niceia", chamada: "O começo da trigonometria", quem: "Astrônomo e matemático", povo: "Ásia Menor grega",
  nasc: "c. 190 a.C.", morte: "c. 120 a.C.", local: "Niceia, na Bitínia", hoje: "Iznik, Turquia", mapa: [40.4292, 29.7208],
  capa: "hiparco1", retrato: "Gravura do século XIX. É um retrato imaginado.",
  resumo: "Queria prever o céu, e para isso precisava transformar ângulos em comprimentos. Montou uma tabela de cordas, a avó da tabela de senos. Também percebeu que o eixo da Terra muda de direção, bem devagar.",
  historia: [
    ["O observador de Rodes", "Nasceu em Niceia e trabalhou sobretudo na ilha de Rodes, onde observou o céu até por volta de 126 a.C. Sua cidade teve tanto orgulho dele que o pôs em moedas, séculos depois."],
    ["Quase tudo se perdeu", "Só um livro seu sobreviveu, e é um comentário a um poema sobre as constelações. O resto conhecemos por Ptolomeu, que o admirava e usou seus dados quase três séculos depois."],
    ["Herdeiro da Babilônia", "Hiparco usou registros babilônicos de eclipses e trouxe para a Grécia a divisão do círculo em 360 graus. Com dados de séculos, calculou a duração do ano com erro de uns seis minutos."]
  ],
  conceitos: [
    ["A corda de um ângulo", "Num círculo, cada ângulo central abre uma corda. Hiparco fez uma tabela: para tal ângulo, tal comprimento. O seno de hoje é a metade da corda do ângulo dobrado.", "corda"],
    ["A precessão", "Comparando estrelas com registros antigos, notou que elas pareciam ter se deslocado todas juntas. É o eixo da Terra, que gira como um pião. A volta completa leva cerca de 26 mil anos."],
    ["A distância da Lua", "Usando um eclipse visto de lugares diferentes, calculou que a Lua está entre 59 e 67 raios da Terra. O valor real é cerca de 60."]
  ],
  fatos: [
    ["fato", "É a primeira pessoa de quem temos notícia documentada do uso sistemático da trigonometria."],
    ["fato", "Fez um catálogo com cerca de 850 estrelas, hoje perdido."],
    ["tradicao", "Ter escrito doze livros sobre cordas. O historiador Neugebauer acha o número absurdo."],
    ["lenda", "Que Ptolomeu tenha apenas copiado o catálogo dele. É uma discussão antiga, ainda aberta, e a história parece bem mais complicada."]
  ],
  filosofia: ["O que devemos a quem veio antes?", "Hiparco só percebeu a precessão porque alguém, muito antes, teve a paciência de anotar o céu. Há verdades que não cabem numa vida e só aparecem quando gerações somam o que viram. O que estamos anotando para os que virão?"],
  galeria: ["hiparco2"],
  videos: [["OseUWVUH6aA", "Qual é a distância entre a Terra e a Lua? (com a história de Hiparco)", "Universo da Física", "6 min"], ["dFkGCxUQ6_M", "Quem foi Hiparco?", "Mochileiro Galáctico", "3 min"]],
  cartoes: [["O que era a tabela de cordas?", "Uma tabela que dava o comprimento da corda para cada ângulo central: a origem da trigonometria."], ["O que é a precessão?", "A mudança lenta da direção do eixo da Terra, que gira como um pião."], ["De onde veio a ideia de dividir o círculo em 360 graus?", "Da Babilônia. Hiparco a levou à Grécia."]],
  quiz: [["Num círculo de raio 1, qual é a corda de 60°?", ["0,5", "1", "1,41", "2"], 1, "O triângulo formado com os dois raios é equilátero."],
    ["Como o seno se liga à corda, com raio 1?", ["É a corda dobrada", "É metade da corda do ângulo dobrado", "É a corda ao quadrado", "Não há ligação"], 1, "sen a = metade da corda de 2a."],
    ["Por meio de quem conhecemos quase toda a obra de Hiparco?", ["Euclides", "Ptolomeu", "Platão", "Arquimedes"], 1, "Ptolomeu usou e citou seus resultados no Almagesto."]],
  fontes: [MT("Hipparchus"), { t: "MacTutor: as funções trigonométricas", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Trigonometric_functions/" }]
},
{
  id: "ptolomeu", nome: "Cláudio Ptolomeu", chamada: "O céu em círculos sobre círculos", quem: "Astrônomo, matemático e geógrafo", povo: "Egito romano",
  nasc: "c. 85 d.C.", morte: "c. 165 d.C.", local: "Egito", hoje: "viveu em Alexandria, Egito", mapa: [31.2001, 29.9187],
  datas: "Datas aproximadas. É certo que observou o céu em Alexandria entre 127 e 141.",
  capa: "ptolomeu1", retrato: "Pintura do século XV, de Justus van Gent. É um retrato imaginado; a coroa vem de uma confusão com os reis Ptolomeus.",
  resumo: "Pôs a Terra no centro e errou. Ainda assim, seu modelo previa a posição dos planetas tão bem que foi usado por cerca de 1.400 anos. O Almagesto divide com os Elementos a glória de livro científico de vida mais longa.",
  frase: ["Sei que sou mortal, criatura de um só dia. Mas, quando minha mente segue os caminhos sinuosos das estrelas, meus pés já não tocam a terra.", "Epigrama que muitos estudiosos atribuem a Ptolomeu, no Almagesto"],
  historia: [
    ["Um nome de dois mundos", "Cláudio é nome romano, Ptolomeu é grego do Egito. O nome sugere que vinha de família grega e tinha cidadania romana. Da vida dele, sabemos pouco mais que isso."],
    ["O Maior", "Seu grande livro se chamava Composição Matemática. Os leitores passaram a chamá-lo de O Maior. Os árabes traduziram como al-majisti, e assim nasceu o nome Almagesto. São treze livros, como os Elementos."],
    ["O mapa do mundo", "Na Geografia, indicou lugares por latitude e longitude. Havia muitos erros, mas a ideia de localizar qualquer ponto com dois números é a mesma do GPS."]
  ],
  conceitos: [
    ["Epiciclos", "Vistos daqui, os planetas às vezes param e andam para trás. Ptolomeu explicou isso com um círculo pequeno que gira sobre um círculo grande. Avance o tempo e veja o laço surgir.", "epiciclo"],
    ["O teorema de Ptolomeu", "Num quadrilátero inscrito num círculo, o produto das diagonais é igual à soma dos produtos dos lados opostos. Com ele, Ptolomeu montou sua tabela de cordas de meio em meio grau.", "ptolomeu"],
    ["Um bom valor para π", "Usando um polígono de 360 lados, chegou a 3 + {17/120}, isto é, 3,1417."]
  ],
  fatos: [
    ["fato", "Seu catálogo tem mais de mil estrelas."],
    ["fato", "Seu modelo só foi superado depois de Copérnico, cujo livro é de 1543."],
    ["tradicao", "Ter nascido em Hermiou, no Alto Egito. A notícia só aparece mais de mil anos depois."],
    ["lenda", "Que fosse parente dos reis Ptolomeus do Egito. É só coincidência de nome."]
  ],
  filosofia: ["Um modelo errado pode ser bom?", "O modelo de Ptolomeu acertava as previsões e errava a explicação. Funcionar é o mesmo que ser verdade? E quantas das nossas certezas de hoje serão os epiciclos de amanhã?"],
  galeria: ["ptolomeu3", "ptolomeu2"],
  videos: [["eyoV09FnroA", "Os epiciclos e deferentes de Ptolomeu", "Sou Mais Enem", "2 min"]],
  cartoes: [["O que é um epiciclo?", "Um círculo pequeno cujo centro anda sobre um círculo maior."], ["O que diz o teorema de Ptolomeu?", "No quadrilátero inscrito, o produto das diagonais é a soma dos produtos dos lados opostos."], ["De onde vem o nome Almagesto?", "Da versão árabe de O Maior: al-majisti."]],
  quiz: [["Num retângulo de lados 3 e 4, o que o teorema de Ptolomeu mostra?", ["Que d² = 3² + 4²", "Que d = 3 + 4", "Que d = 3 × 4", "Nada"], 0, "As diagonais são iguais: d × d = 3 × 3 + 4 × 4. É o teorema de Pitágoras!"],
    ["O que os epiciclos explicavam?", ["As fases da Lua", "O movimento dos planetas para trás", "As marés", "Os terremotos"], 1, "É o chamado movimento retrógrado."],
    ["Que ideia da Geografia usamos até hoje?", ["A Terra no centro", "Latitude e longitude", "O mapa sem oceanos", "O norte embaixo"], 1, "Dois números localizam qualquer lugar."]],
  fontes: [MT("Ptolemy"), { t: "MacTutor: a astronomia grega", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Greek_astronomy/" }]
},
{
  id: "diofanto", nome: "Diofanto de Alexandria", chamada: "Uma letra para o desconhecido", quem: "Matemático", povo: "Egito romano",
  nasc: "c. 200 d.C.", morte: "c. 284 d.C.", local: "provavelmente Alexandria", hoje: "Alexandria, Egito", mapa: [31.2001, 29.9187],
  datas: "Datas muito incertas. Com segurança, só se sabe que viveu entre 150 a.C. e 350 d.C.",
  capa: "diofanto1", retrato: "Não existe retrato de Diofanto. A foto mostra a edição da Aritmética publicada por Bachet em 1621.",
  resumo: "Reuniu problemas sobre números e, para resolvê-los, criou abreviações para a incógnita e suas potências. Foi um passo das palavras para os símbolos. Mais de mil anos depois, a margem de um livro seu guardaria o enigma mais famoso da matemática.",
  historia: [
    ["Um homem quase sem data", "Não sabemos quando viveu com certeza de séculos. O mais pessoal que restou é uma charada em forma de epitáfio, publicada por volta do ano 500, e ela pode ser pura invenção."],
    ["A Aritmética", "A obra tinha treze livros. Seis sobreviveram em grego. Em 1968, foi encontrado no Irã um manuscrito árabe que parece trazer outros quatro, embora haja quem duvide."],
    ["A margem de Fermat", "No século XVII, Fermat lia a Aritmética e anotava nas margens. Ao lado do problema de dividir um quadrado em dois quadrados, escreveu que isso era impossível para cubos e potências maiores, e que a prova não cabia ali. Só em 1995 Andrew Wiles publicou uma demonstração."]
  ],
  conceitos: [
    ["O epitáfio", "Um sexto da vida foi infância. Mais um sétimo, e casou-se. Mais um doze avos, e veio a barba. Cinco anos depois nasceu o filho, que viveu metade do que viveu o pai. Diofanto morreu quatro anos depois dele. Com que idade?", "epitafio"],
    ["Um truque elegante", "Ache dois números de soma 20 e produto 96. Em vez de duas incógnitas, use uma: chame-os de 10 + x e 10 − x. O produto é 100 − x² = 96, logo x = 2. Os números são 12 e 8."],
    ["Equações diofantinas", "Hoje, o nome indica equações em que só interessam soluções inteiras. Diofanto aceitava também frações positivas. Exemplo: de quantos modos se pagam 13 reais só com notas de 2 e de 5?"],
    ["O “absurdo” dos negativos", "Diante de 4 = 4x + 20, ele chamou a equação de absurda, pois daria −4. Os negativos ainda teriam de esperar por outra terra: a Índia."]
  ],
  fatos: [
    ["fato", "Foi pioneiro em usar abreviações para a incógnita e suas potências."],
    ["fato", "Sua Aritmética inspirou Fermat e a teoria dos números."],
    ["tradicao", "Ter vivido 84 anos. A idade vem só da charada."],
    ["lenda", "Que seja o único “pai da álgebra”. Os babilônios já resolviam equações muito antes, e o título também é dado a Al-Khwarizmi."]
  ],
  filosofia: ["Dar nome ao que não se conhece", "Chamar o desconhecido de x e trabalhar com ele como se já o tivéssemos é uma das ideias mais ousadas da humanidade. Talvez todo aprendizado comece assim: dando um nome à própria ignorância."],
  galeria: ["diofanto2"],
  videos: [["RopVz64M-sM", "O Último Teorema de Fermat", "Principia Matemática", "14 min"]],
  cartoes: [["Que passo Diofanto deu rumo à álgebra de hoje?", "Usou abreviações para a incógnita e suas potências."], ["O que é uma equação diofantina?", "Uma equação em que se procuram soluções inteiras."], ["O que Fermat anotou na margem da Aritmética?", "Que não se pode dividir um cubo em dois cubos, nem potências maiores: o Último Teorema."]],
  quiz: [["Segundo a charada, quantos anos Diofanto viveu?", ["60", "72", "84", "96"], 2, "É a solução da equação do epitáfio, e 84 é divisível por 6, 7 e 12."],
    ["Dois números têm soma 10 e produto 21. Pelo truque de Diofanto, quanto vale x em 5 + x e 5 − x?", ["1", "2", "3", "4"], 1, "25 − x² = 21, então x = 2. Os números são 7 e 3."],
    ["Quem publicou a demonstração do Último Teorema de Fermat, em 1995?", ["Gauss", "Euler", "Andrew Wiles", "Hilbert"], 2, "Mais de 350 anos depois da anotação."]],
  fontes: [MT("Diophantus"), { t: "MacTutor: o Último Teorema de Fermat", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Fermat's_last_theorem/" }]
},
{
  id: "hipatia", nome: "Hipátia de Alexandria", chamada: "A mestra que Alexandria perdeu", quem: "Filósofa, matemática e astrônoma", povo: "Egito romano",
  nasc: "c. 370 d.C.", morte: "415 d.C.", local: "Alexandria", hoje: "Alexandria, Egito", mapa: [31.2001, 29.9187],
  datas: "O MacTutor propõe 370. Outros historiadores preferem uma data próxima de 350.",
  capa: "hipatia1", retrato: "Fotografia de Julia Margaret Cameron, do século XIX, com uma modelo no papel de Hipátia. Não existe retrato dela feito em vida.",
  resumo: "É a primeira matemática cuja vida conhecemos razoavelmente bem. Ensinou filosofia, geometria e astronomia numa cidade em conflito. Foi assassinada por uma multidão, e virou símbolo.",
  historia: [
    ["A filha de Téon", "Aprendeu com o pai, o matemático Téon de Alexandria, e trabalhou com ele em edições e comentários dos grandes livros. Por volta do ano 400, liderava a escola platônica da cidade."],
    ["A professora", "Vinha gente de longe para ouvi-la, pagãos e cristãos. Um de seus alunos, Sinésio, tornou-se bispo. As cartas dele sobreviveram e a tratam com enorme admiração. Numa delas, pede conselho para construir instrumentos."],
    ["A morte", "Alexandria vivia uma disputa de poder entre o bispo Cirilo e o governador Orestes, amigo de Hipátia. Em março de 415, uma multidão de cristãos a atacou e a matou. A política pesou tanto quanto a religião."]
  ],
  conceitos: [
    ["Comentar é preservar", "Segundo fontes antigas, comentou a Aritmética de Diofanto e as Cônicas de Apolônio, e ajudou o pai com o Almagesto. Comentar era explicar, corrigir e tornar o texto ensinável. Muitos clássicos só chegaram a nós por esse trabalho."],
    ["O astrolábio", "Sinésio lhe pediu ajuda com um astrolábio, instrumento que põe o céu num disco. O segredo é projetar a esfera num plano a partir do polo sul. Mova a estrela e veja onde ela cai.", "projecao"],
    ["O neoplatonismo", "Ela ensinava a filosofia de Plotino: a realidade última está além das palavras, e a razão é o caminho para se aproximar dela. A matemática era um treino para a alma, como já dizia Platão."]
  ],
  fatos: [
    ["fato", "Foi assassinada em Alexandria, em março de 415."],
    ["fato", "Não foi a primeira de Alexandria. Antes dela houve Pandrosion, que ensinava matemática e foi criticada por Papo num de seus livros."],
    ["fato", "Nenhuma obra dela sobreviveu com seu nome, e não há prova de descobertas originais."],
    ["tradicao", "Sua beleza, eloquência e modéstia. Os relatos antigos e os romances a transformaram em personagem."],
    ["lenda", "As frases inspiradoras que circulam com seu nome. Nenhum texto dela chegou até nós."],
    ["lenda", "Que tenha morrido com a destruição da grande Biblioteca. Os relatos antigos de sua morte não dizem isso."]
  ],
  filosofia: ["Quem guarda também cria?", "Lembramos de quem descobre e esquecemos quem ensina, copia, explica e conserva. Sem essas pessoas, Euclides e Apolônio talvez fossem só nomes. O que seria da matemática sem seus professores?"],
  galeria: ["hipatia2"],
  videos: [["Xkz7v2UcfvM", "Biografia: Hipátia de Alexandria", "O Mundo Da Ciência", "8 min"], ["neHunrw-p1o", "O assassinato de Hipátia de Alexandria", "Clepsidra: História e Teoria", "15 min"]],
  cartoes: [["Quem era o pai de Hipátia?", "Téon de Alexandria, matemático."], ["O que Hipátia ensinava?", "Filosofia neoplatônica, matemática e astronomia."], ["Quem foi Sinésio?", "Aluno dela, depois bispo. Suas cartas são uma das principais fontes sobre Hipátia."]],
  quiz: [["Que trabalho Hipátia fez com os clássicos?", ["Queimou-os", "Comentou-os e ajudou a preservá-los", "Traduziu-os para o latim", "Proibiu sua leitura"], 1, "Entre eles, obras de Diofanto e Apolônio."],
    ["Entre quem era a disputa de poder em Alexandria?", ["Cirilo e Orestes", "César e Pompeu", "Platão e Aristóteles", "Téon e Sinésio"], 0, "O bispo e o governador romano."],
    ["O que o astrolábio faz com o céu?", ["Aumenta as estrelas", "Projeta a esfera num disco", "Mede o vento", "Mostra o fundo do mar"], 1, "É uma projeção da esfera num plano."]],
  fontes: [MT("Hypatia"), { t: "Smithsonian Magazine: Hypatia (em inglês)", u: "https://www.smithsonianmag.com/history/hypatia-ancient-alexandrias-great-female-scholar-10942888/" }, { t: "MacTutor: Pandrosion (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/Biographies/Pandrosion/" }]
},
{
  id: "aryabhata", nome: "Aryabhata", chamada: "Uma obra-prima aos 23 anos", quem: "Matemático e astrônomo", povo: "Índia",
  nasc: "476 d.C.", morte: "550 d.C.", local: "talvez Kusumapura", hoje: "perto de Patna, Índia", mapa: [25.6093, 85.1376],
  datas: "O ano de nascimento é seguro, porque ele mesmo informa a idade. O lugar é discutido.",
  capa: "aryabhata1", retrato: "Estátua moderna no IUCAA, centro de astronomia de Pune, na Índia. É um retrato imaginado.",
  resumo: "Aos 23 anos, resumiu em 118 versos a matemática e a astronomia de seu tempo. Deu um valor excelente para π, fez uma tabela de senos e disse que é a Terra que gira, não o céu.",
  historia: [
    ["Matemática em versos", "O Aryabhatiya, de 499, foi feito para ser decorado. Só 33 versos tratam de matemática, e neles cabem 66 regras, sem demonstração. O professor explicava o resto em voz alta."],
    ["Uma capital do saber", "Escreveu em Kusumapura, que se acredita ser perto da atual Patna, na época do Império Gupta. Dali, as ideias viajaram pela Índia e chegaram ao mundo islâmico."],
    ["A Terra que gira", "Para ele, o céu parece girar porque a Terra gira. A ideia era tão estranha que comentadores posteriores mudaram o texto, para “salvar” o mestre do que julgavam ser um erro."]
  ],
  conceitos: [
    ["O valor de π", "“Some 4 a 100, multiplique por 8 e some 62.000.” Dá 62.832, a circunferência aproximada de um círculo de diâmetro 20.000. Dividindo: 3,1416. Repare no cuidado: ele escreveu “aproximadamente”."],
    ["Somar sem somar", "O Aryabhatiya traz regras para somar 1 + 2 + 3 + … + n, e também quadrados e cubos. Para a primeira, junte duas escadas iguais e forme um retângulo.", "escada"],
    ["De onde vem a palavra seno", "Os indianos usavam meia corda, chamada jya. Os árabes escreveram jiba, que foi lido como jaib, “dobra” ou “seio”. Em latim virou sinus. Nosso “seno” nasceu de um engano de leitura."],
    ["O pulverizador", "O método kuttaka, “pulverizar”, resolve equações como 7x + 3 = 5y em números inteiros, trocando o problema por outros cada vez menores. É parente do algoritmo de Euclides."]
  ],
  fatos: [
    ["fato", "Terminou o Aryabhatiya em 499, aos 23 anos."],
    ["fato", "Explicou os eclipses pelas sombras da Terra e da Lua, e não por um demônio que engolia os astros."],
    ["fato", "O primeiro satélite da Índia, lançado em 1975, tem o nome dele."],
    ["tradicao", "Ter nascido no sul, em Asmaka. Vários historiadores acham que é confusão com outro autor."],
    ["lenda", "Que tenha inventado o zero sozinho. Ele escrevia números com letras; o zero nasceu aos poucos, por muitas mãos."]
  ],
  filosofia: ["Como pensar contra o que se vê?", "Todos viam o céu girar. Aryabhata imaginou-se num barco: quem desce o rio vê as margens andarem para trás. Quantas coisas que parecem se mover, na verdade, somos nós?"],
  galeria: ["aryabhata3", "aryabhata2"],
  videos: [["95lBgXFEetA", "Aryabhata, grande matemático indiano (inglês)", "discovermaths", "6 min"]],
  cartoes: [["Que valor Aryabhata deu para π?", "3,1416, dito como aproximado."], ["Como somar de 1 até n?", "n vezes (n + 1), dividido por 2."], ["Como Aryabhata explicava o giro do céu?", "É a Terra que gira em torno de si mesma."]],
  quiz: [["Quanto é 1 + 2 + 3 + … + 20?", ["190", "200", "210", "420"], 2, "20 × 21 ÷ 2 = 210."],
    ["Por que o Aryabhatiya é em versos?", ["Era um poema de amor", "Para ser decorado com facilidade", "Por ordem do rei", "Por falta de números"], 1, "Era o costume dos textos científicos da Índia."],
    ["A palavra “seno” vem de…", ["um rio da França", "uma leitura trocada de um termo indiano", "um rei persa", "um tipo de ângulo"], 1, "jya, jiba, jaib, sinus."]],
  fontes: [MT("Aryabhata_I"), { t: "MacTutor: uma visão da matemática indiana", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_mathematics/" }]
},
{
  id: "brahmagupta", nome: "Brahmagupta", chamada: "Fez do nada um número", quem: "Matemático e astrônomo", povo: "Índia",
  nasc: "598 d.C.", morte: "670 d.C.", local: "talvez Ujjain", hoje: "Ujjain, Índia", mapa: [23.1765, 75.7885],
  capa: "brahmagupta1", retrato: "Não existe retrato de Brahmagupta feito em vida. A foto mostra um comentário à sua grande obra, escrito no século X.",
  resumo: "Tratou o zero como um número, com regras para somar, subtrair e multiplicar. Fez o mesmo com os negativos, que chamou de dívidas. É a regra de sinais que ensinamos no 7º ano, escrita em 628.",
  frase: ["Uma dívida subtraída de zero é uma fortuna.", "Brahmagupta, Brahmasphutasiddhanta (628)"],
  historia: [
    ["O livro dos 30 anos", "Aos 30 anos escreveu o Brahmasphutasiddhanta, em 25 capítulos, na cidade que hoje é Bhinmal. Mais tarde dirigiu o observatório de Ujjain, o maior centro matemático da Índia na época."],
    ["Um segundo livro", "Aos 67 anos publicou outro tratado, o Khandakhadyaka, cujo nome significa algo como “bocado de comida”. Nele há um método engenhoso para calcular senos entre os valores da tabela."],
    ["O caminho até nós", "A astronomia indiana chegou à corte de Bagdá por volta de 770. Lá, Al-Khwarizmi trabalhou com ela, e os algarismos da Índia seguiram para o mundo."]
  ],
  conceitos: [
    ["Fortunas e dívidas", "Positivo é fortuna, negativo é dívida. O produto de duas dívidas é uma fortuna; o de uma dívida por uma fortuna é uma dívida. Experimente.", "dividas"],
    ["O zero", "Ele o definiu como o resultado de subtrair um número dele mesmo. Somar zero não muda nada, e multiplicar por zero dá zero."],
    ["Onde ele tropeçou", "Disse que zero dividido por zero é zero. Hoje sabemos que essa divisão não tem sentido. Mas foi a primeira tentativa que conhecemos de enfrentar a pergunta, e ela confunde gente até hoje."],
    ["A área do quadrilátero", "Para um quadrilátero inscrito num círculo, de lados a, b, c, d e metade do perímetro s, a área é a raiz quadrada de (s − a)(s − b)(s − c)(s − d). Teste no retângulo 3 por 4: s = 7, e a raiz de 4 × 3 × 4 × 3 é 12."]
  ],
  fatos: [
    ["fato", "O Brahmasphutasiddhanta, de 628, traz regras para o zero e para os negativos."],
    ["fato", "Achou soluções inteiras de equações como 8x² + 1 = y². Uma delas é x = 6 e y = 17."],
    ["fato", "Ao contrário de Aryabhata, acreditava que a Terra fica parada."],
    ["lenda", "Que o zero tenha um único inventor. Os babilônios já usavam um sinal para o lugar vazio; Brahmagupta deu regras a ele como número."]
  ],
  filosofia: ["O nada existe?", "Para contar ovelhas, ninguém precisa do zero. Dar um sinal ao vazio e fazer contas com ele exigiu outra maneira de pensar. Curiosamente, a tradição indiana já meditava sobre o vazio, shunya, a mesma palavra que nomeou o zero."],
  galeria: ["brahmagupta2"],
  videos: [["cZH0YnFpjwU", "Uma breve história dos sistemas numéricos (inglês, com legendas)", "TED-Ed", "5 min"]],
  cartoes: [["Como Brahmagupta chamava positivos e negativos?", "Fortunas e dívidas."], ["Como ele definiu o zero?", "O resultado de subtrair um número dele mesmo."], ["Dívida vezes dívida dá…", "Fortuna: negativo vezes negativo é positivo."]],
  quiz: [["Em linguagem de hoje, “dívida subtraída de zero é fortuna” quer dizer…", ["0 − (−5) = 5", "0 + (−5) = −5", "0 × (−5) = 0", "−5 − 0 = −5"], 0, "Tirar uma dívida é ficar mais rico."],
    ["Em que ponto Brahmagupta errou?", ["0 + 0 = 0", "0 × 5 = 0", "0 ÷ 0 = 0", "5 − 5 = 0"], 2, "A divisão por zero não é definida."],
    ["Qual par é solução de 8x² + 1 = y²?", ["x = 1 e y = 3", "x = 2 e y = 5", "x = 3 e y = 8", "x = 4 e y = 11"], 0, "8 × 1 + 1 = 9, que é 3²."]],
  fontes: [MT("Brahmagupta"), { t: "MacTutor: uma história do zero", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/" }]
},
{
  id: "alkhwarizmi", nome: "Al-Khwarizmi", chamada: "O nome por trás de álgebra e algoritmo", quem: "Matemático, astrônomo e geógrafo", povo: "Mundo islâmico",
  nasc: "c. 780 d.C.", morte: "c. 850 d.C.", local: "talvez Bagdá", hoje: "viveu em Bagdá, Iraque", mapa: [33.3152, 44.3661],
  datas: "O nome sugere que ele, ou sua família, vinha de Khwarizm, ao sul do Mar de Aral, no atual Uzbequistão.",
  capa: "alkhwarizmi1", retrato: "Monumento na Cidade Universitária de Madri. É um retrato imaginado.",
  resumo: "Na Casa da Sabedoria, em Bagdá, escreveu um livro para ajudar as pessoas em heranças, comércio e medição de terras. Do título desse livro veio a palavra álgebra. Do nome do autor vieram algoritmo e algarismo.",
  frase: ["O que é mais fácil e mais útil na aritmética.", "Al-Khwarizmi, sobre o que queria ensinar em sua Álgebra"],
  historia: [
    ["A Casa da Sabedoria", "O califa al-Mamun reuniu em Bagdá sábios, tradutores e uma grande biblioteca. Ali se encontraram a geometria grega e os números da Índia. Al-Khwarizmi trabalhou nesse encontro e dedicou ao califa sua Álgebra."],
    ["Um livro para a vida", "A Álgebra foi escrita para resolver problemas de herança, partilhas, processos, comércio e canais. Tudo em palavras, sem um único símbolo: a incógnita era “a raiz” ou “a coisa”."],
    ["Os números que usamos", "Outro livro seu explicava os algarismos indianos. O original árabe se perdeu, mas a versão latina ajudou a levar à Europa o sistema de dez sinais. Os que calculavam assim foram chamados de algoristas."]
  ],
  conceitos: [
    ["Al-jabr e al-muqabala", "Al-jabr é “completar”: passar o que está subtraindo para o outro lado, somando. Al-muqabala é “equilibrar”: cancelar o que há de igual nos dois lados. Assim, x² = 40x − 4x² vira 5x² = 40x. É o que fazemos até hoje."],
    ["Completar o quadrado", "Um quadrado e dez raízes valem 39: x² + 10x = 39. Ele resolve com um desenho. Siga os passos.", "completar"],
    ["Seis tipos de equação", "Como não usava negativos, separou as equações em seis casos, como “quadrados iguais a raízes” ou “quadrados e raízes iguais a números”. Hoje, uma só fórmula resolve todos."],
    ["Algoritmo", "Uma receita de passos claros que sempre leva à resposta. A palavra vem de Algoritmi, seu nome em latim. Hoje ela move os computadores e os celulares, inclusive este aplicativo."]
  ],
  fatos: [
    ["fato", "As palavras álgebra, algoritmo e algarismo vêm de seu livro e de seu nome."],
    ["fato", "Escreveu uma geografia com as coordenadas de mais de 2.400 lugares."],
    ["tradicao", "Ter nascido em Khwarizm. Os historiadores discutem se foi ele ou seus antepassados."],
    ["lenda", "Que tenha inventado os algarismos. Eles vieram da Índia, e ele mesmo os apresentava como indianos."]
  ],
  filosofia: ["Pensar ou seguir a receita?", "Um algoritmo dispensa o gênio: qualquer pessoa que siga os passos chega ao fim. Isso democratiza o saber. Mas, se a máquina segue a receita por nós, o que continua sendo tarefa nossa?"],
  galeria: ["alkhwarizmi3", "alkhwarizmi2"],
  videos: [["oRkNaF0QvnI", "Por que os algoritmos se chamam algoritmos (inglês)", "BBC Ideas", "3 min"]],
  cartoes: [["De onde vem a palavra álgebra?", "De al-jabr, “completar”, no título do livro de Al-Khwarizmi."], ["De onde vem a palavra algoritmo?", "Do nome dele em latim, Algoritmi."], ["Como resolver x² + 10x = 39 com um desenho?", "Completando o quadrado: (x + 5)² = 39 + 25 = 64, então x = 3."]],
  quiz: [["Pelo método dele, qual é a solução positiva de x² + 6x = 16?", ["1", "2", "4", "8"], 1, "(x + 3)² = 16 + 9 = 25, então x + 3 = 5 e x = 2."],
    ["Como Al-Khwarizmi escrevia as equações?", ["Com x e y", "Só com palavras", "Com desenhos de animais", "Em notação moderna"], 1, "Os símbolos da álgebra vieram séculos depois."],
    ["Para que ele escreveu a Álgebra?", ["Para prever o futuro", "Para problemas práticos, como heranças e comércio", "Para construir navios", "Para ensinar grego"], 1, "Ele queria ensinar o mais fácil e mais útil."]],
  fontes: [MT("Al-Khwarizmi"), { t: "MacTutor: a matemática árabe, um brilho esquecido?", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Arabic_mathematics/" }]
},
{
  id: "liuhui", nome: "Liu Hui", chamada: "Quem explicou o porquê na China", quem: "Matemático", povo: "China, reino de Wei",
  nasc: "c. 220 d.C.", morte: "c. 280 d.C.", local: "Reino de Wei", hoje: "norte da China", mapa: [37.87, 112.55],
  datas: "Só uma data é segura: 263, o ano em que escreveu seu comentário.",
  capa: "liuhui1", retrato: "Desenho moderno. Não existe retrato de Liu Hui feito em vida.",
  resumo: "A China tinha um grande livro de matemática, Os Nove Capítulos, com 246 problemas e as receitas para resolvê-los. Liu Hui fez o que faltava: explicou por que as receitas funcionam.",
  frase: ["Deixemos o problema para quem souber dizer a verdade.", "Liu Hui, sobre o volume da esfera, que não conseguiu resolver"],
  historia: [
    ["O menino e o livro", "Quase nada se sabe de sua vida. Ele mesmo conta que leu Os Nove Capítulos quando menino e voltou a estudá-los a fundo já adulto. Vivia num país recém-dividido, logo depois da queda da dinastia Han."],
    ["O comentário de 263", "Os Nove Capítulos ensinavam a medir campos, repartir grãos e cobrar impostos, sem justificar nada. Liu Hui acrescentou explicações, desenhos e provas. Boa parte da matemática chinesa posterior aprendeu com ele a perguntar por quê."],
    ["O manual da ilha", "Escreveu também um pequeno manual com nove problemas de medir o que não se alcança: a altura de uma ilha, a profundidade de um vale, a largura de um rio. O primeiro problema deu nome ao livro."]
  ],
  conceitos: [
    ["Medir uma ilha sem sair da praia", "Duas estacas iguais, alinhadas com a ilha. De cada uma, recue até ver o topo da ilha na ponta da estaca. A diferença entre os dois recuos revela a altura. Mova a distância entre as estacas.", "ilha"],
    ["Cortar o círculo", "Partiu do hexágono e foi dobrando os lados: 12, 24, 48, 96. Quanto mais fino o corte, menor a sobra. Com 96 lados, chegou a 3,14 para o π, o mesmo valor que usamos na escola."],
    ["Varetas vermelhas e pretas", "Os chineses calculavam com varetas sobre uma mesa. Liu Hui explica que as vermelhas representam os números positivos e as pretas, os negativos. É o contrário das cores do banco de hoje."]
  ],
  fatos: [
    ["fato", "Usou 3,14 para o π, obtido com um polígono de 96 lados."],
    ["fato", "O sistema de equações do capítulo 8 é resolvido por eliminação, o método que hoje leva o nome de Gauss."],
    ["fato", "Reconheceu por escrito o que não sabia resolver: o volume da esfera."],
    ["tradicao", "Que Os Nove Capítulos viessem do ano 1000 a.C., como ele acreditava. Os historiadores hoje pensam em algo próximo de 200 a.C."]
  ],
  filosofia: ["Saber fazer é saber?", "Os Nove Capítulos já davam a resposta certa. Liu Hui achou pouco. Quando um aluno acerta a conta sem entender o motivo, ele sabe ou apenas repete?"],
  galeria: ["liuhui2"],
  videos: [["FRVPG2y_5aw", "Como Liu Hui calculou o π (inglês)", "Eclectic Works", "6 min"]],
  cartoes: [["Que livro Liu Hui comentou?", "Os Nove Capítulos da Arte Matemática, em 263."], ["Que valor ele usou para o π, e com que polígono?", "3,14, com um polígono de 96 lados."], ["Que cores indicavam positivo e negativo nas varetas chinesas?", "Vermelho para positivo, preto para negativo."]],
  quiz: [["O que Liu Hui acrescentou aos Nove Capítulos?", ["Mais impostos", "As explicações e provas", "Os algarismos indianos", "Um mapa da China"], 1, "O livro trazia receitas; ele mostrou por que funcionam."],
    ["Começando do hexágono e dobrando os lados, qual destes polígonos aparece?", ["50 lados", "64 lados", "96 lados", "100 lados"], 2, "6, 12, 24, 48, 96."],
    ["O que o primeiro problema de seu manual mede?", ["A altura de uma ilha", "O peso de um elefante", "A idade do rei", "A distância da Lua"], 0, "Por isso o livro se chama Manual da Ilha do Mar."]],
  fontes: [MT("Liu_Hui"), { t: "MacTutor: Os Nove Capítulos", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Nine_chapters/" }]
},
{
  id: "alhazen", nome: "Ibn al-Haytham", chamada: "Alhazen, o homem que explicou a visão", quem: "Matemático e físico", povo: "Mundo islâmico",
  nasc: "c. 965", morte: "c. 1040", local: "Baçorá", hoje: "Basra, Iraque", mapa: [30.5085, 47.7804],
  capa: "alhazen1", retrato: "Detalhe de uma gravura de 1647, na abertura de um livro sobre a Lua. É um retrato imaginado.",
  resumo: "Conhecido na Europa como Alhazen. Mostrou que vemos porque a luz sai dos objetos e entra nos olhos, e não o contrário. Uniu geometria e experiência como poucos antes dele.",
  frase: ["Quem busca a verdade deve fazer-se inimigo de tudo o que lê.", "Ibn al-Haytham, Dúvidas sobre Ptolomeu (em resumo)"],
  historia: [
    ["O plano do rio Nilo", "Contou-se ao califa do Egito, al-Hakim, que Ibn al-Haytham sabia controlar as águas do Nilo. O califa o chamou e lhe deu uma equipe. Rio acima, ele percebeu que as obras não funcionariam."],
    ["A loucura fingida", "Al-Hakim era imprevisível e perigoso. Diz um biógrafo antigo que Ibn al-Haytham se fingiu de louco para escapar do castigo e ficou confinado em casa até a morte do califa, em 1021. Usou o tempo para estudar."],
    ["O Livro de Óptica", "Sua grande obra tem sete livros. Traduzida para o latim, foi lida na Europa durante séculos, por gente como Roger Bacon e Kepler."]
  ],
  conceitos: [
    ["A câmara escura", "A luz anda em linha reta. Por um furo pequeno, o que vem de cima vai para baixo, e a imagem aparece de cabeça para baixo. É o princípio da câmera fotográfica. Mova a parede do fundo.", "camara"],
    ["O problema de Alhazen", "Num espelho redondo, em que ponto a luz de uma vela deve bater para chegar ao seu olho? Ele resolveu com cônicas, cruzando um círculo e uma hipérbole. Em equação, dá um problema de grau 4."],
    ["Números perfeitos", "Um número é perfeito quando é igual à soma de seus divisores menores: 6 = 1 + 2 + 3. Euclides achou uma forma de fabricar perfeitos pares. Ibn al-Haytham tentou mostrar que não há outros pares. Euler provou isso mais de 700 anos depois."]
  ],
  fatos: [
    ["fato", "Deu a primeira explicação correta de como enxergamos."],
    ["fato", "Deixou uma autobiografia intelectual, de 1027, que fala das ideias, mas não dos acontecimentos de sua vida."],
    ["tradicao", "Ter fingido loucura para escapar do califa. A história vem de um biógrafo que viveu bem depois."],
    ["lenda", "Que tenha inventado o método científico sozinho. Foi um passo muito importante de uma construção de muitos."]
  ],
  filosofia: ["Devemos confiar nos mestres?", "Ele admirava Ptolomeu e escreveu um livro só com dúvidas sobre ele. Duvidar de quem admiramos é falta de respeito ou é a forma mais séria de respeito?"],
  galeria: ["alhazen2", "alhazen3"],
  videos: [["4Dk2CfO5PAY", "O experimento que mudou como vemos a luz (em inglês)", "Smithsonian Channel", "4 min"]],
  cartoes: [["Como enxergamos, segundo Ibn al-Haytham?", "A luz sai dos objetos e entra nos olhos."], ["Por que a imagem na câmara escura é invertida?", "Porque a luz anda em linha reta e os raios se cruzam no furo."], ["O que é um número perfeito?", "O que é igual à soma de seus divisores menores, como 6 = 1 + 2 + 3."]],
  quiz: [["Qual destes números é perfeito?", ["12", "28", "10", "36"], 1, "1 + 2 + 4 + 7 + 14 = 28."],
    ["Que rio ele foi chamado a controlar?", ["Tigre", "Eufrates", "Nilo", "Jordão"], 2, "Ao ver o rio de perto, percebeu que o plano não daria certo."],
    ["Na câmara escura, a imagem aparece…", ["maior e colorida", "de cabeça para baixo", "em dobro", "sem forma"], 1, "Os raios se cruzam no furo."]],
  fontes: [MT("Al-Haytham"), SEP("arabic-islamic-natural", "filosofia natural árabe e islâmica")]
},
{
  id: "khayyam", nome: "Omar Khayyam", chamada: "O poeta das equações cúbicas", quem: "Matemático, astrônomo e poeta", povo: "Pérsia",
  nasc: "1048", morte: "1131", local: "Nishapur, na Pérsia", hoje: "Nishapur, Irã", mapa: [36.2133, 58.7958],
  capa: "khayyam1", retrato: "Estátua moderna. É um retrato imaginado.",
  resumo: "O mundo o conhece pelos versos sobre o vinho e o tempo que passa. Mas foi também o primeiro a organizar uma teoria geral das equações do terceiro grau.",
  frase: ["Khayyam, que costurou as tendas da ciência, caiu na fornalha da dor.", "Verso atribuído a ele, brincando com o próprio nome: Khayyam quer dizer “fabricante de tendas”"],
  historia: [
    ["Samarcanda", "Estudou em Nishapur e, por volta de 1070, foi para Samarcanda, onde um jurista importante o apoiou. Ali escreveu seu grande tratado de álgebra."],
    ["O observatório de Isfahan", "O sultão Malik-Shah o chamou para dirigir um observatório. Khayyam preparou tabelas astronômicas e participou da reforma do calendário, em 1079. Foram cerca de 18 anos de paz."],
    ["Tempos difíceis", "Em 1092, o sultão morreu e seu ministro foi assassinado. O observatório perdeu o apoio, e religiosos acusaram Khayyam de duvidar demais. Ele seguiu escrevendo e ensinando."]
  ],
  conceitos: [
    ["Resolver com curvas", "Para achar x em x³ + 4x = 4c, Khayyam cruzava uma parábola e um círculo. O ponto de encontro dá a resposta. Mova o tamanho do círculo.", "cubica"],
    ["O ano mais exato", "Calculou a duração do ano em 365,2422 dias. É praticamente o valor de hoje. O calendário que ajudou a criar inspirou o que o Irã usa até agora, em que o ano começa no primeiro dia da primavera."],
    ["As paralelas outra vez", "Tentou provar o quinto postulado de Euclides usando um quadrilátero com dois ângulos retos e dois lados iguais. Sem querer, demonstrou propriedades de geometrias que só seriam aceitas no século XIX."]
  ],
  fatos: [
    ["fato", "Afirmou que a cúbica geral não se resolve só com régua e compasso. A prova disso levou mais de 700 anos."],
    ["fato", "Estudou o triângulo numérico que hoje leva o nome de Pascal. Al-Karaji o conhecia antes dele."],
    ["fato", "Ficou famoso no Ocidente como poeta pela tradução de Edward FitzGerald, em 1859."],
    ["tradicao", "Ser o autor de centenas de quartetos do Rubaiyat. Ninguém sabe ao certo quantos são mesmo dele."]
  ],
  filosofia: ["A certeza e o vinho", "Nos versos, ele duvida de quase tudo. Nas equações, busca a prova completa. Pode a mesma pessoa amar a certeza na matemática e a dúvida na vida?"],
  galeria: ["khayyam2"],
  videos: [["2t-Gv8RoXSM", "A solução geométrica de Khayyam para a cúbica (inglês)", "Mathematical Association of America", "2 min"]],
  cartoes: [["Que equações Omar Khayyam estudou de forma geral?", "As cúbicas, do terceiro grau, resolvidas com cônicas."], ["Como se chama o livro de poemas atribuído a ele?", "Rubaiyat."], ["O que significa o nome Khayyam?", "Fabricante de tendas."]],
  quiz: [["Que curvas Khayyam cruzava para resolver cúbicas?", ["Duas retas", "Cônicas, como parábola e círculo", "Espirais", "Triângulos"], 1, "O ponto de encontro dá a solução."],
    ["A expressão x³ + 4x = 16 tem uma solução inteira. Qual?", ["1", "2", "3", "4"], 1, "8 + 8 = 16."],
    ["O que ele ajudou a reformar em 1079?", ["As moedas", "O alfabeto", "O calendário", "Os impostos"], 2, "O ano dele quase não difere do medido hoje."]],
  fontes: [MT("Khayyam"), SEP("umar-khayyam", "Umar Khayyam")]
},
{
  id: "bhaskara", nome: "Bhaskara II", chamada: "O mestre do livro de Lilavati", quem: "Matemático e astrônomo", povo: "Índia",
  nasc: "1114", morte: "c. 1185", local: "Vijayapura", hoje: "sul da Índia", mapa: [16.8302, 75.71],
  capa: "bhaskara1", retrato: "Não existe retrato confiável. A foto mostra uma página do Lilavati, com o teorema de Pitágoras no canto.",
  resumo: "É chamado de Bhaskaracharya, “Bhaskara, o mestre”. Escreveu aritmética e álgebra em versos, com abelhas, elefantes e colares. No Brasil, seu nome ficou ligado à fórmula do segundo grau, que não é dele.",
  historia: [
    ["Filho de astrólogo", "Aprendeu matemática com o pai, Mahesvara. Tornou-se chefe do observatório de Ujjain, o grande centro indiano de astronomia, onde Brahmagupta trabalhara antes dele."],
    ["A pérola no relógio", "Conta-se que o horóscopo da filha, Lilavati, indicava uma só hora certa para casar. Um relógio de água marcaria o momento, mas uma pérola do vestido caiu e entupiu o furo. A hora passou. Para consolá-la, o pai lhe deu um livro com seu nome."],
    ["Um livro que conversa", "O Lilavati fala com o leitor: “Diga-me, menina de olhos brilhantes…”. Foi usado em escolas da Índia por séculos e traduzido para o persa em 1587."]
  ],
  conceitos: [
    ["Veja!", "Uma prova do teorema de Pitágoras sem palavras: quatro triângulos e um quadradinho formam o quadrado do lado maior. Mude os lados e confira as áreas.", "veja"],
    ["A fórmula tem o nome errado?", "Chamar a fórmula do segundo grau de “Bhaskara” é costume do Brasil. Métodos para essas equações já existiam na Babilônia e em Brahmagupta, muito antes. Bhaskara a ensinava por completar quadrados, e citava um autor anterior, Sridhara."],
    ["Um enigma com solução gigante", "Achar inteiros com 61x² + 1 = y². Bhaskara resolveu com um método cíclico: o menor x é 226.153.980. Fermat propôs o mesmo problema aos europeus 500 anos depois."]
  ],
  fatos: [
    ["fato", "Percebeu que um número positivo tem duas raízes quadradas, uma positiva e uma negativa."],
    ["fato", "Discutiu a divisão por zero e disse que o resultado é uma quantidade infinita. Hoje dizemos que ela não está definida."],
    ["tradicao", "A história do casamento de Lilavati. Aparece na tradução persa, quatro séculos depois, e não há prova de que seja verdadeira."],
    ["lenda", "Que tenha criado a “fórmula de Bhaskara”. É um nome usado quase só no Brasil."]
  ],
  filosofia: ["O nome muda a coisa?", "Milhões de brasileiros aprendem uma fórmula com o nome de quem não a criou. Vale corrigir um costume? Ou o nome já ganhou história própria?"],
  galeria: [],
  videos: [["8gfViwFWSgY", "De onde surge a fórmula de Bhaskara?", "Principia Matemática", "11 min"]],
  cartoes: [["A fórmula do segundo grau é de Bhaskara?", "Não. O nome é costume do Brasil; métodos para essas equações são bem mais antigos."], ["O que é o Lilavati?", "O livro de aritmética de Bhaskara II, escrito em versos."], ["Quantas raízes quadradas tem um número positivo?", "Duas: uma positiva e uma negativa."]],
  quiz: [["Em que país é comum dizer “fórmula de Bhaskara”?", ["Índia", "França", "Brasil", "Inglaterra"], 2, "Fora daqui, diz-se fórmula quadrática."],
    ["Na prova do “Veja!”, com lados 3 e 4, qual é a área do quadradinho do meio?", ["1", "7", "12", "25"], 0, "(4 − 3)² = 1. E 4 triângulos de área 6 dão 24: total 25."],
    ["Segundo a tradição, o que entupiu o relógio de água?", ["Uma folha", "Uma pérola", "Uma formiga", "Um grão de arroz"], 1, "A história é bonita, mas não há prova de que aconteceu."]],
  fontes: [MT("Bhaskara_II"), { t: "MacTutor: a equação de Pell", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pell/" }]
},
{
  id: "madhava", nome: "Madhava de Sangamagrama", chamada: "Somou infinitas parcelas", quem: "Matemático e astrônomo", povo: "Índia, Kerala",
  nasc: "c. 1350", morte: "c. 1425", local: "Sangamagrama, em Kerala", hoje: "perto de Cochin, Índia", mapa: [10.3528, 76.2130],
  capa: "madhava1", retrato: "Não conhecemos retrato de Madhava. A foto mostra um templo de Irinjalakuda, em Kerala, lugar que muitos identificam com a antiga Sangamagrama.",
  resumo: "No sul da Índia, mais de 200 anos antes de Newton e Leibniz, um astrônomo aprendeu a somar infinitas parcelas e chegar a um número exato. Com isso, calculou o π com 11 casas decimais.",
  historia: [
    ["A escola de Kerala", "Madhava viveu numa região de templos, coqueiros e comércio de especiarias. Formou discípulos que passaram o saber de mestre a aluno por cerca de dois séculos."],
    ["Livros perdidos", "Seus textos de matemática se perderam. Sabemos o que descobriu porque os seguidores o citam com carinho: “isto foi dito por Madhava”. Um deles, Jyesthadeva, explicou as provas em malaiala, a língua do povo, e não em sânscrito."],
    ["Redescoberto tarde", "A Europa só soube disso no século XIX, quando um inglês, Charles Whish, publicou um artigo sobre esses livros. Quase ninguém deu atenção. O reconhecimento veio no século XX."]
  ],
  conceitos: [
    ["O π numa soma sem fim", "Comece com 4. Tire 4/3, some 4/5, tire 4/7… Cada passo erra para um lado, depois para o outro, cada vez menos. Aumente o número de parcelas.", "seriepi"],
    ["A correção esperta", "Essa soma é muito lenta. Madhava achou um pequeno ajuste para colocar no fim e acelerar a conta. É uma ideia muito moderna: não basta chegar perto, é preciso saber quanto falta."],
    ["Seno e cosseno como somas", "Escreveu o seno e o cosseno como somas infinitas de potências do ângulo. É o que está por trás das funções da sua calculadora."]
  ],
  fatos: [
    ["fato", "Seu valor para o π, 3,14159265359, está certo em 11 casas."],
    ["fato", "A soma de 4 − 4/3 + 4/5 − … é chamada hoje de série de Madhava-Leibniz."],
    ["fato", "Conhecemos sua obra pelas citações de discípulos, como Nilakantha e Jyesthadeva."],
    ["lenda", "Que os jesuítas tenham levado suas ideias a Newton e Leibniz. É uma hipótese já levantada, mas nunca se achou um documento que a comprove."]
  ],
  filosofia: ["Uma soma infinita pode acabar?", "Zenão dizia que infinitos passos nunca terminam. Madhava somou infinitas parcelas e achou um número. Quem tem razão, ou os dois falam de coisas diferentes?"],
  galeria: ["madhava2"],
  videos: [],
  cartoes: [["Quantas casas do π Madhava acertou?", "Onze: 3,14159265359."], ["Como começa a série de Madhava para o π?", "4 − 4/3 + 4/5 − 4/7 + …"], ["Quantos anos antes de Newton e Leibniz ele viveu?", "Mais de 200."]],
  quiz: [["Quanto é 4 − 4/3, a primeira aproximação depois do 4?", ["1", "cerca de 2,67", "cerca de 3,14", "3"], 1, "Erra para baixo; a próxima parcela erra para cima."],
    ["Como sabemos o que Madhava descobriu?", ["Por seu diário", "Pelas citações dos discípulos", "Por inscrições em pedra", "Por cartas a Newton"], 1, "Os livros dele sobre isso se perderam."],
    ["Em que região da Índia ele viveu?", ["Kerala", "Punjab", "Bengala", "Caxemira"], 0, "No extremo sul, perto do mar."]],
  fontes: [MT("Madhava"), { t: "MacTutor: panorama da matemática indiana", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_mathematics/" }]
},
{
  id: "fibonacci", nome: "Fibonacci", chamada: "Leonardo de Pisa e os nove sinais", quem: "Matemático", povo: "Itália",
  nasc: "c. 1170", morte: "c. 1250", local: "Pisa", hoje: "Pisa, Itália", mapa: [43.7228, 10.4017],
  capa: "fibonacci1", retrato: "Retrato imaginado, feito muitos séculos depois.",
  resumo: "Chamava-se Leonardo. Aprendeu a calcular com os algarismos indianos no norte da África e escreveu o livro que os espalhou pela Europa. Os coelhos eram só um dos problemas.",
  frase: ["Com estes nove sinais e com o sinal 0 escreve-se qualquer número.", "Fibonacci, Liber abaci, 1202 (em resumo)"],
  historia: [
    ["Um menino na alfândega", "O pai cuidava dos negócios dos mercadores de Pisa em Bugia, na atual Argélia. Chamou o filho para lá e o pôs numa escola de cálculo. O menino se encantou com “a arte dos nove sinais dos indianos”."],
    ["O livro de 1202", "Viajou pelo Egito, Síria, Grécia, Sicília e Provença, aprendendo com cada povo. De volta a Pisa, escreveu o Liber abaci, com contas de câmbio, juros, misturas e lucro. Era matemática para quem trabalhava."],
    ["Diante do imperador", "O imperador Frederico II gostava de sábios. Um homem da corte propôs desafios a Leonardo, que os resolveu. Já velho, recebeu da cidade de Pisa um salário pelos serviços prestados."]
  ],
  conceitos: [
    ["Os coelhos e a espiral", "Quantos casais de coelhos haverá em um ano, se cada casal gera outro por mês a partir do segundo mês? 1, 1, 2, 3, 5, 8… Cada número é a soma dos dois anteriores. Aumente e veja os quadrados se encaixarem.", "espiral"],
    ["Rumo ao número de ouro", "Divida cada número da sequência pelo anterior: 2, 1,5, 1,667, 1,6, 1,625… O resultado se aproxima de 1,618, o número de ouro, que já aparecia em Euclides."],
    ["Quadrados feitos de ímpares", "Ele notou que 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9. Somar ímpares em ordem dá sempre um quadrado. Está no Livro dos Quadrados, de 1225, sua obra mais profunda."]
  ],
  fatos: [
    ["fato", "Aprendeu os algarismos indo-arábicos em Bugia, na atual Argélia."],
    ["fato", "A sequência já era conhecida na Índia, por estudiosos da poesia que contavam sílabas longas e curtas."],
    ["fato", "Às vezes assinava Bigollo, que pode querer dizer “viajante” ou “à toa”."],
    ["lenda", "Que a sequência esteja em tudo na natureza. Aparece mesmo em pinhas e girassóis, mas a concha do náutilo, por exemplo, não segue a espiral de ouro."]
  ],
  filosofia: ["Quem é o dono de uma ideia?", "Os algarismos vieram da Índia, passaram pelos árabes e chegaram à Europa num livro italiano. Uma ideia pertence a quem cria, a quem aperfeiçoa ou a quem espalha?"],
  galeria: ["fibonacci2"],
  videos: [["cHZWZhHQq4g", "O que é a sequência de Fibonacci", "BBC News Brasil", "7 min"]],
  cartoes: [["Como se forma a sequência de Fibonacci?", "Cada número é a soma dos dois anteriores."], ["Que livro espalhou os algarismos indo-arábicos na Europa?", "O Liber abaci, de 1202."], ["Para que número tende a razão entre termos vizinhos?", "Cerca de 1,618, o número de ouro."]],
  quiz: [["Depois de 13 e 21, qual é o próximo?", ["29", "34", "42", "31"], 1, "13 + 21 = 34."],
    ["Onde Fibonacci aprendeu os novos algarismos?", ["Em Roma", "No norte da África", "Em Paris", "Na China"], 1, "Em Bugia, onde o pai trabalhava."],
    ["Quanto é 1 + 3 + 5 + 7?", ["12", "15", "16", "20"], 2, "Quatro ímpares em ordem: 4² = 16."]],
  fontes: [MT("Fibonacci"), { t: "Plus, Universidade de Cambridge: a vida e os números de Fibonacci (em inglês)", u: "https://plus.maths.org/life-and-numbers-fibonacci" }]
},
{
  id: "cardano", nome: "Gerolamo Cardano", chamada: "Médico, jogador e quebrador de segredos", quem: "Médico e matemático", povo: "Itália",
  nasc: "1501", morte: "1576", local: "Pavia", hoje: "Pavia, Itália", mapa: [45.1847, 9.1582],
  capa: "cardano1", retrato: "Gravura feita bem depois de sua morte.",
  resumo: "Foi um dos médicos mais procurados da Europa, viciado em jogo e autor de um livro que mudou a álgebra. Nele publicou a solução da equação do terceiro grau, que tinha jurado guardar em segredo.",
  frase: ["Deixando de lado as torturas mentais, multiplique 5 + √−15 por 5 − √−15.", "Cardano, Ars Magna, 1545"],
  historia: [
    ["O segredo de Tartaglia", "Niccolò Tartaglia tinha descoberto como resolver certas cúbicas e ganhou um duelo de matemática com isso. O apelido quer dizer “gago”: quando menino, um soldado o feriu no rosto. Cardano insistiu até ouvir o método, em forma de verso, e jurou não publicar."],
    ["A quebra do juramento", "Em 1543, Cardano viu em Bolonha um caderno de Scipione del Ferro, com a mesma solução, mais antiga. Sentiu-se livre e publicou tudo em 1545, dando crédito aos dois. Tartaglia nunca o perdoou."],
    ["Vida de tragédias", "Seu filho mais velho foi executado por envenenar a esposa. O próprio Cardano foi preso pela Inquisição, em 1570. Terminou os dias em Roma, escrevendo a história da própria vida."]
  ],
  conceitos: [
    ["O número impossível", "Reparta 10 em duas partes cujo produto seja 40. Com números comuns, o maior produto é 25. Cardano escreveu a resposta assim mesmo: 5 + √−15 e 5 − √−15. Mova e tente chegar a 40.", "quarenta"],
    ["Graus 3 e 4", "O livro trouxe a fórmula da cúbica e a do quarto grau, achada por seu aluno Ludovico Ferrari, que entrou na casa como criado. Faltava o grau 5. A resposta só viria com Abel, quase 300 anos depois."],
    ["A sorte tem regras", "De tanto jogar dados e cartas, escreveu um livro sobre jogos em que compara os casos favoráveis com todos os possíveis. É um dos primeiros estudos de probabilidade, publicado só em 1663."]
  ],
  fatos: [
    ["fato", "Deu crédito a Del Ferro e a Tartaglia no próprio livro."],
    ["fato", "Foi o primeiro a escrever contas com raízes de números negativos, que chamou de “sutis e inúteis”."],
    ["tradicao", "O juramento a Tartaglia. Conhecemos as palavras exatas só pela versão do próprio Tartaglia."],
    ["lenda", "Que tenha previsto o dia da própria morte e parado de comer para acertar."]
  ],
  filosofia: ["Um segredo pode pertencer a alguém?", "Cardano quebrou a palavra, mas deu ao mundo uma descoberta. Tartaglia guardou o segredo para vencer duelos. Quem agiu pior? O conhecimento pode ter dono?"],
  galeria: ["cardano3", "cardano2"],
  videos: [["fhsfDq-awKk", "Segredos, intrigas e equações cúbicas", "M3 Matemática Multimídia (Unicamp)", "13 min"]],
  cartoes: [["Quem descobriu a solução da cúbica antes de Cardano?", "Scipione del Ferro e, depois, Tartaglia."], ["Que tipo de número apareceu na Ars Magna?", "Raízes de números negativos, os futuros números complexos."], ["Quem resolveu a equação do quarto grau?", "Ludovico Ferrari, aluno de Cardano."]],
  quiz: [["Qual é o maior produto de dois números reais que somam 10?", ["20", "24", "25", "40"], 2, "5 × 5. Por isso 40 exige números de outro tipo."],
    ["O que quer dizer “Tartaglia”?", ["Tartaruga", "Gago", "Sábio", "Soldado"], 1, "Ele foi ferido no rosto quando criança."],
    ["Que atividade levou Cardano a estudar probabilidade?", ["A medicina", "Os jogos", "A guerra", "A música"], 1, "Jogou a vida inteira, e pagou caro por isso."]],
  fontes: [MT("Cardan"), MT2("Tartaglia", "Tartaglia")]
},
{
  id: "viete", nome: "François Viète", chamada: "Pôs letras no lugar dos números", quem: "Advogado e matemático", povo: "França",
  nasc: "1540", morte: "1603", local: "Fontenay-le-Comte", hoje: "Fontenay-le-Comte, França", mapa: [46.4667, -0.8064],
  capa: "viete1", retrato: "Gravura antiga de Viète.",
  resumo: "Era advogado e conselheiro de reis. Nas horas vagas, teve uma ideia que mudou tudo: usar letras também para os números conhecidos. Foi aí que nasceu a fórmula.",
  frase: ["Não deixar nenhum problema sem solução.", "Viète, a última frase da Introdução à Arte Analítica, 1591"],
  historia: [
    ["Matemático nas folgas", "Formou-se em direito e trabalhou para famílias nobres e para a corte. Dizia não ser matemático de profissão, mas alguém que se alegrava com esses estudos quando tinha tempo."],
    ["O decifrador do rei", "Em 1589, a França interceptou uma carta em código do rei da Espanha. Viète trabalhou por meses e decifrou tudo. O rei Filipe II achou aquilo tão impossível que reclamou ao papa: os franceses estariam usando magia."],
    ["O desafio do grau 45", "Um embaixador disse a Henrique IV que nenhum francês resolveria uma equação de grau 45 proposta por Adriaan van Roomen. O rei chamou Viète, que percebeu ali um problema de ângulos disfarçado e o resolveu."]
  ],
  conceitos: [
    ["Decifrar uma mensagem", "O código espanhol era muito mais difícil, mas a ideia de procurar o que faz sentido é a mesma. Aqui cada letra foi trocada por outra, alguns lugares adiante. Mova até conseguir ler.", "cifra"],
    ["Vogais e consoantes", "Viète usou vogais para o que se procura e consoantes para o que se conhece. Antes, cada equação era um caso. Com letras, uma só conta resolve todas. Descartes trocou depois para x, y, z e a, b, c."],
    ["Soma e produto das raízes", "Se x² − 5x + 6 = 0, as raízes 2 e 3 somam 5 e multiplicadas dão 6. Essas relações, que ele estudou para raízes positivas, são conhecidas como relações de Viète. No Brasil, também como relações de Girard."]
  ],
  fatos: [
    ["fato", "Decifrou a carta espanhola completa em março de 1590."],
    ["fato", "Escreveu a primeira notação algébrica sistemática, em 1591."],
    ["fato", "Achou a primeira expressão do π como produto infinito, em 1593."],
    ["tradicao", "A acusação de magia feita por Filipe II ao papa, sempre contada em suas biografias."]
  ],
  filosofia: ["O que muda quando damos nome ao que já sabemos?", "Trocar 5 por uma letra parece perder informação. Mas é o que permite falar de todos os casos de uma vez. Por que, às vezes, dizer menos permite saber mais?"],
  galeria: ["viete2"],
  videos: [["ZjlQ3ScS2Tk", "François Viète", "Nelson Montovani", "5 min"]],
  cartoes: [["Qual foi a grande ideia de Viète?", "Usar letras também para os números conhecidos."], ["Como ele separava conhecidos e desconhecidos?", "Consoantes para os conhecidos, vogais para os desconhecidos."], ["Em x² − Sx + P = 0, o que são S e P?", "A soma e o produto das raízes."]],
  quiz: [["Quais são a soma e o produto das raízes de x² − 7x + 12 = 0?", ["7 e 12", "12 e 7", "−7 e 12", "3 e 4"], 0, "As raízes são 3 e 4."],
    ["Como Filipe II explicou que seu código fora lido?", ["Traição", "Magia", "Sorte", "Erro do carteiro"], 1, "Ele achava o código impossível de quebrar."],
    ["Qual era a profissão de Viète?", ["Advogado", "Médico", "Padre", "Soldado"], 0, "A matemática era para as horas de folga."]],
  fontes: [MT("Viete"), { t: "Projeto Galileo, Universidade Rice (em inglês)", u: "https://galileo.library.rice.edu/Catalog/NewFiles/viete.html" }]
},
{
  id: "napier", nome: "John Napier", chamada: "Trocou multiplicar por somar", quem: "Proprietário rural e teólogo", povo: "Escócia",
  nasc: "1550", morte: "1617", local: "Castelo de Merchiston, Edimburgo", hoje: "Edimburgo, Escócia", mapa: [55.9333, -3.2139],
  capa: "napier1", retrato: "Pintura de 1616, um ano antes de sua morte.",
  resumo: "Um senhor de terras escocês passou cerca de 20 anos fazendo contas para que os outros não precisassem fazê-las. Inventou os logaritmos, que serviram à ciência por mais de 350 anos.",
  historia: [
    ["O senhor de Merchiston", "Nasceu num castelo. O pai tinha só uns 16 anos. Napier cuidou das terras, experimentou adubos e escreveu um livro de teologia que considerava sua obra mais importante."],
    ["Uma descrição maravilhosa", "Astrônomos e navegantes perdiam meses multiplicando números enormes. Em 1614, Napier publicou uma tabela que transformava essas contas em somas. O título dizia: Descrição da Maravilhosa Regra dos Logaritmos."],
    ["O encontro com Briggs", "O professor Henry Briggs viajou de Londres a Edimburgo só para conhecê-lo. Conta-se que ficaram quase quinze minutos se olhando com admiração, sem dizer nada. Juntos, decidiram simplificar a tabela para a base 10."]
  ],
  conceitos: [
    ["Multiplicar somando", "Numa régua em que a posição de cada número é o seu logaritmo, somar comprimentos multiplica os números. Escolha dois fatores e leia o resultado. A régua de cálculo, feita com essa ideia logo depois, foi à Lua com os astronautas.", "regualog"],
    ["O que é um logaritmo?", "É a resposta a “qual expoente?”. Como 10² = 100, o logaritmo de 100 na base 10 é 2. Dobrar o som, medir terremotos e acidez: tudo isso usa logaritmos."],
    ["Os ossos de Napier", "Varetas com a tabuada escrita na diagonal. Lado a lado, permitem multiplicar números grandes só com somas pequenas. Muitas vezes eram feitas de osso ou marfim."]
  ],
  fatos: [
    ["fato", "Publicou os logaritmos em 1614."],
    ["fato", "Kepler usou logaritmos em seus trabalhos sobre os planetas."],
    ["fato", "Ajudou a firmar o uso do ponto decimal."],
    ["tradicao", "O galo preto: cobriu um galo de fuligem e disse que ele cantaria ao ser tocado pelo ladrão. O criado culpado não o tocou e saiu com as mãos limpas."]
  ],
  filosofia: ["Vale gastar a vida poupando o tempo dos outros?", "Ele calculou por 20 anos para que milhares de pessoas calculassem menos. Que trabalhos invisíveis, feitos por outros, sustentam o seu dia?"],
  galeria: ["napier2", "napier3"],
  videos: [["E0ZvlULDcHE", "Origem histórica dos logaritmos", "Reducática", "4 min"]],
  cartoes: [["O que é o logaritmo de 1.000 na base 10?", "3, porque 10³ = 1.000."], ["O que os logaritmos permitem fazer?", "Trocar multiplicações por somas."], ["Quem ajudou Napier a passar para a base 10?", "Henry Briggs."]],
  quiz: [["Se log 2 ≈ 0,30 e log 3 ≈ 0,48, quanto é log 6?", ["0,14", "0,78", "1,44", "0,60"], 1, "6 = 2 × 3, então somamos: 0,30 + 0,48."],
    ["O que eram os “ossos de Napier”?", ["Um jogo", "Varetas para multiplicar", "Fósseis", "Armas"], 1, "Traziam a tabuada escrita."],
    ["Por que o criado culpado foi descoberto?", ["Fugiu", "Confessou", "Tinha as mãos limpas", "O galo cantou"], 2, "Só ele teve medo de tocar no galo."]],
  fontes: [MT("Napier"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/john-napier/" }, { t: "Projeto Galileo, Universidade Rice (em inglês)", u: "https://galileo.library.rice.edu/Catalog/NewFiles/napier.html" }]
},
{
  id: "descartes", nome: "René Descartes", chamada: "Juntou a álgebra e a geometria", quem: "Filósofo e matemático", povo: "França",
  nasc: "1596", morte: "1650", local: "La Haye en Touraine", hoje: "cidade de Descartes, França", mapa: [46.9717, 0.6983],
  capa: "descartes1", retrato: "Retrato de cerca de 1650, ligado ao pintor Frans Hals.",
  resumo: "Duvidou de tudo para achar uma certeza: “penso, logo existo”. Na matemática, mostrou que uma equação pode ser desenhada e que uma curva pode ser escrita. O plano cartesiano leva seu nome.",
  frase: ["Penso, logo existo.", "Descartes, Discurso do Método, 1637"],
  historia: [
    ["O menino que ficava na cama", "Tinha saúde frágil, e o colégio jesuíta o deixava dormir até as onze. Manteve o hábito a vida toda. Dizia que era na cama, em silêncio, que pensava melhor."],
    ["Três sonhos", "Em novembro de 1619, servindo num exército perto de Ulm, teve três sonhos numa mesma noite. Viu neles um chamado: reconstruir todo o saber a partir de um método seguro, como o da geometria."],
    ["A rainha madrugadora", "Viveu cerca de 20 anos na Holanda. Em 1649, a rainha Cristina da Suécia o convidou para lhe dar aulas, às cinco da manhã, no inverno de Estocolmo. Meses depois, ele morreu de pneumonia."]
  ],
  conceitos: [
    ["A reta que é uma equação", "Todo ponto vira um par de números, e toda equação vira um desenho. Na reta y = ax + b, o a inclina e o b sobe ou desce. Experimente.", "cartesiano"],
    ["A Geometria, de 1637", "Saiu como apêndice do Discurso do Método. Nela aparecem as letras do fim do alfabeto (x, y, z) para o que se procura, as do começo para o que se conhece, e o expoente escrito no alto, como em x³."],
    ["A dúvida como método", "Se os sentidos enganam, o que sobra? Posso duvidar de tudo, menos de que estou duvidando. Desse ponto firme, ele quis deduzir o resto, passo a passo, como num teorema."]
  ],
  fatos: [
    ["fato", "A Geometria foi publicada em 1637, junto com o Discurso do Método."],
    ["fato", "Ele não desenhava os dois eixos como fazemos hoje. O plano com eixos perpendiculares se firmou depois."],
    ["fato", "Fermat chegou às coordenadas na mesma época, por conta própria."],
    ["lenda", "A mosca no teto: teria inventado as coordenadas ao ver uma mosca andar. Não há registro disso nos escritos dele."]
  ],
  filosofia: ["Existe algo de que não se possa duvidar?", "Faça o teste: tente achar uma certeza que resista a qualquer dúvida. A matemática resiste? Descartes imaginou até um gênio maligno que nos enganasse ao somar 2 e 3."],
  galeria: ["descartes2", "descartes3"],
  videos: [["SR6TcP6p8Yo", "Descartes e as coordenadas cartesianas", "Khan Academy Brasil", "11 min"]],
  cartoes: [["Qual foi a grande união feita por Descartes?", "Entre a álgebra e a geometria: equações viram curvas."], ["Em y = ax + b, o que faz o b?", "Mostra onde a reta corta o eixo y."], ["Que frase resume o ponto firme da filosofia dele?", "“Penso, logo existo.”"]],
  quiz: [["A reta y = 2x + 1 passa por qual ponto?", ["(1, 2)", "(2, 5)", "(3, 3)", "(0, 2)"], 1, "2 × 2 + 1 = 5."],
    ["Quem mais criou a geometria analítica, na mesma época?", ["Newton", "Fermat", "Euler", "Galileu"], 1, "Os dois chegaram à ideia separadamente."],
    ["De quem Descartes foi professor no fim da vida?", ["Do rei da França", "Da rainha da Suécia", "Do papa", "De Pascal"], 1, "As aulas eram às cinco da manhã."]],
  fontes: [MT("Descartes"), SEP("descartes-mathematics", "a matemática de Descartes")]
},
{
  id: "fermat", nome: "Pierre de Fermat", chamada: "O juiz que não cabia na margem", quem: "Jurista e matemático", povo: "França",
  nasc: "c. 1601", morte: "1665", local: "Beaumont-de-Lomagne", hoje: "Beaumont-de-Lomagne, França", mapa: [43.8831, 0.9878],
  datas: "O MacTutor registra 17 de agosto de 1601. Outros pesquisadores defendem 1607.",
  capa: "fermat1", retrato: "Pintura do século XVII.",
  resumo: "Trabalhava no tribunal de Toulouse e fazia matemática por prazer. Quase não publicava: desafiava os colegas por carta. Uma nota na margem de um livro ocupou os matemáticos por mais de 350 anos.",
  frase: ["Descobri uma prova verdadeiramente notável, que esta margem é pequena demais para conter.", "Fermat, nota no seu exemplar da Aritmética de Diofanto"],
  historia: [
    ["Conselheiro em Toulouse", "Estudou direito e, em 1631, tornou-se funcionário do tribunal, o que lhe deu o direito de usar o “de” no nome. A matemática ficava para as horas livres."],
    ["O mestre dos desafios", "Mandava problemas a Paris sem contar a resposta, e muita gente se irritava. Brigou com Descartes sobre tangentes. No fim, Descartes admitiu que o método de Fermat estava certo."],
    ["A margem famosa", "Depois de sua morte, o filho Samuel publicou, em 1670, o livro de Diofanto com as notas do pai. Uma delas dizia que xⁿ + yⁿ = zⁿ não tem solução com inteiros positivos quando n é maior que 2."]
  ],
  conceitos: [
    ["Primos que são soma de quadrados", "5 = 1 + 4, 13 = 4 + 9, 17 = 1 + 16. Mas 7 e 11 não conseguem. O segredo está no resto da divisão por 4. Passe pelos primos e descubra a regra.", "doisquadrados"],
    ["Descida infinita", "Para provar que algo não existe, ele supunha uma solução e fabricava outra menor, e outra menor ainda. Como os inteiros positivos não descem para sempre, há contradição. Assim provou o caso n = 4."],
    ["O último teorema", "Para n = 2 há muitas soluções, como 3² + 4² = 5². Para n maior que 2, nenhuma. Andrew Wiles anunciou a prova em 1993, achou uma falha e a corrigiu. O texto final saiu em 1995."]
  ],
  fatos: [
    ["fato", "Trocou cartas com Pascal em 1654 e, com ele, fundou o cálculo de probabilidades."],
    ["fato", "Criou a geometria analítica na mesma época que Descartes."],
    ["fato", "Achou que 3, 5, 17, 257, 65.537 e todos os seguintes dessa família fossem primos. Euler mostrou que o próximo, 4.294.967.297, é divisível por 641."],
    ["lenda", "Que ele tivesse mesmo uma prova completa. A maioria dos matemáticos acha que se enganou: a prova de Wiles usa ideias do século XX."]
  ],
  filosofia: ["Uma pergunta pode valer mais que a resposta?", "Tentando provar uma nota de margem, gerações criaram áreas inteiras da matemática. Que perguntas sem resposta já ensinaram algo a você?"],
  galeria: ["fermat2"],
  videos: [["qxd85bfGzrI", "O que é o último teorema de Fermat", "BBC News Brasil", "7 min"]],
  cartoes: [["O que diz o último teorema de Fermat?", "xⁿ + yⁿ = zⁿ não tem solução com inteiros positivos se n for maior que 2."], ["Que primos ímpares são soma de dois quadrados?", "Os que deixam resto 1 na divisão por 4."], ["Quem provou o último teorema?", "Andrew Wiles, em 1995."]],
  quiz: [["Qual destes primos é soma de dois quadrados?", ["7", "11", "19", "29"], 3, "29 = 4 + 25, e 29 deixa resto 1 na divisão por 4."],
    ["Com quem Fermat discutiu probabilidade?", ["Newton", "Pascal", "Leibniz", "Cardano"], 1, "Em cartas, no verão de 1654."],
    ["Em que livro estava a nota da margem?", ["Os Elementos", "A Aritmética de Diofanto", "O Almagesto", "O Liber abaci"], 1, "Junto do problema 8 do Livro II."]],
  fontes: [MT("Fermat"), { t: "MacTutor: o último teorema de Fermat", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Fermat's_last_theorem/" }]
},
{
  id: "pascal", nome: "Blaise Pascal", chamada: "Mediu o acaso e o vazio", quem: "Matemático, físico e filósofo", povo: "França",
  nasc: "1623", morte: "1662", local: "Clermont, na Auvérnia", hoje: "Clermont-Ferrand, França", mapa: [45.7772, 3.087],
  capa: "pascal1", retrato: "Pintura de cerca de 1690, feita depois de sua morte.",
  resumo: "Aos 16 anos escreveu sobre cônicas; aos 19 começou a construir uma máquina de calcular. Ajudou a fundar a probabilidade e deixou páginas sobre a condição humana que ainda comovem.",
  frase: ["O coração tem suas razões, que a razão desconhece.", "Pascal, Pensamentos"],
  historia: [
    ["Proibido de estudar geometria", "O pai achava que ele era novo demais e tirou os livros de matemática da casa. Aos 12 anos, Blaise descobriu sozinho que os ângulos do triângulo somam dois ângulos retos. O pai cedeu e lhe deu Euclides."],
    ["A máquina para o pai", "O pai recolhia impostos e passava noites somando. Pascal construiu uma caixa com engrenagens que fazia a conta e o “vai um”. Fez dezenas de modelos. Eram caras e venderam pouco."],
    ["A noite de 1654", "Depois de uma forte experiência religiosa, afastou-se quase por completo da ciência. Escreveu o relato num papel que levou costurado na roupa até morrer, aos 39 anos."]
  ],
  conceitos: [
    ["O triângulo cheio de segredos", "Cada número é a soma dos dois de cima. Pinte os múltiplos de 2, 3 ou 5 e veja os desenhos que surgem.", "tripascal"],
    ["Dividir um jogo interrompido", "Dois jogadores param antes do fim. Como repartir o dinheiro com justiça? Em cartas de 1654, Pascal e Fermat resolveram olhando para as chances futuras, e não para o passado. Nascia a probabilidade."],
    ["O peso do ar", "Em 1648, pediu ao cunhado que subisse uma montanha com um tubo de mercúrio. Lá em cima, a coluna baixou: o ar pesa, e pesa menos no alto. A unidade de pressão se chama pascal."]
  ],
  fatos: [
    ["fato", "O triângulo já era conhecido na China, na Índia e na Pérsia séculos antes."],
    ["fato", "Wilhelm Schickard já havia projetado uma máquina de calcular em 1623. A de Pascal veio cerca de 20 anos depois, sem que ele soubesse da outra."],
    ["fato", "Em 1662, ajudou a criar em Paris carruagens com rota e preço fixos, um dos primeiros transportes coletivos urbanos."],
    ["tradicao", "Que pensou na cicloide para se distrair de uma dor de dente, e a dor passou."]
  ],
  filosofia: ["A aposta de Pascal", "Sem saber se Deus existe, ele propôs pensar como num jogo: o que se ganha e o que se perde em cada escolha. Dá para decidir uma fé com um cálculo? O que essa conta deixa de fora?"],
  galeria: ["pascal2", "pascal3"],
  videos: [["XMriWTvPXHI", "Os segredos matemáticos do triângulo de Pascal (inglês, com legendas)", "TED-Ed", "5 min"]],
  cartoes: [["Como se forma o triângulo de Pascal?", "Cada número é a soma dos dois que estão acima dele."], ["O que Pascal e Fermat criaram em 1654?", "As bases do cálculo de probabilidades."], ["Quanto somam os números da linha n do triângulo (começando em 0)?", "2ⁿ."]],
  quiz: [["Qual é a linha seguinte a 1, 3, 3, 1?", ["1, 4, 4, 1", "1, 4, 6, 4, 1", "1, 5, 5, 1", "1, 3, 6, 3, 1"], 1, "1 + 3 = 4 e 3 + 3 = 6."],
    ["Para que ele fez a máquina de calcular?", ["Para vender ao rei", "Para ajudar o pai", "Para a escola", "Para jogar"], 1, "O pai era cobrador de impostos."],
    ["O que acontece com o mercúrio do barômetro no alto da montanha?", ["Sobe", "Baixa", "Congela", "Nada"], 1, "Há menos ar em cima fazendo pressão."]],
  fontes: [MT("Pascal"), SEP("pascal", "Blaise Pascal")]
},
{
  id: "newton", nome: "Isaac Newton", chamada: "Uma lei para a maçã e para a Lua", quem: "Matemático e físico", povo: "Inglaterra",
  nasc: "1643", morte: "1727", local: "Woolsthorpe, Lincolnshire", hoje: "Woolsthorpe, Inglaterra", mapa: [52.8092, -0.6306],
  datas: "Pelo calendário inglês da época, nasceu no dia de Natal de 1642.",
  capa: "newton1", retrato: "Pintura de Godfrey Kneller, de 1689, com Newton aos 46 anos.",
  resumo: "Mostrou que a mesma lei explica a queda da maçã e o caminho da Lua. Para isso precisou de uma matemática que falasse do movimento, e a criou: o cálculo.",
  frase: ["Se vi mais longe, foi por estar sobre ombros de gigantes.", "Newton, carta a Robert Hooke, 1675"],
  historia: [
    ["Uma infância difícil", "O pai morreu três meses antes de ele nascer. A mãe se casou de novo e o deixou com a avó. Cresceu calado, bom em construir relógios de sol e pequenos moinhos."],
    ["Os anos da peste", "Em 1665, uma epidemia fechou a universidade de Cambridge. De volta à fazenda da família, antes de completar 25 anos, Newton lançou as bases do cálculo, da teoria das cores e da gravitação."],
    ["Os Principia", "O astrônomo Edmond Halley o convenceu a escrever e pagou a edição. O livro saiu em 1687 e mudou a ciência. Depois, Newton dirigiu a Casa da Moeda e a Royal Society, e recebeu o título de Sir."]
  ],
  conceitos: [
    ["A inclinação num só ponto", "Uma reta corta a curva em dois pontos. Aproxime o segundo do primeiro: a reta vira tangente, e a inclinação se aproxima de um número exato. É a derivada.", "secante"],
    ["Ir e voltar", "Dada a posição, achar a velocidade. Dada a velocidade, achar a posição. Newton percebeu que os dois problemas são inversos, como multiplicar e dividir. É o coração do cálculo."],
    ["Binômio para qualquer expoente", "Estendeu o triângulo de Pascal a expoentes negativos e fracionários. Assim podia calcular raízes com somas infinitas, como Madhava fizera com o π."]
  ],
  fatos: [
    ["fato", "Chamava suas derivadas de “fluxões”. Escreveu sobre elas em 1671, mas o texto só foi impresso em 1736."],
    ["fato", "Dedicou muito tempo à alquimia e ao estudo da Bíblia."],
    ["tradicao", "Ver uma maçã cair o fez pensar na gravidade. O próprio Newton contou isso já velho."],
    ["lenda", "Que a maçã tenha caído na cabeça dele."]
  ],
  filosofia: ["Descrever é explicar?", "Newton calculou a gravidade com perfeição, mas admitiu não saber o que ela é: “não invento hipóteses”. Saber prever uma coisa é o mesmo que entendê-la?"],
  galeria: ["newton2", "newton3"],
  videos: [],
  cartoes: [["O que é a derivada, em desenho?", "A inclinação da reta tangente à curva num ponto."], ["O que a lei da gravitação uniu?", "A queda dos corpos na Terra e o movimento dos astros."], ["Em que ano saíram os Principia?", "1687."]],
  quiz: [["Na curva y = x², qual é a inclinação da tangente em x = 1?", ["1", "2", "3", "0"], 1, "A derivada de x² é 2x."],
    ["Por que Newton voltou à fazenda em 1665?", ["Por uma epidemia", "Por uma guerra", "Por dívidas", "Para se casar"], 0, "A peste fechou a universidade."],
    ["Quem convenceu Newton a escrever os Principia?", ["Hooke", "Leibniz", "Halley", "Pascal"], 2, "O mesmo do cometa Halley."]],
  fontes: [MT("Newton"), SEP("newton", "Isaac Newton")]
},
{
  id: "leibniz", nome: "Gottfried Leibniz", chamada: "Sonhou com uma língua para pensar", quem: "Filósofo e matemático", povo: "Alemanha",
  nasc: "1646", morte: "1716", local: "Leipzig", hoje: "Leipzig, Alemanha", mapa: [51.3397, 12.3731],
  capa: "leibniz1", retrato: "Pintura de Christoph Bernhard Francke, de cerca de 1695.",
  resumo: "Advogado, diplomata, bibliotecário, filósofo e inventor. Criou o cálculo por conta própria, com os sinais que usamos até hoje, e descreveu o sistema de zeros e uns dos computadores.",
  frase: ["Calculemos!", "Leibniz: assim terminariam as discussões, se houvesse uma língua perfeita para o raciocínio"],
  historia: [
    ["O menino da biblioteca", "Perdeu o pai aos 6 anos e herdou seus livros. Lia latim por conta própria e queria entender de tudo. Aos 20, a universidade de Leipzig lhe negou o doutorado. Conseguiu-o em outra."],
    ["Paris, 1672", "Foi a Paris em missão diplomática e lá conheceu Huygens, que lhe mostrou quanta matemática ainda não sabia. Em três anos, passou de curioso a criador do cálculo."],
    ["A briga com Newton", "Publicou o cálculo em 1684, antes de Newton. Ingleses o acusaram de plágio. A Royal Society deu razão a Newton, mas o relatório foi escrito em segredo pelo próprio Newton. Hoje se aceita que os dois criaram o cálculo separadamente."]
  ],
  conceitos: [
    ["Tudo com 0 e 1", "Cada posição vale o dobro da anterior: 1, 2, 4, 8, 16… Ligue e desligue as casas para formar números. É assim que o seu celular guarda este texto.", "binario"],
    ["Sinais que pensam por nós", "O ∫ é um S alongado, de soma. O dx é uma diferença bem pequena. Escolheu cada sinal com cuidado: uma boa notação faz metade do trabalho."],
    ["A máquina de quatro operações", "A de Pascal somava. Leibniz projetou uma que também multiplicava e dividia. Achava indigno que pessoas inteligentes perdessem horas como escravas do cálculo."]
  ],
  fatos: [
    ["fato", "Usou o sinal ∫ pela primeira vez num manuscrito do fim de 1675."],
    ["fato", "Viu uma ligação entre o binário e os hexagramas do I Ching, livro chinês que um missionário lhe mostrou."],
    ["fato", "A soma 1 − 1/3 + 1/5 − … = π/4 leva seu nome e o de Madhava."],
    ["tradicao", "Que só o secretário tenha ido ao enterro dele."]
  ],
  filosofia: ["O melhor dos mundos possíveis?", "Leibniz defendia que Deus escolheu o melhor mundo que podia existir. Voltaire fez piada disso em Cândido. Se este é o melhor, por que há sofrimento? O que quer dizer “possível”?"],
  galeria: ["leibniz2", "leibniz3"],
  videos: [["GxNUXB25aPM", "Leibniz, um gênio universal", "Verve Científica", "4 min"]],
  cartoes: [["Quem criou o cálculo?", "Newton e Leibniz, cada um por si."], ["O que significa o sinal ∫?", "Um S alongado, de “soma”."], ["Quanto vale 1011 em binário?", "8 + 2 + 1 = 11."]],
  quiz: [["Quanto é 110 em binário?", ["3", "6", "7", "110"], 1, "4 + 2 + 0."],
    ["Quem escreveu o relatório que condenou Leibniz?", ["Halley", "O rei", "O próprio Newton", "Huygens"], 2, "E sem avisar ninguém."],
    ["Que livro chinês interessou a Leibniz?", ["Os Nove Capítulos", "I Ching", "A Arte da Guerra", "Os Analectos"], 1, "Viu nas linhas inteiras e partidas um parente dos zeros e uns."]],
  fontes: [MT("Leibniz"), SEP("leibniz", "Gottfried Wilhelm Leibniz")]
},
{
  id: "euler", nome: "Leonhard Euler", chamada: "O mestre de todos nós", quem: "Matemático", povo: "Suíça",
  nasc: "1707", morte: "1783", local: "Basileia", hoje: "Basileia, Suíça", mapa: [47.5596, 7.5886],
  capa: "euler1", retrato: "Retrato feito em 1753 por Jakob Emanuel Handmann.",
  resumo: "Foi um dos matemáticos que mais escreveram na história: mais de 800 trabalhos. Ficou cego e continuou, calculando de cabeça e ditando. Boa parte dos sinais que você usa passou pelas mãos dele.",
  frase: ["Leiam Euler, leiam Euler: ele é o mestre de todos nós.", "Frase atribuída a Laplace"],
  historia: [
    ["Os domingos com Bernoulli", "O pai, pastor, queria que ele seguisse a igreja. Mas, nas tardes de domingo, o jovem levava suas dúvidas ao grande Johann Bernoulli, que percebeu o talento e convenceu a família."],
    ["São Petersburgo e Berlim", "Trabalhou na Rússia e na corte de Frederico II, na Prússia. Teve 13 filhos, dos quais só 5 passaram da infância. Dizia ter feito descobertas com um bebê no colo e outras crianças brincando aos seus pés."],
    ["A visão perdida", "Perdeu um olho ainda moço e o outro na velhice. Quase metade de sua obra veio depois de voltar à Rússia, já praticamente cego, com os filhos e ajudantes anotando."]
  ],
  conceitos: [
    ["As sete pontes", "Em Königsberg, havia sete pontes. Dá para atravessar todas, sem repetir nenhuma? Euler olhou só para quantas pontes chegam a cada margem. Tire uma ponte e veja o que muda.", "pontes"],
    ["Vértices, arestas e faces", "Em qualquer poliedro sem buracos, V − A + F = 2. No cubo: 8 − 12 + 6 = 2. Vale para a pirâmide, o prisma e até a bola de futebol."],
    ["Uma soma que dá π", "Quanto é 1 + 1/4 + 1/9 + 1/16 + …? Ninguém sabia. Em 1735, ele mostrou que é π²/6. O que um círculo faz numa soma de quadrados? A surpresa o tornou famoso."]
  ],
  fatos: [
    ["fato", "Popularizou o π e criou ou firmou os sinais e, i, f(x) e Σ."],
    ["fato", "O problema das pontes, de 1736, é visto como o começo da teoria dos grafos, usada em mapas e redes."],
    ["fato", "A igualdade e^(iπ) + 1 = 0, tirada de uma fórmula dele, reúne cinco dos números mais importantes."],
    ["lenda", "Que tenha “provado” a Deus com uma fórmula para calar o filósofo Diderot. A história circula sem documento."]
  ],
  filosofia: ["O que se ganha ao jogar fora?", "Nas pontes, Euler ignorou distâncias, ruas e casas. Sobraram pontos e linhas, e a resposta apareceu. O que é preciso esquecer para enxergar o essencial?"],
  galeria: ["euler2", "euler3"],
  videos: [["nZwSo4vfw6c", "Como as pontes de Königsberg mudaram a matemática (inglês, com legendas)", "TED-Ed", "5 min"]],
  cartoes: [["Qual é a relação de Euler para poliedros?", "V − A + F = 2."], ["Quando dá para percorrer todas as pontes sem repetir?", "Quando há zero ou dois lugares com número ímpar de pontes."], ["Quanto é 1 + 1/4 + 1/9 + 1/16 + …?", "π²/6."]],
  quiz: [["Um poliedro tem 6 vértices e 12 arestas. Quantas faces?", ["6", "8", "10", "4"], 1, "6 − 12 + F = 2, então F = 8: é o octaedro."],
    ["Por que as sete pontes não têm solução?", ["São compridas demais", "Os quatro lugares têm número ímpar de pontes", "Falta uma ponte de volta", "O rio é largo"], 1, "Só pode haver zero ou dois lugares ímpares."],
    ["O que aconteceu com Euler na velhice?", ["Parou de trabalhar", "Ficou cego e produziu ainda mais", "Virou pastor", "Mudou-se para a França"], 1, "Fazia as contas de cabeça e ditava."]],
  fontes: [MT("Euler"), { t: "MacTutor: a origem da topologia", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Topology_in_mathematics/" }]
},
{
  id: "agnesi", nome: "Maria Gaetana Agnesi", chamada: "Escreveu para a juventude", quem: "Matemática e filantropa", povo: "Itália",
  nasc: "1718", morte: "1799", local: "Milão", hoje: "Milão, Itália", mapa: [45.4642, 9.19],
  capa: "agnesi1", retrato: "Gravura antiga de Agnesi.",
  resumo: "Falava várias línguas ainda menina e debatia filosofia com os sábios que visitavam sua casa. Escreveu um dos primeiros livros completos de cálculo, claro e bem organizado, para ensinar os jovens.",
  historia: [
    ["A mais velha de 21", "O pai, rico comerciante de seda, teve 21 filhos em três casamentos. Orgulhoso, exibia a filha em reuniões, onde ela discursava em latim. Tímida, Maria detestava isso e pediu para viver mais recolhida."],
    ["O livro de 1748", "Ajudou a educar os irmãos e percebeu que faltava um bom livro. Levou anos escrevendo as Instituições Analíticas, em italiano, e não em latim, “para uso da juventude”. A Academia de Paris elogiou a obra."],
    ["Tudo pelos pobres", "O papa Bento XIV a indicou para uma cátedra em Bolonha, em 1750. Ela aceitou a honra, mas nunca foi ensinar. Depois da morte do pai, dedicou a vida e o dinheiro aos doentes e idosos. Morreu pobre, no asilo que dirigia."]
  ],
  conceitos: [
    ["A curva de Agnesi", "Um círculo, uma reta no alto e um ponto que desliza. A cada posição, marca-se um ponto da curva. Mova e veja o sino aparecer.", "versiera"],
    ["O nome trocado", "Em italiano, a curva é la versiera, termo ligado a uma corda de navio. O tradutor inglês confundiu com avversiera, “mulher do diabo”, e escreveu witch, bruxa. Até hoje, em inglês, é “a bruxa de Agnesi”."],
    ["Do simples ao difícil", "O livro começa na álgebra e vai até as equações diferenciais, com exemplos em cada passo. Reuniu, em ordem, ideias que estavam espalhadas em muitos autores e línguas."]
  ],
  fatos: [
    ["fato", "Seu livro saiu em dois volumes, em 1748 e 1749, e foi traduzido para o francês e o inglês."],
    ["fato", "A curva já tinha sido estudada por Fermat e por Guido Grandi, que lhe deu o nome."],
    ["fato", "Aos 9 anos, apresentou um discurso em latim em defesa do estudo para as mulheres. O texto era de um de seus professores; ela o passou do italiano para o latim."],
    ["tradicao", "Que resolvia problemas dormindo: levantava-se sonâmbula e deixava a resposta escrita."]
  ],
  filosofia: ["Quando é hora de parar?", "No auge da fama, Agnesi deixou a matemática para cuidar de quem precisava. Abandonou um talento ou escolheu um maior? O que se deve a um dom?"],
  galeria: ["agnesi2", "agnesi3"],
  videos: [["xsLYJKmEBAE", "Mulheres na matemática: Maria Gaetana Agnesi", "Monitoria de Matemática da EJA", "5 min"]],
  cartoes: [["Que tipo de livro Agnesi escreveu?", "Um curso completo de álgebra e cálculo, em italiano, para jovens."], ["Por que a curva se chama “bruxa” em inglês?", "Por um erro de tradução de versiera."], ["A que ela se dedicou depois da matemática?", "Ao cuidado de pobres, doentes e idosos."]],
  quiz: [["Em que língua ela escreveu seu livro?", ["Latim", "Francês", "Italiano", "Inglês"], 2, "Para que os jovens de seu país pudessem ler."],
    ["Quem a indicou para a cátedra em Bolonha?", ["O rei da França", "O papa Bento XIV", "Euler", "Napoleão"], 1, "Ele havia estudado matemática quando jovem."],
    ["A curva de Agnesi lembra…", ["um sino", "uma estrela", "um oito", "uma espiral"], 0, "Alta no meio e baixando para os dois lados."]],
  fontes: [MT("Agnesi"), { t: "MacTutor: a curva de Agnesi", u: "https://mathshistory.st-andrews.ac.uk/Curves/Witch/" }]
},
{
  id: "germain", nome: "Sophie Germain", chamada: "Assinava “Monsieur Le Blanc”", quem: "Matemática", povo: "França",
  nasc: "1776", morte: "1831", local: "Paris", hoje: "Paris, França", mapa: [48.8566, 2.3522],
  capa: "germain1", retrato: "Desenho de um busto, publicado no século XIX.",
  resumo: "Impedida de entrar na universidade, estudou por anotações emprestadas e escreveu a grandes mestres com nome de homem. Avançou no teorema de Fermat e na matemática das vibrações.",
  frase: ["Ela deve ter a mais nobre coragem, um talento extraordinário e um gênio superior.", "Gauss, carta a Sophie Germain, 1807 (em resumo)"],
  historia: [
    ["Arquimedes durante a Revolução", "Tinha 13 anos quando a Revolução Francesa a prendeu em casa. Na biblioteca do pai, leu sobre a morte de Arquimedes, distraído com um problema. Se a matemática podia absorver alguém assim, era o que ela queria."],
    ["Velas escondidas", "Os pais achavam aquilo impróprio e tiravam-lhe a luz e o aquecimento à noite. Ela se enrolava em cobertas e estudava com velas escondidas. A família acabou aceitando, e o pai a sustentou a vida toda."],
    ["O senhor Le Blanc", "A nova Escola Politécnica não aceitava mulheres. Germain conseguiu as anotações e enviou um trabalho a Lagrange com o nome de um aluno, Le Blanc. Depois fez o mesmo com Gauss, que descobriu a verdade em 1807 e a admirou ainda mais."]
  ],
  conceitos: [
    ["O desenho do som", "Areia numa placa que vibra foge das partes que mexem e se junta nas que ficam paradas. Germain buscou a equação disso e ganhou o prêmio da Academia em 1816. Mude os dois modos.", "chladni"],
    ["Primos de Germain", "Um primo p é “de Germain” quando 2p + 1 também é primo: 2, 3, 5, 11, 23… Com eles, ela avançou no teorema de Fermat para muitos expoentes de uma só vez, e não um por um."],
    ["Uma identidade útil", "a⁴ + 4b⁴ = (a² + 2b² + 2ab)(a² + 2b² − 2ab). Com ela se mostra, por exemplo, que n⁴ + 4 nunca é primo se n for maior que 1."]
  ],
  fatos: [
    ["fato", "Em 1807, temendo por Gauss durante a guerra, pediu a um general francês que cuidasse dele. Foi assim que ele soube quem era Le Blanc."],
    ["fato", "Foi a primeira mulher a ganhar um prêmio da Academia de Ciências de Paris por trabalho próprio."],
    ["fato", "Nunca teve diploma nem cargo. Morreu de câncer de mama aos 55 anos."],
    ["tradicao", "Que Gauss tenha conseguido para ela um título em Göttingen, tarde demais. É muito repetido, mas falta documento."]
  ],
  filosofia: ["O nome abre a porta?", "O mesmo texto, assinado por Le Blanc, foi lido. Assinado por Sophie, talvez não. Quanto do que julgamos nas ideias vem de quem as assina?"],
  galeria: ["germain2", "germain3"],
  videos: [["Kzkln1pqyQk", "Sophie Germain e os números primos", "GPIMEM Unesp", "5 min"]],
  cartoes: [["O que é um primo de Germain?", "Um primo p em que 2p + 1 também é primo."], ["Que nome ela usava nas cartas?", "Monsieur Le Blanc."], ["O que ela estudou nas placas com areia?", "As vibrações das superfícies elásticas."]],
  quiz: [["Qual destes é primo de Germain?", ["7", "11", "13", "17"], 1, "2 × 11 + 1 = 23, que é primo."],
    ["Quem inspirou Sophie a estudar matemática?", ["Hipátia", "A história de Arquimedes", "Seu professor", "Napoleão"], 1, "Leu sobre ele na biblioteca do pai."],
    ["Onde a areia se junta na placa que vibra?", ["Onde vibra mais", "Onde fica parado", "Sempre no centro", "Nas bordas apenas"], 1, "São as linhas nodais."]],
  fontes: [MT("Germain"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/sophie-germain/" }, { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/germain.htm" }]
},
{
  id: "gauss", nome: "Carl Friedrich Gauss", chamada: "O príncipe dos matemáticos", quem: "Matemático e astrônomo", povo: "Alemanha",
  nasc: "1777", morte: "1855", local: "Brunswick", hoje: "Braunschweig, Alemanha", mapa: [52.2689, 10.5268],
  capa: "gauss1", retrato: "Retrato de 1840, de Christian Albrecht Jensen.",
  resumo: "Filho de gente simples, foi menino-prodígio e virou referência em quase tudo: números, geometria, astronomia, estatística, magnetismo. Publicava pouco e só o que julgava perfeito.",
  frase: ["Pouco, mas maduro.", "Lema de Gauss, em latim: pauca sed matura"],
  historia: [
    ["De 1 a 100", "O professor mandou somar de 1 a 100, para dar sossego. O pequeno Gauss respondeu quase na hora: 50 pares que somam 101, total 5.050. O assistente do professor, Bartels, passou a ajudá-lo."],
    ["Dezessete lados", "Um duque pagou seus estudos. Aos 18 anos, Gauss descobriu como construir com régua e compasso um polígono de 17 lados, coisa que ninguém conseguira desde os gregos. Decidiu ali ser matemático."],
    ["O planeta perdido", "Em 1801, os astrônomos viram Ceres por poucas semanas e o perderam atrás do Sol. Gauss calculou onde ele reapareceria. Em dezembro, estava quase no ponto exato."]
  ],
  conceitos: [
    ["Que polígonos a régua e o compasso fazem?", "Triângulo, quadrado e pentágono, sim. Sete lados, não. Gauss achou a regra, ligada a primos muito especiais: 3, 5, 17, 257 e 65.537. Mude o número de lados.", "poligono"],
    ["A conta do relógio", "Se são 10 horas e passam 5, são 3. Gauss criou um sinal para isso: 15 ≡ 3 (mod 12). Essa aritmética dos restos hoje protege senhas e compras na internet."],
    ["A curva do sino", "Ao medir muitas vezes a mesma coisa, os erros pequenos são comuns e os grandes, raros. Gauss usou essa curva para lidar com medidas de astros. Ela aparece em alturas, notas e pesquisas."]
  ],
  fatos: [
    ["fato", "Em sua tese, de 1799, provou que toda equação polinomial tem solução nos números complexos. A prova tinha um detalhe a completar, e ele deu outras três ao longo da vida."],
    ["fato", "Descobriu uma geometria diferente da de Euclides, mas não publicou, por receio da reação."],
    ["fato", "O método de resolver sistemas que leva seu nome já estava nos Nove Capítulos chineses."],
    ["tradicao", "A soma de 1 a 100. Quem contou foi um amigo, depois da morte dele, e os números exatos foram acrescentados por outros."]
  ],
  filosofia: ["Guardar uma descoberta é errado?", "Quando outros publicavam novidades, Gauss às vezes dizia que já sabia. Abel e Bolyai sofreram com isso. Calar por perfeição é prudência ou é uma falta com os outros?"],
  galeria: ["gauss2", "gauss3"],
  videos: [["E1Z414J6zdg", "Gauss e a soma dos termos de uma PA", "Matemática Rio", "3 min"]],
  cartoes: [["Como somar de 1 a 100 rapidamente?", "50 pares de 101: 5.050."], ["Que polígono Gauss construiu com régua e compasso?", "O de 17 lados."], ["O que significa 15 ≡ 3 (mod 12)?", "15 e 3 deixam o mesmo resto na divisão por 12."]],
  quiz: [["Quanto é 1 + 2 + … + 20?", ["200", "210", "220", "400"], 1, "10 pares de 21."],
    ["Qual polígono regular não pode ser feito com régua e compasso?", ["5 lados", "6 lados", "7 lados", "8 lados"], 2, "7 não é um dos primos especiais."],
    ["São 9 horas. Que horas o relógio de 12 marca 20 horas depois?", ["5", "8", "17", "3"], 0, "29 deixa resto 5 na divisão por 12."]],
  fontes: [MT("Gauss"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/carl-friedrich-gauss/" }]
},
{
  id: "lobachevsky", nome: "Nikolai Lobachevsky", chamada: "Ousou mudar o espaço", quem: "Matemático", povo: "Rússia",
  nasc: "1792", morte: "1856", local: "Nizhny Novgorod", hoje: "Nizhny Novgorod, Rússia", mapa: [56.2965, 43.9361],
  capa: "lobachevsky1", retrato: "Retrato do século XIX.",
  resumo: "Por mais de dois mil anos, tentaram provar o quinto postulado de Euclides. Lobachevsky fez o contrário: supôs que ele fosse falso e viu nascer uma geometria nova, sem nenhuma contradição.",
  historia: [
    ["Kazan, à beira da Sibéria", "Perdeu o pai aos 7 anos, e a mãe levou os três filhos para Kazan. Estudou como bolsista na universidade recém-aberta. Um de seus professores foi Bartels, o mesmo que ensinara o pequeno Gauss."],
    ["Dezenove anos de reitor", "Dirigiu a universidade por 19 anos. Ergueu biblioteca, observatório e laboratórios. Quando a cólera chegou, em 1830, fechou os portões e abrigou alunos e famílias, e poucos adoeceram ali."],
    ["Morreu sem saber", "Publicou sua geometria em 1829, numa revista local. A Academia de São Petersburgo a rejeitou. Já velho, perdeu o filho e a visão, e ditou o último livro. A fama só veio depois de sua morte."]
  ],
  conceitos: [
    ["Triângulos que somam menos de 180°", "Neste disco, as “retas” são arcos, e a borda está infinitamente longe. Aumente o triângulo: quanto maior, menor a soma dos ângulos.", "hiper"],
    ["Muitas paralelas", "Em Euclides, por um ponto fora de uma reta passa uma só paralela. Na geometria de Lobachevsky, passam infinitas. Todo o resto muda a partir daí."],
    ["Qual é a geometria do mundo?", "Para ele, isso não se decide só pensando: é preciso medir. Tentou até usar estrelas. Mais tarde, Einstein descreveu a gravidade com uma geometria que também não é a de Euclides."]
  ],
  fatos: [
    ["fato", "Foi o primeiro a publicar uma geometria não euclidiana, em 1829."],
    ["fato", "O húngaro János Bolyai chegou à mesma ideia sozinho e publicou em 1832. Gauss também a conhecia, mas ficou calado."],
    ["fato", "O disco da figura é um modelo posterior, usado por Beltrami e Poincaré."],
    ["lenda", "Que tenha copiado a ideia de Gauss por meio de Bartels. Os estudos históricos não confirmam isso."]
  ],
  filosofia: ["O óbvio pode estar errado?", "Que só exista uma paralela parecia evidente a todos. O que você considera tão óbvio que nunca pensou em testar?"],
  galeria: ["lobachevsky2"],
  videos: [["LPET_HhN0VM", "O intrigante postulado das paralelas (inglês, com legendas)", "TED-Ed", "4 min"], ["i5goUkT1irw", "A história da geometria não euclidiana (em inglês)", "Extra History", "8 min"]],
  cartoes: [["O que Lobachevsky fez com o quinto postulado?", "Trocou-o pelo contrário e construiu uma geometria sem contradições."], ["Quanto somam os ângulos de um triângulo na geometria dele?", "Menos de 180°."], ["Quem publicou a mesma ideia em 1832?", "János Bolyai."]],
  quiz: [["Na geometria de Lobachevsky, quantas paralelas passam por um ponto fora da reta?", ["Nenhuma", "Uma", "Duas", "Infinitas"], 3, "Todas as que não encontram a reta."],
    ["Quanto maior o triângulo, nessa geometria, a soma dos ângulos…", ["aumenta", "diminui", "fica em 180°", "vira 360°"], 1, "Mova o controle da figura para ver."],
    ["Que cargo ele ocupou por 19 anos?", ["Prefeito", "Reitor", "Ministro", "Bispo"], 1, "Na Universidade de Kazan."]],
  fontes: [MT("Lobachevsky"), { t: "MacTutor: geometria não euclidiana", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Non-Euclidean_geometry/" }]
},
{
  id: "abel", nome: "Niels Henrik Abel", chamada: "Provou que não há fórmula", quem: "Matemático", povo: "Noruega",
  nasc: "1802", morte: "1829", local: "Finnøy, perto de Stavanger", hoje: "Noruega", mapa: [59.17, 5.83],
  capa: "abel1", retrato: "Retrato de Johan Gørbitz, de 1826, o único feito em vida.",
  resumo: "Pobre e quase desconhecido, resolveu aos 21 anos um problema de quase três séculos: não existe fórmula geral para a equação do quinto grau. Morreu aos 26, poucos dias antes de chegar a boa notícia.",
  frase: ["Estudando os mestres, e não os alunos.", "Abel, ao explicar como avançou tão depressa"],
  historia: [
    ["Um professor que acreditou", "Era um aluno comum até chegar um novo professor, Holmboe, que lhe deu Euler, Lagrange e Laplace para ler. O pai morreu em 1820, e a família ficou na miséria. Professores fizeram uma coleta para que ele continuasse."],
    ["Seis páginas", "Em 1824 imprimiu com o próprio dinheiro a prova sobre o quinto grau. Para economizar, espremeu tudo em seis páginas, quase impossíveis de entender. Mandou a Gauss, que nem chegou a abrir."],
    ["Tarde demais", "Em Paris, entregou à Academia um trabalho genial, e Cauchy o deixou de lado. Voltou sem dinheiro e com tuberculose. Em abril de 1829 ele morreu. Dois dias depois, o amigo Crelle escreveu contando que havia conseguido para ele um cargo em Berlim."]
  ],
  conceitos: [
    ["Há solução, mas não há fórmula", "A curva y = x⁵ − 5x + c corta o eixo, então a equação tem solução. O que Abel provou é que nenhuma fórmula com raízes serve para todas as do quinto grau. Mude o c.", "quinta"],
    ["Provar um “não”", "Procurar e não achar não prova nada. Abel mostrou que qualquer fórmula possível levaria a uma contradição. É uma das primeiras grandes provas de impossibilidade da matemática."],
    ["A ordem não importa", "Quando a ∗ b = b ∗ a, dizemos que a operação é comutativa. Os grupos com essa propriedade se chamam abelianos, em homenagem a ele."]
  ],
  fatos: [
    ["fato", "Paolo Ruffini já havia publicado uma prova em 1799, mas com uma falha. O resultado se chama teorema de Abel-Ruffini."],
    ["fato", "O trabalho esquecido em Paris foi reencontrado e publicado em 1841."],
    ["fato", "Desde 2003, a Noruega entrega o Prêmio Abel, um dos maiores da matemática."],
    ["fato", "O folheto que mandou a Gauss foi achado ainda fechado, depois da morte de Gauss."]
  ],
  filosofia: ["Saber que é impossível ajuda?", "Durante séculos, gente brilhante gastou a vida atrás de uma fórmula que não existe. Descobrir um limite é uma derrota ou uma forma de liberdade?"],
  galeria: ["abel3", "abel2"],
  videos: [["ycXeTYR5SFg", "Prêmio Abel: a história (inglês)", "The Abel Prize", "3 min"]],
  cartoes: [["O que Abel provou sobre o quinto grau?", "Que não existe fórmula geral com radicais."], ["O que é um grupo abeliano?", "Um grupo em que a ordem da operação não muda o resultado."], ["Com que idade Abel morreu?", "Aos 26 anos, de tuberculose."]],
  quiz: [["Até que grau existe fórmula geral com raízes?", ["2", "3", "4", "5"], 2, "Ferrari resolveu o 4; Abel provou que no 5 não há."],
    ["Qual operação não é comutativa?", ["Soma", "Multiplicação de números", "Subtração", "Nenhuma"], 2, "5 − 3 é diferente de 3 − 5."],
    ["Por que a primeira prova saiu tão curta?", ["Preguiça", "Para economizar na impressão", "Exigência de Gauss", "Era um resumo de aula"], 1, "Ele mesmo pagou as seis páginas."]],
  fontes: [MT("Abel"), { t: "Prêmio Abel: Niels Henrik Abel (em inglês)", u: "https://abelprize.no/page/about-niels-henrik-abel" }]
},
{
  id: "galois", nome: "Évariste Galois", chamada: "Uma teoria antes dos 21", quem: "Matemático", povo: "França",
  nasc: "1811", morte: "1832", local: "Bourg-la-Reine", hoje: "perto de Paris, França", mapa: [48.7794, 2.3158],
  capa: "galois1", retrato: "Desenho de Galois por volta dos 15 anos.",
  resumo: "Reprovado duas vezes na escola dos sonhos, preso por política, morto num duelo aos 20 anos. Deixou poucas páginas, e nelas uma das ideias mais fortes da matemática: estudar a simetria.",
  frase: ["Não tenho tempo.", "Galois, anotação à margem de um manuscrito, na véspera do duelo"],
  historia: [
    ["Um aluno difícil", "Só descobriu a matemática aos 15 anos e largou o resto. Foi reprovado duas vezes na Escola Politécnica. A segunda vez, poucas semanas depois do suicídio do pai, prefeito perseguido por adversários."],
    ["Textos perdidos", "Enviou seu trabalho à Academia de Paris. Uma versão ficou com Cauchy. Outra foi para Fourier, que morreu, e o texto sumiu. A terceira, Poisson devolveu dizendo que não dava para entender."],
    ["A última noite", "Republicano ardente, foi expulso da escola e preso. Solto em 1832, foi desafiado para um duelo por razões que ainda se discutem. Passou a noite escrevendo ao amigo Chevalier. Ferido na barriga, morreu no dia seguinte, 31 de maio."]
  ],
  conceitos: [
    ["As simetrias de um triângulo", "Gire e reflita. O triângulo continua no lugar, mas os vértices trocam. Há exatamente seis arrumações possíveis: elas formam um grupo.", "simetria"],
    ["Embaralhar as raízes", "Galois olhou para as trocas possíveis entre as soluções de uma equação. Se o grupo dessas trocas pode ser desmontado em pedaços simples, há fórmula. Se não pode, não há."],
    ["A chave de muitas portas", "A mesma teoria explica por que não se dobra o cubo nem se divide todo ângulo em três com régua e compasso. Problemas gregos, resolvidos por um rapaz de 20 anos."]
  ],
  fatos: [
    ["fato", "Usou a palavra “grupo” no sentido matemático."],
    ["fato", "Seus trabalhos só foram publicados em 1846, por Liouville."],
    ["fato", "O teorema que diz quais equações têm fórmula já estava pronto antes da última noite."],
    ["lenda", "Que tenha criado toda a teoria na véspera do duelo. Naquela noite ele revisou e resumiu o que já tinha feito."]
  ],
  filosofia: ["O que é a simetria?", "Um rosto, uma flor, uma equação. Simetria é poder mexer em algo e ele continuar igual. O que em você permanece igual, mesmo depois de tantas mudanças?"],
  galeria: ["galois2", "galois3"],
  videos: [["dxbQFG2g3Qc", "Galois, o adolescente que revolucionou a matemática", "Verve Científica", "4 min"]],
  cartoes: [["Quantas simetrias tem um triângulo equilátero?", "Seis: três giros (contando o de 0°) e três reflexões."], ["O que a teoria de Galois decide?", "Se uma equação pode ser resolvida com radicais."], ["Com que idade Galois morreu?", "Aos 20 anos, depois de um duelo."]],
  quiz: [["Quantas simetrias tem um quadrado?", ["4", "6", "8", "12"], 2, "Quatro giros e quatro reflexões."],
    ["Quem publicou os textos de Galois em 1846?", ["Cauchy", "Liouville", "Poisson", "Gauss"], 1, "Catorze anos depois da morte dele."],
    ["O que Poisson disse do trabalho?", ["Que era genial", "Que não dava para entender", "Que era copiado", "Nada"], 1, "Pediu explicações mais claras."]],
  fontes: [MT("Galois"), { t: "MacTutor: o desenvolvimento da teoria dos grupos", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Development_group_theory/" }]
},
{
  id: "lovelace", nome: "Ada Lovelace", chamada: "Programou antes do computador", quem: "Matemática", povo: "Inglaterra",
  nasc: "1815", morte: "1852", local: "Londres", hoje: "Londres, Reino Unido", mapa: [51.5074, -0.1278],
  capa: "lovelace1", retrato: "Aquarela atribuída a Alfred Edward Chalon, de cerca de 1840.",
  resumo: "Filha do poeta Byron, uniu imaginação e matemática. Em 1843, publicou o passo a passo de um cálculo para uma máquina que nunca chegou a ser construída. Muitos o consideram o primeiro programa de computador.",
  frase: ["A Máquina Analítica tece padrões algébricos, assim como o tear tece flores e folhas.", "Ada Lovelace, Notas, 1843"],
  historia: [
    ["Longe da poesia", "Os pais se separaram um mês depois de seu nascimento, e ela nunca mais viu o pai. A mãe encheu seus dias de matemática para que não virasse poeta como ele. Ada chamou o que fazia de “ciência poética”."],
    ["O encontro com Babbage", "Aos 17 anos conheceu Charles Babbage e sua máquina de calcular. Entendeu logo a beleza daquilo. Contou com a amizade e as lições de Mary Somerville e de Augustus De Morgan."],
    ["Notas maiores que o texto", "Traduziu um artigo do italiano Menabrea sobre a Máquina Analítica e acrescentou notas próprias, três vezes mais longas. Assinou só com as iniciais: A.A.L. Morreu de câncer, aos 36 anos."]
  ],
  conceitos: [
    ["Um programa, passo a passo", "Um programa é uma lista de ordens simples com memória e repetição. Este soma 1 + 2 + 3 + 4 + 5. Avance e acompanhe o que a máquina guarda.", "programa"],
    ["Além dos números", "Ada percebeu que, se notas musicais ou letras fossem representadas por números, a máquina poderia trabalhar com elas também. Era a ideia do computador de hoje, cem anos antes."],
    ["A Nota G", "Sua última nota descreve, linha por linha, como calcular os números de Bernoulli. Tem variáveis, repetições e até um pequeno erro: talvez o primeiro “bug” da história."]
  ],
  fatos: [
    ["fato", "As Notas saíram em 1843."],
    ["fato", "A linguagem de programação Ada, dos anos 1980, foi batizada em sua homenagem."],
    ["fato", "Sepultaram-na ao lado do pai, como ela pediu."],
    ["tradicao", "Ser “a primeira programadora”. Muitos concordam. Outros lembram que Babbage já tinha escrito sequências de cálculo antes, sem publicar."]
  ],
  filosofia: ["Uma máquina pode criar?", "Ada escreveu que a máquina não tem pretensão de originar nada: só faz o que sabemos ordenar. Turing discutiu essa frase cem anos depois. E hoje, com a inteligência artificial, ela ainda vale?"],
  galeria: ["lovelace2", "lovelace3"],
  videos: [["rVDUzkWh1Ow", "Ada Lovelace, a primeira programadora", "ClickCiência UFSCar", "2 min"]],
  cartoes: [["O que Ada Lovelace publicou em 1843?", "Notas sobre a Máquina Analítica, com um programa completo."], ["O que o programa da Nota G calculava?", "Os números de Bernoulli."], ["Quem projetou a Máquina Analítica?", "Charles Babbage."]],
  quiz: [["Quem era o pai de Ada?", ["Babbage", "O poeta Byron", "De Morgan", "Newton"], 1, "Ela não teve lembrança dele."],
    ["O que Ada viu de novo na máquina?", ["Que era barata", "Que poderia lidar com mais do que números", "Que voaria", "Que pensaria sozinha"], 1, "Música, por exemplo, se fosse codificada."],
    ["Uma máquina soma 1, depois 2, depois 3, guardando o total. Quanto ela guarda no fim?", ["3", "5", "6", "123"], 2, "1 + 2 + 3 = 6."]],
  fontes: [MT("Lovelace"), { t: "Computer History Museum: Ada Lovelace (em inglês)", u: "https://www.computerhistory.org/babbage/adalovelace/" }, { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/love.htm" }]
},
{
  id: "riemann", nome: "Bernhard Riemann", chamada: "Curvou o espaço e ouviu os primos", quem: "Matemático", povo: "Alemanha",
  nasc: "1826", morte: "1866", local: "Breselenz, em Hanôver", hoje: "Breselenz, Alemanha", mapa: [53.0156, 11.0],
  capa: "riemann1", retrato: "Gravura do século XIX.",
  resumo: "Tímido e doente, publicou pouco. Mas cada texto abriu um mundo: a geometria que Einstein usaria e uma pergunta sobre os números primos que atravessou mais de 160 anos.",
  historia: [
    ["O filho do pastor", "Era o segundo de seis irmãos, numa família pobre e unida. Leu em seis dias um livro de Legendre com cerca de 900 páginas e o devolveu sabendo tudo. Foi estudar teologia, mas pediu ao pai licença para trocar pela matemática."],
    ["A aula diante de Gauss", "Em 1854, precisava dar uma aula para se tornar professor. Dos três temas que ofereceu, Gauss escolheu o mais difícil: os fundamentos da geometria. Riemann falou quase sem fórmulas, e Gauss saiu entusiasmado, o que era raro."],
    ["Oito páginas", "Em 1859, enviou à Academia de Berlim um texto curto sobre quantos primos existem até um número. No meio, uma frase dizia que algo era “muito provável”. Foi a Hipótese de Riemann. A tuberculose o levou aos 39 anos, na Itália."]
  ],
  conceitos: [
    ["A escada dos primos", "A cada primo, a escada sobe um degrau. De perto, é irregular. De longe, segue uma curva suave. Aumente o número e compare.", "escadaprimos"],
    ["A hipótese", "Riemann ligou os primos aos pontos em que uma função, a zeta, vale zero. Supôs que todos os zeros importantes ficam numa mesma reta. Se for assim, os primos se espalham do modo mais equilibrado possível."],
    ["Espaços curvos", "Um espaço pode ter qualquer número de dimensões e curvar-se de um jeito em cada ponto. Sessenta anos depois, Einstein usou essa geometria para explicar a gravidade."]
  ],
  fatos: [
    ["fato", "A hipótese está na lista de Hilbert, de 1900, e na dos sete problemas de um milhão de dólares, de 2000."],
    ["fato", "Em novembro de 2026, o matemático Levent Alpöge, da empresa Anthropic, anunciou uma prova feita com inteligência artificial. Programas de verificação a aceitaram, e especialistas a consideram provavelmente correta."],
    ["fato", "Quando esta página foi escrita, em dezembro de 2026, ninguém dizia compreender a prova por inteiro, e o prêmio não havia sido concedido. Vale procurar notícias novas."],
    ["tradicao", "Que a governanta tenha queimado parte dos papéis dele depois de sua morte, antes que a detivessem."]
  ],
  filosofia: ["Uma prova que ninguém entende é uma prova?", "O computador confere cada passo e diz que está certo. Mas uma prova serve só para garantir a verdade, ou também para explicar por quê?"],
  galeria: ["riemann2"],
  videos: [["D2NSsQY2Oao", "A IA resolveu a Hipótese de Riemann?", "BBC News Brasil", "11 min"]],
  cartoes: [["Do que trata a Hipótese de Riemann?", "Dos zeros da função zeta, que controlam como os primos se distribuem."], ["Quem usou a geometria de Riemann na física?", "Einstein, na relatividade geral."], ["Quem ouviu a aula de Riemann em 1854 e a escolheu?", "Gauss."]],
  quiz: [["Quantos primos existem até 20?", ["6", "7", "8", "9"], 2, "2, 3, 5, 7, 11, 13, 17 e 19."],
    ["À medida que os números crescem, os primos ficam…", ["mais frequentes", "mais raros, mas nunca acabam", "iguais", "impossíveis"], 1, "Euclides já sabia que não acabam."],
    ["Em que ano Riemann escreveu sua hipótese?", ["1800", "1859", "1900", "2000"], 1, "Num texto de poucas páginas."]],
  fontes: [MT("Riemann"), { t: "Instituto Clay: a Hipótese de Riemann", u: "https://www.claymath.org/millennium/riemann-hypothesis/" }, { t: "ScienceDaily, dezembro de 2026: a prova feita com IA", u: "https://www.sciencedaily.com/releases/2026/12/261220235615.htm" }]
},
{
  id: "cantor", nome: "Georg Cantor", chamada: "Mostrou que há infinitos maiores", quem: "Matemático", povo: "Alemanha",
  nasc: "1845", morte: "1918", local: "São Petersburgo", hoje: "São Petersburgo, Rússia", mapa: [59.9343, 30.3351],
  capa: "cantor1", retrato: "Fotografia de Cantor já maduro.",
  resumo: "Fez uma pergunta que parecia absurda: um infinito pode ser maior que outro? A resposta é sim. A teoria dos conjuntos nasceu daí, e com ela a base da matemática de hoje.",
  frase: ["Vejo, mas não acredito.", "Cantor, carta a Dedekind, 1877"],
  historia: [
    ["Uma vida em Halle", "Nasceu na Rússia e foi para a Alemanha aos 11 anos. Passou a carreira na universidade de Halle, sonhando com Berlim, que nunca o chamou. O antigo professor Kronecker combatia suas ideias."],
    ["Oposição e doença", "A partir de 1884, sofreu crises de depressão e foi internado várias vezes. Já se culpou a perseguição de Kronecker, mas hoje se pensa numa doença que viria de qualquer modo."],
    ["O paraíso", "Aos poucos, os jovens aderiram. Hilbert declarou: “Ninguém nos expulsará do paraíso que Cantor criou para nós”. Cantor morreu num sanatório, em 1918, em plena guerra."]
  ],
  conceitos: [
    ["O número que falta na lista", "Suponha uma lista com todos os números entre 0 e 1. Pegue o primeiro algarismo do primeiro, o segundo do segundo… e troque cada um. O número novo não está na lista!", "cantord"],
    ["Contar por pares", "Há tantos números pares quanto naturais: 1 com 2, 2 com 4, 3 com 6… Nada sobra. Até as frações podem ser postas em fila. Esse é o infinito “contável”."],
    ["Um infinito maior", "Os números reais não cabem em fila nenhuma: são mais numerosos que os naturais. Existe algum infinito entre os dois? Essa é a hipótese do contínuo. Provou-se que as regras usuais não bastam para decidir."]
  ],
  fatos: [
    ["fato", "Provou em 1873 que os reais não podem ser contados. O argumento da diagonal é de 1891."],
    ["fato", "Provou que um segmento tem tantos pontos quanto um quadrado inteiro. Foi aí que escreveu “vejo, mas não acredito”."],
    ["fato", "Dedekind contribuiu nas cartas, e Cantor nem sempre lhe deu o crédito."],
    ["lenda", "Que o estudo do infinito o tenha enlouquecido."]
  ],
  filosofia: ["O infinito existe?", "Aristóteles aceitava só o infinito que nunca termina, não o infinito pronto. Cantor tratou o infinito como coisa acabada, que se mede e compara. Descobriu algo real ou inventou um belo jogo?"],
  galeria: ["cantor2", "cantor3"],
  videos: [["YXt8QzTNLcw", "Os infinitos de Cantor", "M3 Matemática Multimídia", "14 min"]],
  cartoes: [["O que Cantor provou sobre os números reais?", "Que não podem ser postos em lista: são um infinito maior que o dos naturais."], ["Há mais naturais do que pares?", "Não. Dá para fazer pares um a um, sem sobra."], ["O que é a hipótese do contínuo?", "Que não há infinito entre o dos naturais e o dos reais."]],
  quiz: [["Qual conjunto é “maior” que o dos naturais?", ["Pares", "Inteiros", "Frações", "Reais"], 3, "Os três primeiros podem ser listados."],
    ["No emparelhamento n com 2n, qual é o par do 7?", ["7", "9", "14", "49"], 2, "2 × 7."],
    ["Quem defendeu o “paraíso” de Cantor?", ["Kronecker", "Hilbert", "Gauss", "Riemann"], 1, "Kronecker foi o grande adversário."]],
  fontes: [MT("Cantor"), { t: "MacTutor: o infinito", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Infinity/" }]
},
{
  id: "kovalevskaya", nome: "Sofia Kovalevskaya", chamada: "A menina do papel de parede", quem: "Matemática e escritora", povo: "Rússia",
  nasc: "1850", morte: "1891", local: "Moscou", hoje: "Moscou, Rússia", mapa: [55.7558, 37.6173],
  capa: "kovalevskaya1", retrato: "Fotografia de Sofia Kovalevskaya.",
  resumo: "Aprendeu cálculo numa parede, casou-se para poder viajar e estudar, e tornou-se a primeira mulher da Europa moderna com doutorado em matemática. Também escreveu romances.",
  frase: ["É impossível ser matemático sem ter alma de poeta.", "Sofia Kovalevskaya, em carta"],
  historia: [
    ["Lições na parede", "Faltou papel de parede para o quarto das crianças, e usaram folhas de um curso de cálculo do tempo de estudante do pai. Aos 11 anos, Sofia passava horas tentando decifrar aqueles sinais."],
    ["Casamento de papel", "Na Rússia, mulheres não podiam entrar na universidade nem viajar sem licença do pai ou do marido. Aos 18, casou-se por acordo com Vladimir Kovalevsky para ir à Alemanha. Em Berlim, Weierstrass lhe deu aulas particulares por quatro anos."],
    ["Estocolmo", "Mesmo com doutorado, passou anos sem emprego. Em 1884, Mittag-Leffler a levou para a Suécia, onde se tornou professora titular em 1889. Morreu dois anos depois, de pneumonia, aos 41 anos."]
  ],
  conceitos: [
    ["O pião que se entende", "Só três tipos de corpo girando têm solução completa. Euler e Lagrange acharam os dois primeiros. Sofia achou o terceiro. Aqui, um pião simples, do tipo de Lagrange: mova o tempo.", "piao"],
    ["Equações que descrevem mudanças", "Calor, ondas e ventos são descritos por equações com várias variáveis ao mesmo tempo. O teorema de Cauchy-Kovalevskaya diz quando elas têm uma única solução."],
    ["Os anéis de Saturno", "Um de seus três trabalhos de doutorado estudava a forma dos anéis. Qualquer um dos três, disse Weierstrass, já bastaria para o título."]
  ],
  fatos: [
    ["fato", "Recebeu o doutorado em Göttingen, em 1874, com louvor e sem ter frequentado aulas ali."],
    ["fato", "Em 1888, ganhou o prêmio Bordin da Academia de Paris. O trabalho era tão bom que aumentaram o valor."],
    ["fato", "Escreveu memórias, um romance e uma peça de teatro."],
    ["tradicao", "Que o papel de parede tenha sido decisivo. É ela mesma quem conta, em suas lembranças de infância."]
  ],
  filosofia: ["O matemático precisa de imaginação?", "Para ela, o poeta e o matemático fazem o mesmo: ver o que os outros não veem, e ver mais fundo. Você concorda? O que há de poesia numa demonstração?"],
  galeria: ["kovalevskaya2", "kovalevskaya3"],
  videos: [["VVzTYSh2FhE", "Mulheres na matemática: Sofia Kovalevskaya", "Monitoria de Matemática da EJA", "6 min"]],
  cartoes: [["O que havia no papel de parede de Sofia?", "Lições de cálculo de Ostrogradski."], ["Quem lhe deu aulas particulares em Berlim?", "Karl Weierstrass."], ["Que movimento ela explicou?", "Um terceiro caso de rotação de um corpo sólido, o “pião de Kovalevskaya”."]],
  quiz: [["Por que ela fez um casamento de fachada?", ["Por dinheiro", "Para poder estudar fora", "Por ordem do rei", "Para ser atriz"], 1, "Sem isso, não conseguiria sair da Rússia."],
    ["Em que país ela foi professora universitária?", ["Rússia", "França", "Suécia", "Itália"], 2, "Em Estocolmo."],
    ["Além de matemática, ela foi…", ["pintora", "escritora", "médica", "cantora"], 1, "Publicou memórias e ficção."]],
  fontes: [MT("Kovalevskaya"), { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/kova.htm" }]
},
{
  id: "hilbert", nome: "David Hilbert", chamada: "Escreveu a lista do século", quem: "Matemático", povo: "Alemanha",
  nasc: "1862", morte: "1943", local: "perto de Königsberg", hoje: "Kaliningrado, Rússia", mapa: [54.7104, 20.4522],
  capa: "hilbert1", retrato: "Fotografia feita antes de 1912.",
  resumo: "Em 1900, subiu ao palco em Paris e disse quais problemas a matemática deveria enfrentar. O século XX trabalhou neles. Acreditava que toda pergunta bem feita tem resposta.",
  frase: ["Precisamos saber. Saberemos.", "Hilbert, 1930. A frase está em seu túmulo"],
  historia: [
    ["Königsberg", "Nasceu na região das sete pontes de Euler. Na universidade, ficou amigo de Minkowski. Os dois caminhavam todas as tardes discutindo matemática."],
    ["Göttingen, capital do mundo", "Em 1895, foi para Göttingen e ajudou a fazer dela o maior centro da matemática. Defendeu Emmy Noether quando a universidade recusou contratar uma mulher."],
    ["O fim de uma era", "Em 1933, os nazistas expulsaram os professores judeus. Conta-se que um ministro lhe perguntou se o instituto tinha sofrido com isso. “Sofrido? Ele não existe mais”, respondeu."]
  ],
  conceitos: [
    ["O hotel infinito", "Um hotel com infinitos quartos, todos ocupados. Chega alguém. Há vaga? Peça a cada hóspede que passe para o quarto seguinte. E se chegar um ônibus com infinitos passageiros?", "hotel"],
    ["Mesas, cadeiras e canecas", "Hilbert refez a geometria de Euclides sem depender de desenhos. O que importa não é o que é um ponto, mas as regras que ele obedece. Podíamos chamar pontos de mesas e retas de cadeiras."],
    ["Os 23 problemas", "A lista de 1900 inclui a hipótese do contínuo e a de Riemann. Alguns foram resolvidos, outros só em parte. Um deles perguntava se a aritmética pode provar que não se contradiz. Gödel deu a resposta."]
  ],
  fatos: [
    ["fato", "Publicou os Fundamentos da Geometria em 1899."],
    ["fato", "Trabalhou nas equações da relatividade geral ao mesmo tempo que Einstein, em 1915, e nunca disputou a autoria."],
    ["fato", "O hotel aparece numa aula dele, de 1924 ou 1925."],
    ["tradicao", "Sobre Emmy Noether: “Senhores, isto é uma universidade, não uma casa de banhos”."]
  ],
  filosofia: ["Toda pergunta tem resposta?", "Hilbert dizia que na matemática não há “ignorabimus”, um “nunca saberemos”. Em 1930, na mesma cidade e um dia antes desse discurso, o jovem Gödel havia anunciado algo que abalaria essa esperança."],
  galeria: ["hilbert3", "hilbert2"],
  videos: [["Uj3_KqkI9Zo", "O paradoxo do hotel infinito (inglês, com legendas)", "TED-Ed", "6 min"]],
  cartoes: [["O que Hilbert apresentou em Paris, em 1900?", "Uma lista de problemas para o século, 23 na versão publicada."], ["Como receber mais um no hotel infinito cheio?", "Cada hóspede passa do quarto n para o n + 1."], ["Que frase está no túmulo dele?", "“Precisamos saber. Saberemos.”"]],
  quiz: [["Chega um ônibus com infinitos passageiros. Para onde vai o hóspede do quarto n?", ["n + 1", "2n", "n²", "Para a rua"], 1, "Assim os quartos ímpares ficam livres."],
    ["Quantos problemas tem a lista publicada?", ["7", "10", "23", "100"], 2, "Em Paris, ele teve tempo de falar de dez."],
    ["Quem Hilbert defendeu contra a universidade?", ["Emmy Noether", "Cantor", "Gauss", "Turing"], 0, "Não queriam contratá-la por ser mulher."]],
  fontes: [MT("Hilbert"), SEP("hilbert-program", "o programa de Hilbert")]
},
{
  id: "noether", nome: "Emmy Noether", chamada: "Ligou a simetria às leis da física", quem: "Matemática", povo: "Alemanha",
  nasc: "1882", morte: "1935", local: "Erlangen", hoje: "Erlangen, Alemanha", mapa: [49.5897, 11.0078],
  capa: "noether1", retrato: "Fotografia de Emmy Noether jovem.",
  resumo: "Trabalhou anos sem salário e sem cargo. Mudou a álgebra para sempre e provou um teorema que os físicos usam todos os dias: por trás de cada lei de conservação há uma simetria.",
  frase: ["O gênio matemático criador mais importante desde que começou o ensino superior das mulheres.", "Albert Einstein, 1935, no New York Times"],
  historia: [
    ["Ouvinte na sala", "Filha de matemático, preparou-se para ensinar línguas. Depois quis a matemática, mas mulheres só podiam assistir às aulas com licença do professor. Quando a regra mudou, matriculou-se, e fez o doutorado em 1907."],
    ["Com o nome de Hilbert na porta", "Hilbert e Klein a chamaram a Göttingen em 1915. A faculdade não aceitou uma mulher docente. Durante anos, suas aulas foram anunciadas no nome de Hilbert, e ela não recebia nada."],
    ["O exílio", "Em 1933, foi demitida pelos nazistas por ser judia. Continuou reunindo alunos em casa e depois foi para o Bryn Mawr College, nos Estados Unidos. Morreu em 1935, após uma cirurgia, aos 53 anos."]
  ],
  conceitos: [
    ["O que não muda", "As leis da física são as mesmas hoje e amanhã. Desse fato nasce a conservação da energia. No pêndulo, a energia troca de forma, mas o total fica igual. Mova o tempo.", "energia"],
    ["Uma simetria, uma lei", "Se a física não depende do lugar, conserva-se o movimento linear. Se não depende da direção, conserva-se a rotação. É por isso que a bailarina gira mais rápido ao fechar os braços."],
    ["Pensar em estruturas", "Em vez de contas, Noether olhava para as regras que os objetos obedecem. Números, polinômios e simetrias passaram a ser estudados juntos. Os anéis noetherianos levam seu nome."]
  ],
  fatos: [
    ["fato", "Publicou o teorema das simetrias em 1918. Einstein o elogiou em carta a Hilbert."],
    ["fato", "Seus alunos, chamados “os meninos de Noether”, espalharam a nova álgebra pelo mundo."],
    ["fato", "Dava conselhos e ideias de graça e deixava outros publicarem."],
    ["tradicao", "Que, durante uma aula agitada, os grampos do cabelo caíam e ela nem percebia. Alunos contavam isso com carinho."]
  ],
  filosofia: ["O essencial é o que permanece?", "Noether procurava o que continua igual quando tudo o mais muda. A filosofia grega fazia a mesma pergunta. O que permanece quando trocamos de lugar, de tempo, de ponto de vista?"],
  galeria: ["noether2", "noether3"],
  videos: [["hHL2iM72ajQ", "Mulheres na matemática: uma breve história de Emmy Noether", "Universo Narrado", "10 min"]],
  cartoes: [["O que diz o teorema de Noether?", "A cada simetria contínua da física corresponde uma lei de conservação."], ["Que simetria está ligada à conservação da energia?", "As leis não mudam com o tempo."], ["Em nome de quem as aulas dela eram anunciadas?", "De Hilbert."]],
  quiz: [["Se as leis não dependem do lugar, o que se conserva?", ["A massa", "O movimento linear", "A cor", "A temperatura"], 1, "É a chamada quantidade de movimento."],
    ["No pêndulo, onde a energia de movimento é maior?", ["No ponto mais alto", "No ponto mais baixo", "É sempre igual", "Nos dois extremos"], 1, "Embaixo, ele passa mais rápido."],
    ["Por que ela foi demitida em 1933?", ["Por faltas", "Por ser judia, sob o nazismo", "Por aposentadoria", "Por escolha própria"], 1, "Muitos colegas tiveram o mesmo destino."]],
  fontes: [MT("Noether_Emmy"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/emmy-noether/" }, { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/noether.htm" }]
},
{
  id: "ramanujan", nome: "Srinivasa Ramanujan", chamada: "O homem que sonhava fórmulas", quem: "Matemático", povo: "Índia",
  nasc: "1887", morte: "1920", local: "Erode, em Tamil Nadu", hoje: "Erode, Índia", mapa: [11.341, 77.7172],
  capa: "ramanujan1", retrato: "Fotografia tirada na Inglaterra.",
  resumo: "Sem diploma, com um livro velho e um caderno, descobriu sozinho milhares de resultados. Uma carta a um professor de Cambridge mudou sua vida, e a matemática.",
  frase: ["Deviam ser verdadeiras, porque, se não fossem, ninguém teria imaginação para inventá-las.", "G. H. Hardy, sobre as fórmulas da primeira carta"],
  historia: [
    ["Um livro só", "Na escola, encontrou um livro com milhares de resultados e quase nenhuma explicação. Refez tudo por conta própria. Perdeu a bolsa da faculdade porque só estudava matemática. Trabalhou como escriturário no porto de Madras."],
    ["A carta a Hardy", "Em janeiro de 1913, escreveu a G. H. Hardy, em Cambridge, com páginas de fórmulas sem prova. Outros professores haviam ignorado cartas assim. Hardy passou a noite com elas e o convidou."],
    ["Frio e saudade", "Chegou em 1914. Vegetariano rigoroso, em plena guerra e no frio, adoeceu. Foi eleito para a Royal Society em 1918. Voltou à Índia em 1919 e morreu no ano seguinte, aos 32 anos, ainda escrevendo."]
  ],
  conceitos: [
    ["De quantas formas somar?", "O 4 pode ser 4, 3+1, 2+2, 2+1+1 ou 1+1+1+1: são 5 partições. Parece simples, mas cresce depressa. Com Hardy, ele achou uma fórmula para contar. Mude o número.", "particoes"],
    ["O número do táxi", "Hardy comentou que seu táxi tinha um número sem graça: 1729. “Não”, disse Ramanujan, “é o menor que se escreve como soma de dois cubos de dois modos”: 1³ + 12³ e 9³ + 10³."],
    ["π a galope", "Deixou somas para o π tão rápidas que cada parcela dá cerca de oito casas novas. Computadores bateram recordes com fórmulas dessa família."]
  ],
  fatos: [
    ["fato", "Deixou cadernos com milhares de resultados. A grande maioria está correta."],
    ["fato", "Um “caderno perdido” do último ano foi reencontrado em 1976, em Cambridge."],
    ["fato", "O dia do seu nascimento, 22 de dezembro, é o Dia Nacional da Matemática na Índia."],
    ["tradicao", "Dizia que a deusa Namagiri lhe mostrava fórmulas em sonhos."]
  ],
  filosofia: ["De onde vêm as ideias?", "Hardy pedia provas; Ramanujan trazia visões. Um via a matemática como construção, o outro como revelação. Você já soube uma resposta antes de saber explicá-la?"],
  galeria: ["ramanujan2", "ramanujan3"],
  videos: [["RMB8s27Rjeo", "Quem foi Ramanujan?", "Toda a Matemática", "14 min"]],
  cartoes: [["O que há de especial em 1729?", "É o menor número que é soma de dois cubos positivos de dois modos."], ["Quantas partições tem o número 4?", "Cinco."], ["Quem reconheceu o talento de Ramanujan?", "G. H. Hardy, de Cambridge."]],
  quiz: [["Quantas partições tem o número 5?", ["5", "6", "7", "8"], 2, "5, 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1 e 1+1+1+1+1."],
    ["Quanto é 9³ + 10³?", ["1.729", "1.927", "1.900", "2.710"], 0, "729 + 1.000."],
    ["Onde ele trabalhava quando escreveu a Hardy?", ["Num templo", "No porto de Madras", "Numa escola", "No correio"], 1, "Era escriturário nas contas do porto."]],
  fontes: [MT("Ramanujan"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/srinivasa-ramanujan/" }]
},
{
  id: "godel", nome: "Kurt Gödel", chamada: "Achou os limites da prova", quem: "Lógico e matemático", povo: "Áustria",
  nasc: "1906", morte: "1978", local: "Brünn, no Império Austro-Húngaro", hoje: "Brno, Tchéquia", mapa: [49.1951, 16.6068],
  capa: "godel1", retrato: "Fotografia de Gödel como estudante, em 1925.",
  resumo: "Aos 25 anos, provou que a matemática nunca caberá inteira numa lista de regras: sempre haverá verdades que as regras não alcançam. É um dos resultados mais profundos já obtidos.",
  historia: [
    ["O senhor Por Quê", "Quando criança, a família o apelidou assim, de tanto que perguntava. Em Viena, frequentou reuniões de filósofos e ouvia mais do que falava. Raramente concordava com eles."],
    ["1931", "Publicou os teoremas da incompletude um ano depois do doutorado. Von Neumann, na plateia do primeiro anúncio, foi dos poucos que entenderam na hora."],
    ["Caminhadas com Einstein", "Fugiu da guerra em 1940, pela Sibéria e pelo Pacífico, e foi para Princeton. Ele e Einstein voltavam a pé para casa todos os dias, conversando. No fim da vida, com medo de ser envenenado, só comia o que a esposa Adele provava. Quando ela adoeceu, deixou de comer."]
  ],
  conceitos: [
    ["A frase que fala de si", "“Esta frase não pode ser provada.” Suponha que ela é falsa e veja o que acontece. Suponha que é verdadeira. Gödel escreveu algo assim só com números.", "frase"],
    ["Números que falam", "Deu um número a cada sinal, a cada fórmula e a cada prova. Assim, falar de provas virou falar de números, e a aritmética passou a poder falar de si mesma. Um texto guardado em números: a ideia está em todo computador."],
    ["O segundo teorema", "Um sistema com aritmética, se não tiver contradições, não consegue provar isso usando só as próprias regras. Era exatamente o que Hilbert esperava conseguir."]
  ],
  fatos: [
    ["fato", "O teorema vale para sistemas com regras claras, sem contradição e que contenham a aritmética. Não vale para tudo."],
    ["fato", "Mostrou que não se pode refutar a hipótese do contínuo com as regras usuais. Paul Cohen mostrou, em 1963, que também não se pode prová-la."],
    ["fato", "Encontrou uma solução para as equações de Einstein em que seria possível viajar ao passado."],
    ["tradicao", "Na entrevista para virar cidadão americano, quis mostrar ao juiz uma falha na Constituição. Einstein e outro amigo tiveram de acalmá-lo."]
  ],
  filosofia: ["Verdadeiro é o mesmo que provado?", "Gödel separou as duas coisas: há verdades que certas regras não provam. Isso prova que a mente supera a máquina? Ele pensava que talvez sim. Muitos discordam."],
  galeria: ["godel2"],
  videos: [["I4pQbo5MQOs", "O paradoxo no coração da matemática (inglês, com legendas)", "TED-Ed", "5 min"]],
  cartoes: [["O que diz o primeiro teorema de Gödel?", "Num sistema coerente que contenha a aritmética, há afirmações que não se provam nem se refutam."], ["Que esperança de Hilbert ele abalou?", "Provar, com as próprias regras, que a matemática não se contradiz."], ["Quem era seu grande amigo em Princeton?", "Albert Einstein."]],
  quiz: [["Se a frase “não posso ser provada” fosse falsa, ela…", ["poderia ser provada", "seria um número", "desapareceria", "seria uma pergunta"], 0, "E teríamos provado algo falso: contradição."],
    ["O teorema de Gödel vale para…", ["qualquer assunto", "sistemas coerentes que contêm a aritmética", "só a geometria", "a política"], 1, "É comum citá-lo fora de contexto."],
    ["Como a família o chamava em criança?", ["Pequeno Einstein", "Senhor Por Quê", "Professor", "Mudo"], 1, "Perguntava sobre tudo."]],
  fontes: [MT("Godel"), SEP("goedel-incompleteness", "os teoremas da incompletude")]
},
{
  id: "turing", nome: "Alan Turing", chamada: "Imaginou o computador", quem: "Matemático e criptógrafo", povo: "Inglaterra",
  nasc: "1912", morte: "1954", local: "Londres", hoje: "Londres, Reino Unido", mapa: [51.5074, -0.1278],
  capa: "turing1", retrato: "Fotografia do estúdio Elliott & Fry.",
  resumo: "Para responder a uma pergunta de Hilbert, inventou no papel uma máquina capaz de fazer qualquer cálculo. Pouco mais de dez anos depois, ela existia de verdade. Na guerra, ajudou a decifrar os códigos nazistas.",
  frase: ["Só conseguimos ver um pouco à frente, mas já vemos ali muita coisa que precisa ser feita.", "Turing, última frase de Máquinas de Computar e Inteligência, 1950"],
  historia: [
    ["Um amigo", "Na escola, era desajeitado e genial. Fez um grande amigo, Christopher Morcom, com quem falava de ciência. Christopher morreu em 1930, e a pergunta sobre onde fica a mente ficou com Turing para sempre."],
    ["Bletchley Park", "Durante a guerra, chefiou o grupo que lia as mensagens da marinha alemã, cifradas pela máquina Enigma. Partindo de um trabalho dos poloneses, projetou a Bombe, que testava as combinações. Tudo ficou em segredo por cerca de 30 anos."],
    ["Uma injustiça", "Em 1952, foi condenado por ser homossexual, o que era crime no país. Para não ser preso, aceitou um tratamento com hormônios. Morreu em 1954, envenenado por cianeto, aos 41 anos. O governo pediu desculpas em 2009, e a rainha lhe deu o perdão em 2013."]
  ],
  conceitos: [
    ["A máquina de papel", "Uma fita com casas, uma cabeça que lê, escreve e anda, e uma tabela de regras. Só isso basta para qualquer cálculo. Esta soma 1 a um número binário. Avance passo a passo.", "maquina"],
    ["O que nenhum programa faz", "Existe um programa que examine qualquer outro e diga se ele vai parar um dia? Turing provou que não. É parente da diagonal de Cantor e do teorema de Gödel."],
    ["O jogo da imitação", "Se, conversando por escrito, você não sabe se fala com uma pessoa ou com uma máquina, faz sentido dizer que ela pensa? É o teste de Turing, de 1950."]
  ],
  fatos: [
    ["fato", "O artigo de 1936 descreve a máquina universal, capaz de imitar todas as outras: um computador com programas."],
    ["fato", "Em 1952, explicou com equações como surgem manchas e listras nos animais."],
    ["fato", "Era ótimo corredor de longa distância. Seu tempo na maratona ficou perto do nível olímpico da época."],
    ["tradicao", "A maçã envenenada ao lado da cama. Havia uma maçã mordida, mas ela nunca foi examinada. A versão oficial foi suicídio; alguns pensam em acidente."],
    ["lenda", "Que o símbolo da Apple seja uma homenagem a ele. O criador do desenho negou."]
  ],
  filosofia: ["O que é pensar?", "Turing trocou “a máquina pensa?” por “consigo distinguir?”. Resolveu a questão ou fugiu dela? E fica a pergunta de sempre: o que há em nós que calcula, imagina e se admira?"],
  galeria: ["turing2", "turing3"],
  videos: [["wFvLFGNLvbU", "Alan Turing, o pai da computação moderna", "Verve Científica", "3 min"]],
  cartoes: [["O que é uma máquina de Turing?", "Um modelo de cálculo com fita, cabeça de leitura e tabela de regras."], ["Que máquina alemã ele ajudou a decifrar?", "A Enigma."], ["O que é o problema da parada?", "Decidir se um programa vai parar. Nenhum programa resolve isso para todos os casos."]],
  quiz: [["Em binário, quanto é 111 + 1?", ["112", "1000", "110", "1111"], 1, "7 + 1 = 8, que se escreve 1000."],
    ["De quem era a pergunta que levou à máquina de Turing?", ["De Hilbert", "De Euler", "De Newton", "De Ada Lovelace"], 0, "Existe um método para decidir se qualquer afirmação é provável?"],
    ["No jogo da imitação, o juiz tenta descobrir…", ["quem é mais rápido", "quem é a máquina", "a senha", "o vencedor"], 1, "Conversando só por escrito."]],
  fontes: [MT("Turing"), SEP("turing", "Alan Turing")]
},
{
  id: "gomesdesouza", nome: "Joaquim Gomes de Souza", chamada: "O primeiro doutor em matemática do Brasil", quem: "Matemático, médico e deputado", povo: "Brasil",
  nasc: "1829", morte: "1864", local: "Itapecuru-Mirim", hoje: "Maranhão, Brasil", mapa: [-3.4025, -44.3508],
  capa: "gomesdesouza1", retrato: "Gravura de 1873, com sua assinatura.",
  resumo: "Souzinha, como todos o chamavam, aprendeu matemática quase sozinho, num país que ainda não tinha universidade. Aos 19 anos defendeu a primeira tese de doutorado em matemática do Brasil.",
  historia: [
    ["Do Maranhão ao Rio", "Era o sétimo de nove filhos. Aos 14 anos foi mandado para a Escola Militar, mas a vida de soldado não combinava com seu corpo franzino. Passou para a Medicina. Os livros de cálculo e astronomia o conquistaram, e ele largou o curso."],
    ["Provas de uma vez só", "Em 1847 pediu algo raro: fazer os exames do curso inteiro de matemática sem ter assistido às aulas. Foi aprovado. Em 14 de outubro de 1848, defendeu a tese."],
    ["Sozinho demais", "Sem colegas de pesquisa no Brasil, levou seus trabalhos a Paris e a Londres. Em Paris, formou-se médico. Voltou eleito deputado pelo Maranhão. Perdeu a esposa e o filho, adoeceu dos pulmões e morreu em Londres, aos 35 anos."]
  ],
  conceitos: [
    ["Achar um planeta sem vê-lo", "Um astro invisível puxa outro para fora do caminho. Foi assim que se descobriu Netuno, em 1846. A tese de Souzinha estuda esse método. Mova o planeta escondido e veja o puxão.", "planeta"],
    ["Uma dúvida de matemático", "Ele perguntou: se um planeta explica o desvio, outro planeta não poderia explicar o mesmo desvio? Uma resposta que funciona é a única resposta?"],
    ["A incógnita é uma função", "Em Paris e Londres, apresentou estudos em que o desconhecido não é um número, mas uma função escondida dentro de uma integral. Hoje isso se chama equação integral."]
  ],
  fatos: [
    ["fato", "Sua tese tem 55 páginas e é considerada o começo da pesquisa matemática no Brasil."],
    ["fato", "Organizou uma antologia de poesia com 944 páginas e poemas em dezessete línguas."],
    ["fato", "A Academia de Paris formou uma comissão para julgar seus trabalhos. Não há registro de que ela tenha se reunido."],
    ["tradicao", "A fama de gênio sem igual. Depois da morte, quase todos o chamaram assim, mas um crítico de 1878 o chamou de charlatão. Hoje se reconhece o talento e também as falhas de quem trabalhou isolado."]
  ],
  filosofia: ["O talento basta?", "Souzinha tinha talento, mas não tinha com quem conversar sobre matemática. Quanto do que chamamos de gênio depende de colegas, livros e escola?"],
  galeria: [],
  videos: [["DKdETUBdyjs", "A história de Souzinha", "PIBID Matemática UFMA", "4 min"]],
  cartoes: [["Quem foi o primeiro doutor em matemática do Brasil?", "Joaquim Gomes de Souza, o Souzinha, em 1848."], ["Que descoberta inspirou a tese dele?", "A de Netuno, encontrado por cálculos antes de ser visto."], ["O que é uma equação integral?", "Uma equação em que a incógnita é uma função dentro de uma integral."]],
  quiz: [["Com que idade Souzinha defendeu a tese?", ["15", "19", "25", "35"], 1, "Nasceu em 1829 e defendeu em 1848."],
    ["Como Netuno foi encontrado?", ["Por acaso", "Pelos desvios de Urano", "Por um eclipse", "Por uma sonda"], 1, "Os cálculos disseram para onde apontar o telescópio."],
    ["Além de matemático, ele foi…", ["pintor", "deputado", "marinheiro", "padre"], 1, "Eleito pelo Maranhão."]],
  fontes: [MT("Souza_Gomes"), { t: "Wikipédia", u: "https://pt.wikipedia.org/wiki/Joaquim_Gomes_de_Sousa" }]
},
{
  id: "malbatahan", nome: "Malba Tahan", chamada: "O árabe que nasceu no Rio", quem: "Professor e escritor", povo: "Brasil",
  nasc: "1895", morte: "1974", local: "Rio de Janeiro", hoje: "Rio de Janeiro, Brasil", mapa: [-22.9068, -43.1729],
  capa: "malbatahan1", retrato: "Júlio César de Mello e Souza ainda jovem.",
  resumo: "Júlio César de Mello e Souza foi um professor carioca que inventou um escritor árabe. Com os contos de Malba Tahan e O Homem que Calculava, fez o Brasil gostar de matemática.",
  historia: [
    ["Aulas para os sapos", "Cresceu em Queluz, no interior paulista, onde a mãe dava aula na sala de casa. Criava sapos no quintal e fazia de conta que eram seus alunos. Anos depois, os amigos lhe davam sapos de louça e de madeira."],
    ["O autor que não existia", "Um jornal ignorou seus contos. Ele os pediu de volta, assinou com um nome estrangeiro inventado e foi publicado no dia seguinte. Aprendeu a lição. Estudou árabe e o Alcorão por anos e, em 1925, estreou como Malba Tahan."],
    ["O professor", "Deu aula no Colégio Pedro II, onde havia estudado. Defendia jogos, histórias e problemas da vida real, contra a decoreba. Percorreu o país formando professores e lutou contra o preconceito sofrido pelos doentes de hanseníase. Morreu no Recife, numa viagem para dar um curso."]
  ],
  conceitos: [
    ["Os 35 camelos", "Três irmãos devem dividir 35 camelos: a metade, um terço e um nono. As contas não dão certo, até alguém emprestar um camelo. Avance e descubra o truque.", "camelos"],
    ["Por que sobra?", "{1/2} + {1/3} + {1/9} = {17/18}. As partes não completam o inteiro! O que falta é a sobra que permite devolver o camelo emprestado, e ainda ganhar um."],
    ["Primeiro o encanto", "Para ele, o aluno aprende quando há história, desafio e sentido. A demonstração vem depois da curiosidade, não antes."]
  ],
  fatos: [
    ["fato", "O Dia Nacional da Matemática, 6 de maio, é o dia do nascimento dele. A lei é de 2013."],
    ["fato", "Em 1953, o nome Malba Tahan passou a constar em sua carteira de identidade."],
    ["fato", "Publicou mais de cem livros. O Homem que Calculava foi traduzido para várias línguas."],
    ["lenda", "Que Malba Tahan tenha nascido perto de Meca. A biografia falsa saía junto com os contos, e muita gente acreditou."]
  ],
  filosofia: ["Uma história pode ensinar matemática?", "Beremiz, o calculista, nunca existiu, mas as contas dele estão certas. Pode uma ficção levar a uma verdade? Que história faria você gostar de um assunto difícil?"],
  galeria: ["malbatahan2", "malbatahan3", "malbatahan4"],
  videos: [["7LzBcOUq2TE", "O árabe que nunca existiu", "Equação Secreta", "9 min"]],
  cartoes: [["Quem era Malba Tahan?", "O professor carioca Júlio César de Mello e Souza."], ["Por que 6 de maio é o Dia Nacional da Matemática?", "É o dia do nascimento dele."], ["Qual é o segredo dos 35 camelos?", "{1/2} + {1/3} + {1/9} = {17/18}: a divisão não completa o inteiro."]],
  quiz: [["Quanto é {1/2} + {1/3} + {1/9}?", ["1", "{17/18}", "{3/14}", "{19/18}"], 1, "Com denominador 18: 9 + 6 + 2 = 17."],
    ["Em que escola do Rio ele foi aluno e professor?", ["IMPA", "Colégio Pedro II", "Colégio Naval", "UERJ"], 1, "Entrou como aluno em 1909."],
    ["Que bicho ele criava em criança?", ["Gatos", "Sapos", "Camelos", "Pombos"], 1, "E lhes dava aula."]],
  fontes: [MT("Souza"), { t: "Wikipédia", u: "https://pt.wikipedia.org/wiki/J%C3%BAlio_C%C3%A9sar_de_Melo_e_Sousa" }]
},
{
  id: "marialaura", nome: "Maria Laura Leite Lopes", chamada: "Ensinou o Brasil a ensinar", quem: "Matemática e educadora", povo: "Brasil",
  nasc: "1917", morte: "2013", local: "Timbaúba", hoje: "Pernambuco, Brasil", mapa: [-7.505, -35.318],
  capa: "marialaura1", medalha: true, retrato: "Fotografia de Maria Laura.",
  resumo: "Uma das duas primeiras doutoras em matemática do Brasil. Ajudou a criar o IMPA, foi afastada pela ditadura e, na volta, dedicou-se ao que mais importava para ela: a formação dos professores.",
  historia: [
    ["Um professor em Recife", "Filha de uma professora e de um comerciante, dizia dever a vocação ao professor Luiz Freire, que também despertou Leopoldo Nachbin. A família mudou-se para o Rio em 1935, e ela se formou em matemática em 1941."],
    ["Fundar um país de ciência", "Doutorou-se em 1949 e foi dar aula de geometria no ITA, então recém-criado. Participou das articulações que deram origem ao CNPq e, em 1952, ao IMPA. Casou-se com o físico José Leite Lopes."],
    ["O exílio e a volta", "Em 1969 foi aposentada à força pelo AI-5. Viveu nos Estados Unidos e na França, e em Estrasburgo conheceu as pesquisas sobre o ensino de matemática. Voltou em 1974 com essa missão. Nos anos 1980, reintegrada à UFRJ, ajudou a criar o Projeto Fundão."]
  ],
  conceitos: [
    ["Ver a área com as mãos", "No geoplano, uma tábua com pregos e um elástico, dá para experimentar antes da fórmula. Arraste a ponta do triângulo. A forma muda. E a área?", "geoplano"],
    ["Educação matemática", "Saber matemática e saber ensiná-la são coisas diferentes. A educação matemática pesquisa como se aprende, onde se erra e que materiais ajudam."],
    ["Professor com professor", "No Projeto Fundão, da UFRJ, professores da escola e da universidade estudam juntos, criam atividades e testam em sala. O professor não recebe pronto: ele pesquisa."]
  ],
  fatos: [
    ["fato", "Ajudou a fundar, em 1976, o GEPEM, grupo pioneiro de educação matemática. Presidiu-o por oito anos."],
    ["fato", "Recebeu o título de professora emérita da UFRJ em 1996."],
    ["fato", "Ela e Marília Chaves Peixoto têm teses de 1949. Muitas fontes apontam Maria Laura como a primeira doutora em matemática do país. Outras apontam Marília."],
    ["fato", "As fontes também divergem no dia em que nasceu: janeiro ou outubro de 1917."]
  ],
  filosofia: ["Para que serve ensinar matemática?", "Maria Laura poderia ter seguido só na pesquisa, mas escolheu a sala de aula. O que muda num país quando mais gente aprende a raciocinar?"],
  galeria: [],
  videos: [["0qkqRv8hDjQ", "Mulheres na matemática: Maria Laura Mouzinho Leite Lopes", "Monitoria de Matemática da EJA", "5 min"]],
  cartoes: [["O que é o Projeto Fundão?", "Projeto da UFRJ em que professores da escola e da universidade criam e testam atividades."], ["Que instituto Maria Laura ajudou a criar em 1952?", "O IMPA."], ["Por que o triângulo do geoplano mantém a área?", "Porque a base e a altura não mudam."]],
  quiz: [["Um triângulo tem base 6 e altura 4. Qual é a área?", ["10", "12", "24", "48"], 1, "6 × 4 ÷ 2 = 12."],
    ["Por que ela deixou o Brasil em 1969?", ["Por um prêmio", "Foi afastada pela ditadura", "Para estudar física", "Por saúde"], 1, "Atingida pelo AI-5."],
    ["O que é o geoplano?", ["Um mapa", "Uma tábua com pregos e elásticos", "Um programa", "Um tipo de régua"], 1, "Serve para explorar figuras e áreas."]],
  fontes: [{ t: "Universidade Federal do Pará, no eduCAPES: Maria Laura, mulher na matemática", u: "https://educapes.capes.gov.br/bitstream/capes/917967/3/Maria%20Laura%20Mouzinho%20Leite%20Lopes.pdf" }, { t: "SBM: a história de Hipátia e de muitas outras matemáticas", u: "https://sbm.org.br/wp-content/uploads/2022/04/Livro-A-historia-de-Hipatia-e-de-muitas-outras-matematicas.pdf" }]
},
{
  id: "marilia", nome: "Marília Chaves Peixoto", chamada: "Estudou o que resiste à mudança", quem: "Matemática e engenheira", povo: "Brasil",
  nasc: "1921", morte: "1961", local: "Sant’Ana do Livramento", hoje: "Rio Grande do Sul, Brasil", mapa: [-30.8908, -55.5328],
  capa: "marilia1", retrato: "Fotografia do acervo da família.",
  resumo: "Primeira brasileira eleita para a Academia Brasileira de Ciências. Com o marido, Maurício Peixoto, ajudou a construir uma teoria que colocou o Brasil no mapa da matemática. Morreu cedo, antes de ver a obra pronta.",
  historia: [
    ["Provas junto com os meninos", "Em sua cidade, o ginásio não aceitava moças. Com a boa vontade dos padres, estudou como aluna particular e fez as provas com os rapazes. Aos 18 anos, entrou em terceiro lugar na Escola Nacional de Engenharia, no Rio."],
    ["Três amigos", "Na faculdade, estudava matemática por fora com dois colegas: Maurício Peixoto, com quem se casou em 1946, e Leopoldo Nachbin. Maurício contou que ela foi decisiva para ele se tornar matemático."],
    ["Princeton e o fim", "Deu aulas de cálculo e escreveu um livro de cálculo vetorial. Em 1957, em Princeton, trabalhou com o marido na estabilidade dos sistemas. O artigo dos dois saiu em 1959. Marília morreu em janeiro de 1961, aos 39 anos."]
  ],
  conceitos: [
    ["Mudou um pouquinho. E agora?", "As curvas mostram um movimento que se repete para sempre. Acrescente um nadinha de atrito e o desenho inteiro muda: ele não era estável. Teste o controle.", "estavel"],
    ["Estabilidade estrutural", "Um modelo nunca é exato. Se uma mudança minúscula altera todo o comportamento, não dá para confiar no desenho. Os sistemas estáveis são os que mantêm o mesmo retrato."],
    ["O teorema de Peixoto", "Diz quais movimentos sobre uma superfície são estáveis, e mostra que quase todos são. É de Maurício, que sempre destacou a parte de Marília nesse trabalho."]
  ],
  fatos: [
    ["fato", "Entrou para a Academia Brasileira de Ciências em 1951, como membro associado."],
    ["fato", "Foi ao Congresso Internacional de 1950, nos Estados Unidos, mas apareceu na lista só como acompanhante do marido."],
    ["fato", "Sua tese de 1949 valeu o doutorado. A biografia de St Andrews a chama de primeira doutora em matemática do Brasil. Outras fontes dão o título a Maria Laura, do mesmo ano."],
    ["fato", "Ensinou conjuntos a uma vizinha em Princeton, Renate Watanabe, que depois ajudou a renovar o ensino em São Paulo."]
  ],
  filosofia: ["Quem fica fora da assinatura?", "Muitas ideias nascem em conversa, em casa ou no corredor, e nem todos os nomes entram no papel. Como dar o crédito justo a quem pensou junto?"],
  galeria: [],
  videos: [["Pl_2DIjXjwU", "Mulheres na matemática: Marília Chaves", "Professor Max Branco", "2 min"]],
  cartoes: [["O que é um sistema estruturalmente estável?", "Aquele que mantém o mesmo comportamento quando sofre uma mudança bem pequena."], ["Em que instituição Marília foi a primeira brasileira eleita?", "Na Academia Brasileira de Ciências, em 1951."], ["Com quem ela publicou sobre estabilidade em 1959?", "Com o marido, Maurício Peixoto."]],
  quiz: [["Um pêndulo sem nenhum atrito é estruturalmente estável?", ["Sim", "Não: qualquer atrito muda o desenho", "Só à noite", "Só se for pesado"], 1, "As órbitas fechadas viram espirais."],
    ["Quem era o terceiro amigo do grupo de estudos?", ["Leopoldo Nachbin", "Malba Tahan", "Artur Avila", "Elon Lages Lima"], 0, "Os três entraram na faculdade em 1939."],
    ["Como ela fez o ginásio?", ["Num internato", "Como aluna particular", "No exterior", "Por correspondência"], 1, "A escola não aceitava moças."]],
  fontes: [MT("Peixoto_Marilia"), MT2("Peixoto", "Maurício Peixoto")]
},
{
  id: "nachbin", nome: "Leopoldo Nachbin", chamada: "Levou o Brasil para o mundo", quem: "Matemático", povo: "Brasil",
  nasc: "1922", morte: "1993", local: "Recife", hoje: "Pernambuco, Brasil", mapa: [-8.0476, -34.877],
  capa: "nachbin1", medalha: true, retrato: "Foto da formatura em Engenharia, em 1943, com sua assinatura.",
  resumo: "Menino pobre do Recife, amigo de infância de Clarice Lispector, tornou-se um dos primeiros matemáticos brasileiros de renome internacional. Estudou como trocar funções difíceis por outras bem simples.",
  historia: [
    ["Os dois impossíveis da turma", "O pai sumiu cedo, e a mãe o criou com muito trabalho. Na escola do Recife, ele e Clarice Lispector conversavam tanto que a professora os separou. Continuaram a conversa aos gritos, contou ela."],
    ["Pesquisa aos 19 anos", "O professor Luiz Freire viu seu talento e o mandou para o Rio. Publicou o primeiro artigo em 1941, no começo da faculdade de Engenharia. Em 1948, foi para Chicago com bolsa."],
    ["Uma cadeira negada", "Recusou um emprego em Chicago para ajudar o Brasil. Aqui, tentou o concurso para a cadeira de Análise, e uma campanha interna o barrou. Foi pesquisador do IMPA e, por anos, dividiu o tempo entre o Rio e a Universidade de Rochester."]
  ],
  conceitos: [
    ["Trocar o difícil pelo simples", "A curva dourada tem um bico, que nenhum polinômio tem. Mesmo assim, um polinômio chega tão perto quanto se quiser. Aumente o grau.", "aproxima"],
    ["Teoria da aproximação", "Calculadoras não sabem senos: usam contas de somar e multiplicar que chegam bem perto. Nachbin estudou quando isso é possível, em situações muito gerais."],
    ["Ordem e proximidade", "Em Topologia e Ordem, uniu duas ideias: estar perto e ser maior. Um exemplo é a reta: 2 está perto de 2,1 e também é menor que ele."]
  ],
  fatos: [
    ["fato", "Em 1962, foi o primeiro a receber o prêmio Moinho Santista de matemática."],
    ["fato", "No mesmo ano, foi conferencista convidado do Congresso Internacional de Matemáticos, em Estocolmo."],
    ["fato", "Editou uma coleção de livros avançados lida no mundo todo."],
    ["fato", "A Universidade de Rochester criou uma cadeira especial para ele, em 1967."]
  ],
  filosofia: ["Quase igual é suficiente?", "Uma ponte não precisa do valor exato do π. Mas quem decide que “perto” é perto o bastante? Em que situações da vida o quase não serve?"],
  galeria: [],
  videos: [["ZJAsi0Nc8OE", "Leopoldo Nachbin", "Programa de Matemática Carloman Carlos Borges", "2 min"]],
  cartoes: [["O que estuda a teoria da aproximação?", "Como trocar funções complicadas por outras simples, com erro tão pequeno quanto se queira."], ["Que escritora foi amiga de infância de Nachbin?", "Clarice Lispector."], ["Que escola de matemática do Rio teve Nachbin entre os primeiros pesquisadores?", "O IMPA."]],
  quiz: [["Quando o grau do polinômio aumenta, na figura, o erro…", ["cresce", "diminui", "fica igual", "vira zero de repente"], 1, "Chega perto, sem coincidir no bico."],
    ["Em que cidade Nachbin nasceu?", ["Recife", "Rio de Janeiro", "Maceió", "Curitiba"], 0, "Como tantos matemáticos nordestinos desta lista."],
    ["Qual número fica mais perto de {1/3}?", ["0,3", "0,33", "0,333", "0,4"], 2, "Cada casa a mais reduz o erro dez vezes."]],
  fontes: [MT("Nachbin"), { t: "IMPA: a trajetória de Leopoldo Nachbin", u: "https://impa.br/notices/leopoldo-nachbin-teve-trajetoria-marcada-por-ineditismos/" }]
},
{
  id: "elon", nome: "Elon Lages Lima", chamada: "O professor dos professores", quem: "Matemático e autor", povo: "Brasil",
  nasc: "1929", morte: "2017", local: "Maceió", hoje: "Alagoas, Brasil", mapa: [-9.6498, -35.7089],
  capa: "elon1", medalha: true, retrato: "Foto do IMPA.",
  resumo: "Queria ser poeta. Tornou-se o maior autor de livros de matemática em língua portuguesa. Gerações de professores aprenderam com seu texto claro, sem uma palavra sobrando.",
  historia: [
    ["Filho do dono da venda", "O pai tinha uma mercearia em Maceió. A irmã mais velha dava aulas aos colegas em casa, e ele ouvia. Era amigo de Manfredo do Carmo, que também seria um grande matemático."],
    ["Professor sem diploma", "Entrou para a escola de cadetes em Fortaleza, corrigiu os erros do professor de Física e acabou saindo. Virou professor antes de terminar o colégio. Aos 19 anos, ficou em primeiro lugar no concurso do Colégio Estadual do Ceará."],
    ["De Chicago ao IMPA", "Doutorou-se em Chicago em 1958, com uma ideia importante em topologia, os espectros. Teve propostas para ficar nos Estados Unidos e voltou. Dirigiu o IMPA três vezes."]
  ],
  conceitos: [
    ["A faixa de Möbius", "É o símbolo do IMPA. Leve a formiga para passear. Depois de uma volta ela está do outro lado, sem ter cruzado a borda. A faixa tem uma face só!", "mobius"],
    ["Topologia", "É a geometria que permite esticar e entortar, mas não rasgar. Para ela, uma xícara e uma rosquinha são iguais: as duas têm um só furo. Era a área de pesquisa de Elon."],
    ["Escrever com clareza", "Conceituar, manipular, aplicar: para Elon, o ensino precisa dos três. Só conta vira receita. Só teoria fica distante. Só aplicação perde a base."]
  ],
  fatos: [
    ["fato", "Ganhou duas vezes o Prêmio Jabuti, com Espaços Métricos e Álgebra Linear."],
    ["fato", "É um dos autores de A Matemática do Ensino Médio, coleção da SBM conhecida por quem estuda para o PROFMAT."],
    ["fato", "Artur Avila foi seu orientando no início do mestrado."],
    ["fato", "Releu os poemas e contos da juventude, achou tudo fraco e rasgou. Decidiu então escrever sobre matemática."]
  ],
  filosofia: ["Explicar é uma arte?", "Descobrir algo novo é admirado. Tornar claro o que já se sabe, nem sempre. Quem fez mais por você: quem descobriu ou quem explicou?"],
  galeria: ["elon2", "elon3"],
  videos: [["b_rASAx7C0k", "Entrevista com o professor Elon Lages Lima, parte 1", "Armando Cavero", "15 min"]],
  cartoes: [["O que a faixa de Möbius tem de especial?", "Tem uma face e uma borda só."], ["Quais são os três componentes do ensino, para Elon?", "Conceituação, manipulação e aplicação."], ["Para a topologia, o que xícara e rosquinha têm em comum?", "Um único furo."]],
  quiz: [["Quantas faces tem a faixa de Möbius?", ["1", "2", "3", "4"], 0, "Pinte sem tirar o pincel: a faixa toda fica pintada."],
    ["Que prêmio de livros Elon ganhou duas vezes?", ["Nobel", "Jabuti", "Fields", "Camões"], 1, "Prêmio da Câmara Brasileira do Livro."],
    ["Quantas voltas a formiga dá para voltar ao mesmo ponto, do mesmo lado?", ["Meia", "Uma", "Duas", "Nunca volta"], 2, "Na primeira volta, ela chega ao lado de trás."]],
  fontes: [MT("Lima"), { t: "Academia Brasileira de Ciências", u: "https://www.abc.org.br/membros/elon-lages-lima/" }]
},
{
  id: "newtondacosta", nome: "Newton da Costa", chamada: "Domou a contradição", quem: "Lógico, matemático e filósofo", povo: "Brasil",
  nasc: "1929", morte: "2024", local: "Curitiba", hoje: "Paraná, Brasil", mapa: [-25.4284, -49.2733],
  capa: "newtondacosta1", retrato: "Newton da Costa em Berkeley, em 1973.",
  resumo: "Desde Aristóteles, uma contradição derrubava qualquer raciocínio. Newton da Costa criou uma lógica em que ela pode aparecer sem estragar tudo o mais. É uma das ideias brasileiras mais conhecidas no mundo.",
  frase: ["Jogar a serpente no paraíso dos estudantes.", "Como ele definia o papel do educador, segundo um colega"],
  historia: [
    ["Newton, por causa de Newton", "Recebeu o nome em homenagem ao físico inglês. A mãe era professora de francês. Formou-se em Engenharia e em Matemática, em Curitiba, mas a pergunta que o movia era outra: o que é conhecer?"],
    ["Uma ideia estranha", "No fim dos anos 1950 começou a estudar sistemas com contradições. Em 1963, apresentou a tese Sistemas Formais Inconsistentes. No Brasil, muitos acharam excêntrico. O reconhecimento veio primeiro da França."],
    ["Três escolas", "Ensinou na USP e na Unicamp e, já aposentado, em Florianópolis, onde deu aulas até 2022. Em cada lugar formou um grupo de lógicos. Morreu aos 94 anos, depois de uma queda em casa."]
  ],
  conceitos: [
    ["Quando tudo explode", "Dois exames dizem o contrário um do outro. Na lógica clássica, de uma contradição se conclui qualquer coisa. Compare as duas lógicas.", "explosao"],
    ["Lógica paraconsistente", "“Para” quer dizer “ao lado”. Ela não apaga a lógica clássica: fica ao lado, para os casos em que há informações em conflito. O raciocínio continua, com cuidado."],
    ["Quase-verdade", "A física de Newton não é exata, mas constrói prédios. Para Da Costa, uma teoria assim é quase verdadeira: funciona dentro de certo campo."]
  ],
  fatos: [
    ["fato", "O nome “paraconsistente” foi sugerido pelo filósofo peruano Francisco Miró Quesada e apresentado em 1976, na Unicamp."],
    ["fato", "A lógica paraconsistente já foi aplicada em robótica e em sistemas de diagnóstico."],
    ["fato", "O polonês Jaśkowski teve uma ideia próxima, em 1948. Da Costa desenvolveu a teoria por outro caminho."],
    ["lenda", "Que a lógica paraconsistente diga que tudo pode ser verdadeiro e falso. É o contrário: ela impede que uma contradição torne tudo verdadeiro."]
  ],
  filosofia: ["Você vive sem contradições?", "Gostamos e não gostamos da mesma pessoa. Dois relatos honestos se chocam. Mesmo assim continuamos pensando. A lógica deve descrever um mundo perfeito ou nos ajudar neste?"],
  galeria: [],
  videos: [["Aum7goZUg78", "A lógica paraconsistente de Newton da Costa", "Victor Victorelli", "9 min"]],
  cartoes: [["O que acontece com uma contradição na lógica clássica?", "Dela se pode concluir qualquer coisa. É o princípio da explosão."], ["O que faz a lógica paraconsistente?", "Aceita contradições sem que tudo se torne verdadeiro."], ["O que é uma teoria quase verdadeira?", "A que funciona bem dentro de certo campo, mesmo sem ser exata."]],
  quiz: [["“Chove” e “não chove”, juntas, são…", ["uma contradição", "um teorema", "uma soma", "uma definição"], 0, "Uma nega a outra."],
    ["“Para”, em paraconsistente, quer dizer…", ["contra", "ao lado", "sem", "depois"], 1, "Ela fica ao lado da lógica clássica."],
    ["Por que a física de Newton é “quase verdadeira”?", ["É falsa em tudo", "Funciona muito bem dentro de certos limites", "Ninguém a usa", "É secreta"], 1, "Serve para prédios e pontes."]],
  fontes: [{ t: "Revista Pesquisa FAPESP: Newton da Costa (2024)", u: "https://revistapesquisa.fapesp.br/newton-da-costa-criou-sistemas-revolucionarios-no-campo-da-logica/" }, SEP("logic-paraconsistent", "lógica paraconsistente")]
},
{
  id: "ubiratan", nome: "Ubiratan D’Ambrosio", chamada: "Todo povo tem sua matemática", quem: "Matemático e educador", povo: "Brasil",
  nasc: "1932", morte: "2021", local: "São Paulo", hoje: "São Paulo, Brasil", mapa: [-23.5505, -46.6333],
  capa: "ubiratan3", medalha: true, retrato: "Ubiratan, à esquerda, recebe a medalha Kenneth O. May, de história da matemática.",
  resumo: "Mostrou que contar, medir e comparar não pertencem a um só povo. Pedreiros, pescadores, indígenas e rendeiras também fazem matemática. Deu a isso o nome de etnomatemática.",
  frase: ["Diferentes formas de matemática que são próprias de grupos culturais.", "Ubiratan D’Ambrosio, ao definir a etnomatemática"],
  historia: [
    ["Da matemática pura à África", "Formou-se na USP em 1955 e doutorou-se em 1963. Foi para os Estados Unidos por pouco tempo, mas o golpe de 1964 o fez ficar até 1971. Num programa da Unesco, deu aulas no Mali e viu outras maneiras de pensar com números."],
    ["Unicamp", "De volta, dirigiu o Instituto de Matemática da Unicamp por quase dez anos. Criou até um estúdio de televisão para ajudar os alunos que mais reprovavam."],
    ["Um movimento mundial", "Lançou a etnomatemática nos anos 1970 e a apresentou num grande congresso na Austrália, nos anos 1980. O grupo internacional de estudos nasceu em 1985. Morreu aos 88 anos, admirado como mestre generoso."]
  ],
  conceitos: [
    ["Contar como os maias", "Ponto vale 1, barra vale 5, concha vale zero. E em vez de dez, eles agrupavam de vinte em vinte. Mude o número e aprenda a ler.", "maia"],
    ["A palavra", "Etno é o ambiente e a cultura. Matema é explicar e entender. Tica vem de techné, o modo de fazer. Etnomatemática: os modos de entender o mundo em cada cultura."],
    ["Na sala de aula", "Perguntar como o avô mede o terreno, como a costureira calcula o tecido, como o feirante dá o troco. O saber da casa entra na escola e conversa com o do livro."]
  ],
  fatos: [
    ["fato", "Recebeu o prêmio Kenneth O. May, de história da matemática, em 2001, e a medalha Felix Klein, de educação matemática, em 2005."],
    ["fato", "Foi o primeiro presidente da Sociedade Brasileira de História da Matemática."],
    ["fato", "O zero maia foi criado sem contato com o da Índia."],
    ["lenda", "Que a etnomatemática queira trocar a matemática da escola por outra. Ela propõe o diálogo entre as duas."]
  ],
  filosofia: ["A matemática é uma só?", "Dois mais dois são quatro em qualquer aldeia. Mas o que vale a pena contar, e como, muda de povo para povo. A matemática é universal, cultural ou as duas coisas?"],
  galeria: ["ubiratan2"],
  videos: [["9SNbt5KFq9o", "Como surgiu a etnomatemática", "Coordenação matemática", "5 min"]],
  cartoes: [["O que é etnomatemática?", "O estudo das matemáticas próprias de cada grupo cultural."], ["Que medalha de educação matemática Ubiratan recebeu em 2005?", "A Felix Klein."], ["Quanto valem o ponto e a barra dos maias?", "O ponto vale 1 e a barra vale 5."]],
  quiz: [["Em maia, duas barras e três pontos são…", ["5", "8", "13", "23"], 2, "5 + 5 + 3 = 13."],
    ["De quantos em quantos os maias agrupavam?", ["5", "10", "12", "20"], 3, "Vinte: os dedos das mãos e dos pés."],
    ["O que a etnomatemática propõe à escola?", ["Abandonar os livros", "Dialogar com os saberes da comunidade", "Proibir calculadora", "Ensinar só em inglês"], 1, "O saber de casa também conta."]],
  fontes: [{ t: "Revista Pesquisa FAPESP: Ubiratan D’Ambrosio (2021)", u: "https://revistapesquisa.fapesp.br/historiador-dos-numeros/" }, { t: "Rosa e Orey, no arXiv: em memória de Ubiratan D’Ambrosio", u: "https://arxiv.org/abs/2109.02560" }]
},
{
  id: "palis", nome: "Jacob Palis", chamada: "Procurou ordem no caos", quem: "Matemático", povo: "Brasil",
  nasc: "1940", morte: "2025", local: "Uberaba", hoje: "Minas Gerais, Brasil", mapa: [-19.7472, -47.9381],
  capa: "palis1", retrato: "Jacob Palis em 1973.",
  resumo: "Caçula de oito irmãos, filho de imigrantes do Líbano e da Síria, fez do Rio de Janeiro um dos grandes centros mundiais do estudo do caos. Formou dezenas de doutores, que formaram outros.",
  historia: [
    ["Primeiro lugar, novo demais", "O pai tinha uma loja em Uberaba e uma obsessão: todos os filhos na universidade. Jacob passou em primeiro lugar no vestibular de Engenharia, mas não tinha idade para entrar. Esperou um ano e ficou em primeiro de novo."],
    ["Berkeley", "Orientado por Maurício Peixoto e Elon Lages Lima, foi estudar com Stephen Smale. O golpe de 1964 ameaçou sua bolsa, e ele conseguiu outra. Doutorou-se em Berkeley e voltou em 1968."],
    ["Construir uma escola", "Um dia desceu do ônibus no ponto errado e encontrou na rua um dirigente do Ministério do Planejamento. Da conversa saiu o dinheiro para o primeiro grande simpósio internacional da área no Brasil, em 1971. Dirigiu o IMPA e presidiu a União Matemática Internacional."]
  ],
  conceitos: [
    ["Dois vizinhos que se separam", "Dois pontos começam quase juntos e seguem a mesma regra. Avance no tempo. Em poucos passos, um não tem mais nada a ver com o outro. Isso é o caos.", "vizinhos"],
    ["Sistemas dinâmicos", "Estudam tudo o que muda com o tempo segundo uma regra: planetas, clima, populações. A pergunta não é só “onde estará amanhã?”, mas “como se comporta a longo prazo?”."],
    ["Ordem dentro do caos", "Prever cada passo pode ser impossível, mas prever as médias, não. As conjecturas de Palis dizem que, em quase todo sistema, os destinos possíveis são poucos e bem comportados na média."]
  ],
  fatos: [
    ["fato", "Recebeu em 2010 o Prêmio Balzan, um dos mais importantes da ciência."],
    ["fato", "Com Smale, formulou a conjectura da estabilidade. Parte dela foi provada por um aluno seu, Ricardo Mañé."],
    ["fato", "Presidiu a Academia Brasileira de Ciências de 2007 a 2016."],
    ["fato", "Welington de Melo, seu aluno, foi o orientador de Artur Avila."]
  ],
  filosofia: ["O caos é falta de regra?", "Na figura, a regra é simples e não há sorteio. Ainda assim, não conseguimos prever. Se o mundo segue leis, por que o futuro nos escapa?"],
  galeria: ["palis2"],
  videos: [["Vq-brfqLD6I", "Jacob Palis no Programa do Jô (2011)", "maxprimenumberarp", "13 min"]],
  cartoes: [["O que é o caos, em matemática?", "Uma regra fixa em que diferenças minúsculas no começo crescem depressa."], ["O que estudam os sistemas dinâmicos?", "O que muda com o tempo segundo uma regra."], ["Que instituto Palis dirigiu?", "O IMPA, no Rio de Janeiro."]],
  quiz: [["No caos matemático, há sorteio?", ["Sim, sempre", "Não: a regra é fixa", "Só no início", "Depende do dia"], 1, "O que falta é precisão, não regra."],
    ["Uma regra manda dobrar. Começando em 3, quanto dá depois de 4 passos?", ["12", "24", "48", "81"], 2, "3, 6, 12, 24, 48."],
    ["Quem orientou Palis no doutorado?", ["Einstein", "Stephen Smale", "Hilbert", "Nachbin"], 1, "Na Universidade da Califórnia."]],
  fontes: [MT("Palis"), { t: "Academia Brasileira de Ciências", u: "https://www.abc.org.br/membros/jacob-palis-junior/" }, { t: "Fundação Balzan (em inglês)", u: "https://www.balzan.org/en/prizewinners/jacob-palis" }]
},
{
  id: "avila", nome: "Artur Avila", chamada: "A primeira Medalha Fields do Brasil", quem: "Matemático", povo: "Brasil",
  nasc: "1979", morte: "", local: "Rio de Janeiro", hoje: "Rio de Janeiro, Brasil", mapa: [-22.9068, -43.1729],
  capa: "avila1", retrato: "Artur Avila em Oberwolfach, na Alemanha.",
  resumo: "Fez o mestrado no IMPA enquanto ainda terminava o colégio. Em 2014, tornou-se o primeiro latino-americano a receber a Medalha Fields, o prêmio mais famoso da matemática.",
  historia: [
    ["Um problema que não saía", "O pai, que cresceu na roça no Amazonas, lhe ensinou a ler e a contar aos 3 anos. Aos 13, foi a uma olimpíada de matemática e sentiu que não sabia nada. Em vez de desistir, apaixonou-se. Aos 16, ganhou o ouro na olimpíada mundial."],
    ["IMPA", "No exame de um curso avançado, os alunos podiam consultar livros. Ele levou só a caneta e tirou nota máxima. Doutorou-se em 2001, aos 21 anos, orientado por Welington de Melo."],
    ["Rio, Paris, Zurique", "Trabalhou na França, onde se naturalizou, dividiu anos entre Paris e o Rio e hoje é professor em Zurique. Gosta de pensar em conversa, muitas vezes caminhando."]
  ],
  conceitos: [
    ["Uma conta que vira caos", "Multiplique, desconte, repita. Conforme o valor de r, o resultado sossega, fica oscilando ou enlouquece. Mude o r e procure a fronteira.", "logistica"],
    ["Regular ou caótico", "Com Lyubich e Welington de Melo, Avila provou que, numa grande família de regras assim, quase sempre só há dois destinos: ou tudo se repete, ou o caos obedece à estatística."],
    ["Os dez martínis", "Um físico-matemático prometeu dez martínis a quem resolvesse uma questão sobre elétrons num campo magnético. O desenho das energias possíveis é cheio de buracos, em todas as escalas. Avila e Svetlana Jitomirskaya provaram isso."]
  ],
  fatos: [
    ["fato", "Recebeu a Medalha Fields em 2014, em Seul, aos 35 anos. Ela só é dada a quem tem até 40."],
    ["fato", "No mesmo dia, Maryam Mirzakhani foi a primeira mulher a receber a medalha."],
    ["fato", "Foi o primeiro premiado a ter feito o doutorado na América Latina."],
    ["lenda", "Que gênio não precise estudar. Ele mesmo conta que passa meses, às vezes anos, com um problema na cabeça."]
  ],
  filosofia: ["Sentir que não sabe é ruim?", "Aos 13 anos, diante de problemas impossíveis, Avila descobriu o que queria da vida. E você? Qual foi a última vez que uma dificuldade lhe deu alegria?"],
  galeria: [],
  videos: [["sYBTgNcn9DY", "Qual o papel da genialidade, do esforço e da sorte?", "Na Prática", "4 min"]],
  cartoes: [["Que prêmio Artur Avila recebeu em 2014?", "A Medalha Fields, a primeira de um latino-americano."], ["Onde ele fez o doutorado?", "No IMPA, no Rio de Janeiro."], ["O que pode acontecer ao repetir uma conta simples muitas vezes?", "Ela pode sossegar, oscilar ou virar caos."]],
  quiz: [["Até que idade se pode receber a Medalha Fields?", ["30", "40", "50", "Não há limite"], 1, "É dada a cada quatro anos."],
    ["Comece em 100 e tire sempre a metade. Depois de 3 passos, quanto sobra?", ["50", "25", "12,5", "0"], 2, "50, 25, 12,5: esta regra sossega perto do zero."],
    ["Quem foi o orientador de doutorado de Avila?", ["Welington de Melo", "Malba Tahan", "Ubiratan D’Ambrosio", "Newton da Costa"], 0, "Aluno de Jacob Palis: uma família de matemáticos."]],
  fontes: [MT("Avila"), { t: "União Matemática Internacional: Medalha Fields de 2014", u: "https://www.mathunion.org/imu-awards/fields-medal/fields-medals-2014" }]
},
{
  id: "biruni", nome: "Al-Biruni", chamada: "Mediu a Terra do alto de um morro", quem: "Astrônomo, geógrafo e matemático", povo: "Mundo islâmico",
  nasc: "973", morte: "1048", local: "Kath, na Corásmia", hoje: "Usbequistão", mapa: [41.69, 60.75],
  capa: "biruni1", retrato: "Escultura moderna: não há retrato feito em vida.",
  resumo: "Mediu a Terra, anotou eclipses, aprendeu sânscrito para entender a Índia e escreveu cerca de 146 obras. Preferia observar a especular, e contava até os próprios erros.",
  historia: [
    ["Cedo no céu", "Aos 17 anos, calculou a latitude da sua cidade pela altura do Sol. Antes dos 22, já tinha estudado as maneiras conhecidas de desenhar o globo num mapa plano e inventado a sua."],
    ["Fugas e eclipses", "Uma guerra civil o pôs em fuga em 995. Mesmo assim, em 997, combinou com Abu al-Wafa, em Bagdá, de observarem o mesmo eclipse da Lua. A diferença de horário deu a distância entre as cidades em longitude."],
    ["Quase prisioneiro", "O sultão Mahmud o levou para Ghazna, talvez como prisioneiro. Nas campanhas do sultão, conheceu a Índia. Estudou a língua, os números, a religião e os costumes, e escreveu um livro que ainda é lido."]
  ],
  conceitos: [
    ["O horizonte que afunda", "Do alto de um morro, o horizonte fica um pouco abaixo da linha do olhar. Com a altura do morro e esse ângulo, calcula-se o raio da Terra. Suba e veja.", "horizonte"],
    ["Medir sem viajar", "Eratóstenes precisou de duas cidades distantes. Al-Biruni precisou de um morro, uma planície e trigonometria. Chegou a um raio próximo de 6.340 km. O valor de hoje é cerca de 6.371 km."],
    ["Respeitar o erro", "Ptolomeu escolhia as medidas que combinavam com a teoria. Al-Biruni mostrava também as que deixava de lado. É assim que se faz ciência até hoje."]
  ],
  fatos: [
    ["fato", "No livro Sombras, contou a história da tangente e da secante."],
    ["fato", "Afirmou que a luz é imensamente mais rápida que o som."],
    ["fato", "Só cerca de um quinto das suas obras chegou até nós."],
    ["tradicao", "Que ele acertou o raio da Terra com erro mínimo. O número depende de quanto valia o côvado que ele usou, e isso não se sabe com certeza."]
  ],
  filosofia: ["Dá para entender o outro sem julgar?", "Ele estudou a Índia, terra de outra fé, lendo os livros na língua deles. O que muda quando ouvimos alguém antes de discordar?"],
  galeria: ["biruni2"],
  videos: [["bXrxmzl2674", "Ele mediu a Terra de uma única colina (em inglês)", "Dr. Bataineh", "4 min"]],
  cartoes: [["Como Al-Biruni mediu o raio da Terra?", "Pela altura de um morro e pelo ângulo em que o horizonte afunda."], ["Como comparou a longitude de duas cidades?", "Com o mesmo eclipse da Lua, observado nas duas."], ["Que língua aprendeu para estudar a Índia?", "O sânscrito."]],
  quiz: [["Quanto mais alto se sobe, o horizonte…", ["sobe", "afunda mais", "some", "não muda"], 1, "O ângulo de depressão aumenta com a altura."],
    ["O que ele fazia com medidas que descartava?", ["Escondia", "Mostrava também", "Trocava", "Queimava"], 1, "Isso o diferencia de Ptolomeu."],
    ["Quantas obras ele escreveu, mais ou menos?", ["6", "46", "146", "1.460"], 2, "É a estimativa dos historiadores."]],
  fontes: [MT("Al-Biruni"), { t: "Encyclopaedia Iranica: Biruni e a geografia", u: "https://iranicaonline.org/articles/biruni-abu-rayhan-iv" }]
},
{
  id: "tusi", nome: "Nasir al-Din al-Tusi", chamada: "Fez da trigonometria uma ciência", quem: "Matemático, astrônomo e filósofo", povo: "Mundo islâmico",
  nasc: "1201", morte: "1274", local: "Tus, na Pérsia", hoje: "Irã", mapa: [36.48, 59.51],
  capa: "tusi1", medalha: true, retrato: "Selo do Irã: não há retrato feito em vida.",
  resumo: "Viveu no século das invasões mongóis. No meio da destruição, convenceu o conquistador a construir um observatório, reuniu sábios e livros e escreveu a primeira obra só de trigonometria que chegou até nós.",
  historia: [
    ["Estudar enquanto dá", "Aprendeu lógica e metafísica com um tio e matemática em Nishapur. Por volta de 1220, os mongóis chegaram à sua região."],
    ["O castelo na montanha", "Refugiou-se nas fortalezas dos ismaelitas, como Alamut. Ali escreveu parte de sua melhor obra. Não se sabe se podia sair quando quisesse."],
    ["O observatório de Maragha", "Em 1256, Alamut caiu diante de Hulagu, neto de Gengis Khan. Al-Tusi virou conselheiro dele e o convenceu a erguer um observatório, que funcionou a partir de 1262, com uma grande biblioteca."]
  ],
  conceitos: [
    ["Dois círculos fazem uma reta", "Um círculo rola dentro de outro com o dobro do tamanho. Um ponto da borda deveria fazer uma curva, não é? Gire e veja.", "casal"],
    ["A lei dos senos", "Em todo triângulo, cada lado dividido pelo seno do ângulo oposto dá o mesmo valor. Ela já era conhecida antes dele. Al-Tusi a organizou, com toda a trigonometria, no Tratado do Quadrilátero."],
    ["Uma ciência própria", "Antes, senos e tangentes eram ferramenta da astronomia. Com ele, a trigonometria ganhou um livro só dela e virou assunto da matemática."]
  ],
  fatos: [
    ["fato", "Astrônomos chineses ajudaram a construir e a usar o observatório de Maragha."],
    ["fato", "Suas tabelas dos planetas custaram doze anos de observações."],
    ["fato", "O par de círculos aparece também em Copérnico, cerca de 250 anos depois. Se Copérnico o tirou de Al-Tusi, os historiadores ainda discutem."],
    ["tradicao", "Que ele entregou o castelo de Alamut aos mongóis. Alguns afirmam, mas não há certeza."]
  ],
  filosofia: ["Servir ao vencedor para salvar os livros?", "Al-Tusi trabalhou para quem destruiu Bagdá, e com isso protegeu sábios e bibliotecas. Foi traição, prudência ou coragem?"],
  galeria: ["tusi2", "tusi3"],
  videos: [["ICDFiL2Zk0U", "Nasir al-Din al-Tusi (em inglês)", "Ismaili Kids TV", "2 min"]],
  cartoes: [["O que é o par de Tusi?", "Um círculo rolando dentro de outro com o dobro do tamanho: o ponto da borda anda em linha reta."], ["O que diz a lei dos senos?", "Lado dividido pelo seno do ângulo oposto dá sempre o mesmo valor no triângulo."], ["Onde ficava seu observatório?", "Em Maragha, no atual Irã."]],
  quiz: [["No par de Tusi, o ponto da borda descreve…", ["um círculo", "um segmento de reta", "uma espiral", "um quadrado"], 1, "Dois giros somados viram vai e vem."],
    ["O círculo de fora é quantas vezes maior?", ["Uma e meia", "Duas", "Três", "Quatro"], 1, "O raio de fora é o dobro."],
    ["Antes dele, a trigonometria servia sobretudo à…", ["música", "astronomia", "medicina", "pintura"], 1, "Ele a tratou como assunto próprio."]],
  fontes: [MT("Al-Tusi_Nasir"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/nasir-al-din-al-tusi/" }]
},
{
  id: "kepler", nome: "Johannes Kepler", chamada: "Achou a forma do caminho dos planetas", quem: "Matemático e astrônomo", povo: "Alemanha",
  nasc: "1571", morte: "1630", local: "Weil der Stadt", hoje: "Alemanha", mapa: [48.7508, 8.8706],
  capa: "kepler1", retrato: "Retrato tradicionalmente identificado como Kepler.",
  resumo: "Queria provar que Deus fez o céu com figuras perfeitas. Os dados disseram outra coisa, e ele teve a coragem de acreditar nos dados.",
  frase: ["Minha guerra com Marte.", "Como ele chamava os anos de contas sobre a órbita do planeta"],
  historia: [
    ["O menino da estalagem", "O pai era soldado mercenário e foi embora de vez quando ele tinha cinco anos. Kepler ajudava a servir na estalagem do avô. Ia ser pastor, mas foi dar aula de matemática em Graz."],
    ["Um sonho de sólidos", "Em 1596, propôs que os cinco poliedros regulares, um dentro do outro, explicavam as distâncias entre os planetas. A ideia estava errada, mas o livro o levou a Tycho Brahe, dono das melhores observações da época."],
    ["Marte", "Com os dados de Tycho, encheu quase mil folhas de contas. O círculo não servia. A órbita era uma elipse, com o Sol num dos focos. Publicou em 1609."]
  ],
  conceitos: [
    ["Áreas iguais em tempos iguais", "Perto do Sol, o planeta corre. Longe, passeia. Mas a fatia varrida em cada mês tem sempre a mesma área. Avance o tempo.", "areas"],
    ["As três leis", "A órbita é uma elipse com o Sol num foco. A linha até o Sol varre áreas iguais em tempos iguais. O quadrado do tempo de volta é proporcional ao cubo da distância média."],
    ["Empilhar laranjas", "Em 1611, disse que o jeito do feirante, em pirâmide, é o que desperdiça menos espaço. Parece óbvio. A prova só veio em 1998, com Thomas Hales e um computador."]
  ],
  fatos: [
    ["fato", "Inventou a palavra “satélite” para as luas de Júpiter."],
    ["fato", "Defendeu a própria mãe, acusada de bruxaria. Ela foi solta em 1621."],
    ["fato", "Suas Tabelas Rudolfinas, de 1627, eram as mais exatas até então."],
    ["lenda", "Que ele era um místico sem método. Era muito religioso, mas conferia cada ideia com os dados e tinha noção clara do erro de medida."]
  ],
  filosofia: ["Você largaria uma ideia bonita?", "Kepler amava os círculos e os poliedros. Abriu mão deles porque os números não batiam. Quando foi a última vez que um fato fez você mudar de ideia?"],
  galeria: ["kepler2", "kepler3", "kepler4"],
  videos: [["g1b8zZ3LZhY", "Primeira Lei de Kepler", "Socratica Português", "4 min"], ["iQNpJMBObnQ", "Segunda Lei de Kepler", "Socratica Português", "4 min"]],
  cartoes: [["Qual é a forma da órbita de um planeta?", "Uma elipse, com o Sol num dos focos."], ["O que diz a segunda lei de Kepler?", "A linha do Sol ao planeta varre áreas iguais em tempos iguais."], ["O que diz a conjectura de Kepler?", "Empilhar esferas em pirâmide é o jeito que desperdiça menos espaço."]],
  quiz: [["Onde o planeta anda mais depressa?", ["Longe do Sol", "Perto do Sol", "Sempre igual", "No meio"], 1, "Para varrer a mesma área com um raio curto, precisa andar mais."],
    ["De quem eram as observações que ele usou?", ["Galileu", "Tycho Brahe", "Newton", "Ptolomeu"], 1, "Tycho mediu o céu a olho nu com enorme precisão."],
    ["Que planeta foi a sua “guerra”?", ["Vênus", "Marte", "Júpiter", "Saturno"], 1, "Foi a órbita de Marte que revelou a elipse."]],
  fontes: [MT("Kepler"), SEP("kepler", "Johannes Kepler")]
},
{
  id: "lagrange", nome: "Joseph-Louis Lagrange", chamada: "Escreveu a mecânica sem um só desenho", quem: "Matemático", povo: "Itália e França",
  nasc: "1736", morte: "1813", local: "Turim", hoje: "Itália", mapa: [45.0703, 7.6869],
  capa: "lagrange1", medalha: true, retrato: "Retrato de Lagrange.",
  resumo: "Tímido e modesto, transformou a mecânica em pura álgebra, provou que todo número é soma de quatro quadrados e ajudou a criar o sistema métrico, em plena Revolução Francesa.",
  frase: ["Se eu fosse rico, provavelmente não teria me dedicado à matemática.", "Lagrange, sobre o dinheiro que o pai perdeu"],
  historia: [
    ["Giuseppe, de Turim", "Foi o mais velho de onze filhos, e só dois chegaram à idade adulta. Achava a geometria grega sem graça, até ler um texto de Halley sobre álgebra. Aos 19 anos já era professor."],
    ["Vinte anos em Berlim", "Escreveu a Euler, que se encantou com suas ideias. Em 1766, ocupou o lugar dele em Berlim, onde fez boa parte da sua obra."],
    ["Paris em revolução", "Chegou em 1787. No Terror, uma lei mandou prender estrangeiros, e o químico Lavoisier conseguiu protegê-lo. Lavoisier acabou na guilhotina. “Bastou um instante para cair essa cabeça, e cem anos não darão outra igual”, disse Lagrange."]
  ],
  conceitos: [
    ["Quatro quadrados bastam", "Todo número inteiro positivo é a soma de, no máximo, quatro quadrados perfeitos. Lagrange provou em 1770. Escolha um número e veja.", "quadrados"],
    ["Mecânica sem figuras", "No prefácio da Mecânica Analítica, ele avisa: não há desenhos neste livro. O movimento virou equações, que seguem sempre o mesmo caminho."],
    ["Por que falta fórmula?", "Perguntou por que as equações até o grau 4 têm fórmula. Olhou para as trocas entre as raízes. Foi o primeiro passo do caminho de Abel e de Galois."]
  ],
  fatos: [
    ["fato", "Presidiu a comissão que criou o sistema métrico."],
    ["fato", "Seu contrato em Paris dizia que não precisava dar aula. A Revolução mudou isso."],
    ["fato", "Foi professor de Fourier, que achou sua voz fraca e seu sotaque forte, mas o considerou o primeiro entre os sábios da Europa."],
    ["tradicao", "Ser chamado só de francês. Ele nasceu em Turim e foi batizado Giuseppe Lodovico Lagrangia. A Itália também o reclama."]
  ],
  filosofia: ["Entender é ver ou é calcular?", "Lagrange tirou todos os desenhos do seu livro. Você entende melhor com uma figura ou com uma conta? Será que todos aprendem do mesmo jeito?"],
  galeria: ["lagrange2"],
  videos: [["397uwvQuguE", "Joseph-Louis Lagrange", "MATEMÁTICO 1O", "6 min"]],
  cartoes: [["O que diz o teorema dos quatro quadrados?", "Todo inteiro positivo é soma de no máximo quatro quadrados perfeitos."], ["O que não há na Mecânica Analítica?", "Desenhos: só equações."], ["Que sistema de medidas ele ajudou a criar?", "O sistema métrico."]],
  quiz: [["Quantos quadrados são precisos para formar 7?", ["2", "3", "4", "5"], 2, "7 = 4 + 1 + 1 + 1."],
    ["Quem o protegeu durante o Terror?", ["Napoleão", "Lavoisier", "Euler", "Robespierre"], 1, "O químico intercedeu por ele, e morreu em 1794."],
    ["Quem ele substituiu em Berlim?", ["Newton", "Euler", "Gauss", "Pascal"], 1, "Em 1766, quando Euler voltou à Rússia."]],
  fontes: [MT("Lagrange"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/joseph-louis-lagrange/" }]
},
{
  id: "fourier", nome: "Joseph Fourier", chamada: "Desmontou tudo em ondas", quem: "Matemático e físico", povo: "França",
  nasc: "1768", morte: "1830", local: "Auxerre", hoje: "França", mapa: [47.7982, 3.5673],
  capa: "fourier1", retrato: "Retrato de Fourier.",
  resumo: "Filho de alfaiate, órfão aos dez anos, quase padre, quase guilhotinado. Ao estudar o calor, descobriu que quase qualquer forma pode ser feita com ondas simples somadas.",
  frase: ["Ontem fiz 21 anos. Nessa idade, Newton e Pascal já tinham muitos títulos para a imortalidade.", "Carta de Fourier, 1789"],
  historia: [
    ["Padre ou matemático?", "Foi o nono de doze irmãos. Aos 14 anos já tinha estudado os seis volumes de um curso de matemática. Entrou num mosteiro, mas saiu antes dos votos."],
    ["Revolução e prisão", "Entrou na política por acreditar na igualdade. Foi preso em 1794 e temeu a guilhotina. A queda de Robespierre o salvou."],
    ["Egito, Grenoble e o calor", "Foi com Napoleão ao Egito e depois governou a região de Grenoble. Drenou pântanos, abriu estrada e, nas horas livres, escreveu sobre o calor. Lagrange e Laplace não se convenceram. O livro saiu em 1822."]
  ],
  conceitos: [
    ["Uma onda quadrada feita de curvas", "Some uma onda, depois outra três vezes mais rápida e menor, depois outra. As curvas vão formando degraus. Aumente a quantidade.", "ondas"],
    ["A receita de um som", "Um violão e uma flauta tocam a mesma nota, mas a mistura de ondas é diferente. As séries de Fourier dizem quanto há de cada uma. É como descobrir a receita pelo sabor."],
    ["No seu bolso", "Áudio e fotos comprimidos usam ideias que vêm dele: guardam-se as ondas que importam e descartam-se as que quase não se percebem."]
  ],
  fatos: [
    ["fato", "Foi secretário do Instituto do Cairo, e Napoleão era um dos membros da seção de matemática."],
    ["fato", "Ganhou o prêmio de 1811, mas os juízes reclamaram da falta de rigor."],
    ["fato", "Quando Napoleão voltou do exílio e entrou em Grenoble por um portão, Fourier saiu às pressas por outro."],
    ["tradicao", "Conta-se que ele se enrolava em cobertores mesmo no calor, por achar que o calor curava."]
  ],
  filosofia: ["O todo é a soma das partes?", "Um acorde é feito de ondas simples, mas o que emociona é o conjunto. Quando desmontamos algo para entender, o que ganhamos? E o que se perde?"],
  galeria: ["fourier2", "fourier3"],
  videos: [["LbCRtUTMhAY", "Breve biografia de Fourier", "Prof. Naasson Alcantara Jr.", "4 min"]],
  cartoes: [["O que é uma série de Fourier?", "Uma soma de ondas simples que reproduz uma forma mais complicada."], ["Que fenômeno levou Fourier às séries?", "A propagação do calor."], ["Por que flauta e violão soam diferentes na mesma nota?", "Porque misturam as ondas em quantidades diferentes."]],
  quiz: [["Quanto mais ondas somamos, a figura fica…", ["mais longe da forma", "mais perto da forma", "igual", "vazia"], 1, "Cada onda corrige um pouco."],
    ["Para que país foi com Napoleão?", ["Rússia", "Egito", "Espanha", "Brasil"], 1, "Em 1798."],
    ["Qual era a profissão do pai?", ["Médico", "Alfaiate", "Juiz", "Soldado"], 1, "Ele perdeu os pais ainda criança."]],
  fontes: [MT("Fourier"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/joseph-fourier/" }]
},
{
  id: "cauchy", nome: "Augustin-Louis Cauchy", chamada: "Ensinou o cálculo a não confiar no olho", quem: "Matemático e engenheiro", povo: "França",
  nasc: "1789", morte: "1857", local: "Paris", hoje: "França", mapa: [48.8566, 2.3522],
  capa: "cauchy1", retrato: "Litografia do século XIX.",
  resumo: "Nasceu no ano da Revolução. Deu ao cálculo o que faltava: definições claras e provas. Escreveu 789 trabalhos, e foi tão difícil no convívio quanto brilhante no papel.",
  historia: [
    ["Pão contado", "Na infância, a família fugiu do Terror para Arcueil, com pouco pão e bolacha dura. Lagrange, amigo do pai, deu um conselho: primeiro as línguas, depois a matemática."],
    ["Engenheiro que calculava", "Trabalhou no porto de Cherbourg para a frota de Napoleão. Acordava às quatro da manhã e fazia matemática nas horas vagas. Em 1821, publicou o Curso de Análise, para seus alunos."],
    ["Fiel e teimoso", "Recusou-se a jurar lealdade ao novo rei, perdeu os cargos e passou oito anos fora da França. Só recuperou a cátedra em 1848."]
  ],
  conceitos: [
    ["Tão perto quanto você quiser", "Você escolhe a margem de erro. Cauchy responde a partir de que passo a sequência nunca mais sai dela. Se há sempre resposta, existe limite. Aperte a margem.", "margem"],
    ["Somas que chegam e somas que fogem", "1/2 + 1/4 + 1/8 + … chega a 1. Já 1 + 1/2 + 1/3 + 1/4 + … passa de qualquer número. Cauchy estudou com cuidado quando uma soma infinita faz sentido."],
    ["Ver não basta", "Antes, muita coisa valia porque “se vê” no desenho. Ele passou a exigir definição e prova. Mais tarde, Weierstrass completou o trabalho."]
  ],
  fatos: [
    ["fato", "Numa eleição para o Instituto, não recebeu nenhum dos 53 votos."],
    ["fato", "Demorou anos com um trabalho de Abel. O parecer saiu quando Abel já tinha morrido, e foi apressado."],
    ["fato", "Deu aulas ao neto do rei exilado. O príncipe não se interessava, e Cauchy gritava."],
    ["tradicao", "Que ele perdeu de propósito os manuscritos de Galois. O descuido é conhecido, mas os historiadores hoje contam uma história mais complicada."]
  ],
  filosofia: ["Grande obra, pessoa difícil", "Abel escreveu que Cauchy era louco, mas o único que sabia como a matemática devia ser feita. Dá para admirar o trabalho sem aprovar as atitudes?"],
  galeria: ["cauchy2"],
  videos: [["NrhemjlPwA4", "Cauchy e o rigor da matemática", "Wendell Cassio Augusto Noce", "8 min"]],
  cartoes: [["O que quer dizer “o limite é L”?", "Para qualquer margem escolhida, a partir de certo passo todos os termos ficam a menos dessa margem de L."], ["Qual livro de 1821 trouxe rigor ao cálculo?", "O Curso de Análise, de Cauchy."], ["Toda soma de parcelas cada vez menores tem limite?", "Não. 1 + 1/2 + 1/3 + … cresce sem parar."]],
  quiz: [["1/2 + 1/4 + 1/8 + … se aproxima de…", ["1/2", "1", "2", "infinito"], 1, "Falta sempre metade do que faltava."],
    ["1 + 1/2 + 1/3 + 1/4 + … se aproxima de…", ["1", "2", "3", "nenhum número"], 3, "Ela passa de qualquer valor, bem devagar."],
    ["Por que ele perdeu os cargos em 1830?", ["Errou contas", "Não jurou lealdade ao rei", "Adoeceu", "Brigou com Abel"], 1, "Era fiel ao rei deposto."]],
  fontes: [MT("Cauchy"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Augustin-Louis_Cauchy" }]
},
{
  id: "boole", nome: "George Boole", chamada: "Fez contas com o pensamento", quem: "Matemático e professor", povo: "Inglaterra",
  nasc: "1815", morte: "1864", local: "Lincoln", hoje: "Inglaterra", mapa: [53.2307, -0.5406],
  capa: "boole1", retrato: "Retrato de George Boole.",
  resumo: "Filho de sapateiro, nunca fez faculdade. Aprendeu línguas e matemática sozinho, abriu uma escola aos 19 anos e transformou a lógica em álgebra. Os computadores funcionam com ela.",
  historia: [
    ["O filho do sapateiro", "O pai gostava mais de telescópios do que de sapatos, e o negócio ia mal. Aos 14 anos, George traduziu um poema grego tão bem que um professor duvidou que fosse dele."],
    ["Arrimo de família", "Aos 16 começou a dar aulas para sustentar os pais e os irmãos. Lia Lagrange e Laplace à noite. Mais tarde lamentou os quase cinco anos que perdeu por estudar sem mestre."],
    ["Cork", "Em 1849, virou o primeiro professor de matemática da nova universidade de Cork, na Irlanda. Ali se casou com Mary Everest. Em 1854, publicou As Leis do Pensamento."]
  ],
  conceitos: [
    ["Ligado ou desligado", "Só há dois valores: 1 é verdadeiro, 0 é falso. Com E, OU e NÃO montam-se todos os raciocínios. Mexa nas chaves e veja a lâmpada.", "portas"],
    ["Uma álgebra estranha", "Se x é “coisas brancas”, então x vezes x continua sendo “coisas brancas”: x² = x. Quais números obedecem a isso? Só 0 e 1."],
    ["Do papel ao chip", "Em 1937, Claude Shannon notou que os circuitos com chaves seguem essa mesma álgebra. Cada busca com “e” e “ou” no seu celular é Boole trabalhando."]
  ],
  fatos: [
    ["fato", "Ganhou a medalha da Royal Society em 1844, sem ter diploma."],
    ["fato", "O monte Everest tem o nome do tio de sua esposa, George Everest."],
    ["fato", "Morreu aos 49 anos, depois de andar três quilômetros na chuva e dar aula com a roupa molhada."],
    ["tradicao", "Conta-se que a esposa, para curá-lo, jogava baldes de água na cama, por crer que o remédio deve se parecer com a causa."]
  ],
  filosofia: ["Pensar é calcular?", "Boole chamou seu livro de As Leis do Pensamento. Dúvida, talvez, saudade: tudo cabe em 0 e 1?"],
  galeria: ["boole2"],
  videos: [["70oLP7TQ8z8", "O que é a lógica booleana?", "Andre Carciano", "3 min"]],
  cartoes: [["Quais são os dois valores da álgebra de Boole?", "0 (falso) e 1 (verdadeiro)."], ["Quando “A e B” é verdadeiro?", "Só quando os dois são verdadeiros."], ["Que livro de Boole criou a álgebra da lógica?", "As Leis do Pensamento, de 1854."]],
  quiz: [["“A ou B” é falso quando…", ["só A é falso", "os dois são falsos", "só B é falso", "nunca"], 1, "Basta um verdadeiro para o OU valer."],
    ["Quais números comuns obedecem a x² = x?", ["1 e 2", "0 e 1", "Só 1", "Todos"], 1, "x² − x = 0 dá x = 0 ou x = 1."],
    ["Com que idade Boole abriu sua escola?", ["14", "19", "30", "49"], 1, "Em 1834, em Lincoln."]],
  fontes: [MT("Boole"), SEP("boole", "George Boole")]
},
{
  id: "nightingale", nome: "Florence Nightingale", chamada: "Salvou vidas com um gráfico", quem: "Enfermeira e estatística", povo: "Inglaterra",
  nasc: "1820", morte: "1910", local: "Florença", hoje: "Itália", mapa: [43.7696, 11.2558],
  capa: "nightingale1", retrato: "Fotografia de Henry Hering.",
  resumo: "Fundadora da enfermagem moderna, ela também amava números. Contou os mortos da guerra, descobriu que a sujeira matava mais que as balas e desenhou um gráfico que ninguém no governo pôde ignorar.",
  historia: [
    ["A filha que queria estudar", "Em 1840, implorou aos pais que a deixassem aprender matemática, em vez de bordar e dançar quadrilha. Venceu depois de muita briga."],
    ["A guerra da Crimeia", "Em novembro de 1854, chegou com 38 enfermeiras ao hospital militar de Scutari, na atual Istambul. Havia feridos no chão, ratos e esgoto. Ela organizou a limpeza, a comida e, sobretudo, os registros."],
    ["Números contra a teimosia", "De volta a Londres, usou os dados para convencer a rainha e os ministros a reformar os hospitais do exército. Doente por muitos anos, trabalhou da cama e escreveu cerca de 200 livros e relatórios."]
  ],
  conceitos: [
    ["A rosa das mortes", "Cada fatia é um mês. A área mostra quantos morreram: de doença, de ferimentos e de outras causas. Passe os meses e compare.", "rosa"],
    ["Contar para mudar", "Em janeiro de 1855, morreram 2.761 soldados por doenças contagiosas e 83 por ferimentos. Dito assim, é um número. Desenhado, é um escândalo."],
    ["Área, e não comprimento", "Se o raio dobrar, a área fica quatro vezes maior. Por isso, no gráfico dela, é a área que vale, e não o raio. Muito gráfico por aí engana justamente nisso."]
  ],
  fatos: [
    ["fato", "Em 1858, foi a primeira mulher eleita para a Sociedade Real de Estatística."],
    ["fato", "Seu nome é o da cidade onde nasceu. A irmã, nascida em Nápoles, chamava-se Parthenope, o antigo nome grego da cidade."],
    ["fato", "Em 1907, foi a primeira mulher a receber a Ordem do Mérito britânica."],
    ["tradicao", "Que ela, sozinha, fez a mortalidade despencar. Seu trabalho foi enorme, mas a queda também se deve à equipe que limpou o esgoto e a água em 1855."]
  ],
  filosofia: ["Um número pode comover?", "Atrás de cada fatia do gráfico havia rapazes com nome e família. Como contar pessoas sem esquecer que são pessoas?"],
  galeria: ["nightingale2", "nightingale3"],
  videos: [["kJe4FrjshQM", "O gráfico que mudou a história", "Storytelling com Dados", "8 min"]],
  cartoes: [["O que matava mais na guerra da Crimeia?", "As doenças contagiosas, muito mais que os ferimentos."], ["No gráfico de Nightingale, o que representa a quantidade?", "A área da fatia."], ["Se o raio dobra, o que acontece com a área?", "Fica quatro vezes maior."]],
  quiz: [["Em janeiro de 1855, a maioria morreu de…", ["ferimentos", "doenças", "fome", "frio"], 1, "Foram 2.761 mortes por doença contra 83 por ferimentos."],
    ["Se o raio triplica, a área fica…", ["3 vezes maior", "6 vezes maior", "9 vezes maior", "igual"], 2, "3² = 9."],
    ["Ela foi a primeira mulher na Sociedade Real de…", ["Música", "Estatística", "Química", "Navegação"], 1, "Em 1858."]],
  fontes: [MT("Nightingale"), { t: "Museu Florence Nightingale, Londres (em inglês)", u: "https://www.florence-nightingale.co.uk/about-florence-nightingale/" }, { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/nitegale.htm" }]
},
{
  id: "poincare", nome: "Henri Poincaré", chamada: "O último que soube um pouco de tudo", quem: "Matemático, físico e filósofo", povo: "França",
  nasc: "1854", morte: "1912", local: "Nancy", hoje: "França", mapa: [48.6921, 6.1844],
  capa: "poincare1", retrato: "Fotografia de Poincaré.",
  resumo: "Mal enxergava o quadro na escola. Mesmo assim, criou uma geometria que se vê com a imaginação, encontrou o caos num erro seu e escreveu sobre como nascem as ideias.",
  frase: ["É pela lógica que provamos, é pela intuição que descobrimos.", "Poincaré, 1904"],
  historia: [
    ["O “monstro da matemática”", "Assim o chamava um professor do colégio. Como quase não via o quadro, aprendeu a imaginar o que ouvia. Formou-se engenheiro de minas antes de ser professor em Paris."],
    ["Um erro premiado", "O rei da Suécia ofereceu um prêmio sobre o movimento de três astros. Poincaré venceu. Antes de publicar, percebeu um erro. Ao consertá-lo, encontrou movimentos tão complicados que hoje os chamamos de caos."],
    ["No degrau do ônibus", "Passou dias sem resolver um problema e largou-o. Ao pôr o pé no degrau de um ônibus, a resposta veio inteira. Ele contou isso para mostrar que a mente trabalha até quando descansa."]
  ],
  conceitos: [
    ["O laço que não fecha", "Ponha um elástico numa bola e puxe: ele sempre encolhe até um ponto. Numa rosquinha, pode ficar preso no furo. Escolha e aperte.", "laco"],
    ["A conjectura", "Em 1904, ele perguntou: num espaço de três dimensões, se todo laço encolhe, esse espaço é uma esfera? A resposta demorou quase cem anos. É sim. Grigori Perelman provou em 2002 e 2003, e recusou um milhão de dólares."],
    ["Descansar também é estudar", "Trabalhava quatro horas por dia, das 10 ao meio-dia e das 17 às 19. À noite, nada importante, para não perder o sono."]
  ],
  fatos: [
    ["fato", "Desenvolveu, com Lorentz e ao mesmo tempo que Einstein, ideias centrais da relatividade."],
    ["fato", "Seu primo Raymond foi presidente da França na Primeira Guerra."],
    ["fato", "Escreveu livros de ciência para o público, lidos até hoje, como A Ciência e a Hipótese."],
    ["lenda", "Que todo gênio é bom em tudo. Na escola de engenharia, ele era apenas mediano em desenho e em exercícios físicos, e não conseguiu aprender piano."]
  ],
  filosofia: ["De onde vêm as ideias?", "Poincaré achava que a inspiração só visita quem trabalhou antes. Você já entendeu algo no banho, na cama ou no ônibus? O que tinha feito antes?"],
  galeria: ["poincare2"],
  videos: [["RY4fB99Oiuw", "Conjectura de Poincaré: um problema de 1 milhão de dólares", "Tem Ciência", "11 min"]],
  cartoes: [["O que estuda a topologia?", "O que não muda quando se estica e entorta sem rasgar nem colar."], ["Quem provou a conjectura de Poincaré?", "Grigori Perelman, em 2002 e 2003."], ["Como se distingue uma bola de uma rosquinha com um laço?", "Na bola, todo laço encolhe até um ponto. Na rosquinha, alguns ficam presos."]],
  quiz: [["Em qual superfície todo laço encolhe até um ponto?", ["Rosquinha", "Bola", "Anel", "Caneca com asa"], 1, "Na bola não há furo que prenda o laço."],
    ["O erro no trabalho premiado levou à descoberta…", ["do zero", "do caos", "do π", "da elipse"], 1, "Corrigindo-o, achou movimentos imprevisíveis."],
    ["Onde lhe veio uma ideia famosa?", ["No banho", "Ao subir num ônibus", "Num sonho", "Sob uma árvore"], 1, "Ele mesmo contou a história."]],
  fontes: [MT("Poincare"), SEP("poincare", "Henri Poincaré")]
},
{
  id: "mirzakhani", nome: "Maryam Mirzakhani", chamada: "A primeira mulher com a Medalha Fields", quem: "Matemática", povo: "Irã",
  nasc: "1977", morte: "2017", local: "Teerã", hoje: "Irã", mapa: [35.6892, 51.389],
  capa: "mirzakhani1", medalha: true, retrato: "Maryam em Seul, em 2014.",
  resumo: "Queria ser escritora. Uma professora disse que ela não tinha talento para a matemática. Anos depois, tornou-se a primeira mulher a receber a Medalha Fields, por desvendar superfícies que só existem na imaginação.",
  frase: ["Eu penso devagar, e preciso de muito tempo até conseguir organizar as ideias.", "Maryam Mirzakhani"],
  historia: [
    ["Histórias em Teerã", "Cresceu durante a guerra entre Irã e Iraque. Inventava histórias de uma menina que fazia grandes coisas. No primeiro ano do ginásio, foi mal em matemática e desanimou. No ano seguinte, outra professora a encorajou."],
    ["A primeira da turma", "Nenhuma menina tinha entrado na equipe iraniana da olimpíada. A diretora disse que ela podia ser a primeira. Ganhou ouro em 1994 e em 1995, com nota máxima na segunda."],
    ["Harvard, Princeton, Stanford", "Em 1998, sobreviveu a um acidente de ônibus que matou sete colegas. Doutorou-se em Harvard em 2004. Já doente, recebeu a Medalha Fields em 2014. Morreu aos 40 anos."]
  ],
  conceitos: [
    ["A bola de bilhar que não para", "Lance uma bola sem atrito: que desenho o caminho faz? Problemas assim se ligam às superfícies que ela estudou. Mude a direção.", "bilhar"],
    ["Contar caminhos", "Numa superfície curva com furos, quantos laços existem que são os mais curtos possíveis e não se cruzam? Ela descobriu como essa quantidade cresce com o comprimento."],
    ["Ordem onde se esperava bagunça", "Com Alex Eskin, mostrou que certos caminhos, que pareciam se espalhar sem regra, formam sempre figuras bem-comportadas. O trabalho levou anos."]
  ],
  fatos: [
    ["fato", "Seu orientador contou que ela imaginava um quadro inteiro, descrevia-o e perguntava: “Está certo?”"],
    ["fato", "Recebeu a medalha no mesmo dia que Artur Avila, em 13 de agosto de 2014."],
    ["tradicao", "Conta-se que desenhava em folhas enormes no chão, e a filha pequena dizia que a mãe estava pintando."],
    ["lenda", "Que os grandes matemáticos pensam rápido. Ela mesma dizia que pensava devagar."]
  ],
  filosofia: ["Quem decide o seu talento?", "Uma professora disse que não. Outra disse que sim. Quantas Maryams paramos com uma frase? E quantas despertamos?"],
  galeria: ["mirzakhani2"],
  videos: [["LxuVSW4VZ78", "Maryam Mirzakhani, Medalha Fields (em inglês)", "Simons Foundation", "3 min"]],
  cartoes: [["Quem foi a primeira mulher a receber a Medalha Fields?", "Maryam Mirzakhani, em 2014."], ["Que brasileiro recebeu a medalha no mesmo dia?", "Artur Avila."], ["Como a bola de bilhar rebate na borda?", "Sai com o mesmo ângulo com que chegou."]],
  quiz: [["O que Maryam queria ser quando criança?", ["Médica", "Escritora", "Piloto", "Pintora"], 1, "Ela adorava livros e inventava histórias."],
    ["Quantos ouros ganhou na olimpíada internacional?", ["Nenhum", "1", "2", "3"], 2, "Em 1994 e em 1995."],
    ["Ela dizia que pensava…", ["depressa", "devagar", "só à noite", "em voz alta"], 1, "E chegou aonde quase ninguém chegou."]],
  fontes: [MT("Mirzakhani"), { t: "Clay Mathematics Institute (em inglês)", u: "https://www.claymath.org/people/maryam-mirzakhani/" }, { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/mirzakhani.htm" }]
},
{
  id: "gomide", nome: "Elza Furtado Gomide", chamada: "A sala dela estava sempre aberta", quem: "Matemática e professora", povo: "Brasil",
  nasc: "1925", morte: "2013", local: "São Paulo", hoje: "São Paulo, Brasil", mapa: [-23.5505, -46.6333],
  capa: "gomide1", medalha: true, retrato: "Participantes do 1º Colóquio Brasileiro de Matemática. Não encontramos foto de uso livre só dela.",
  resumo: "Primeira doutora em matemática pela USP e uma das primeiras do Brasil. Mudou a ordem de ensinar cálculo, defendeu a formação de professores e traduziu a História da Matemática de Boyer.",
  historia: [
    ["A casa da Rua Augusta", "Estudou em casa até os 11 anos, entre dois pianos e uma grande biblioteca. Dos 5 aos 12, nadava todo dia no rio Pinheiros. O pai, professor de matemática, foi depois seu mestre no ginásio, e mais severo com ela do que com os outros."],
    ["Da física à matemática", "Entrou na USP para fazer física e descobriu que seu lugar era a matemática. Em 27 de novembro de 1950, defendeu a tese, datilografada, com os símbolos escritos à mão."],
    ["Chefe em tempos duros", "Dirigiu o departamento a partir de 1968, em plena ditadura. Largou a pesquisa para cuidar do ensino. Lutou contra a licenciatura em ciências que o governo queria impor."]
  ],
  conceitos: [
    ["Primeiro a ideia, depois o rigor", "Qual é a área debaixo de uma curva? Encha de retângulos. Quanto mais finos, menor o erro. A ideia se entende antes da teoria. Aumente a quantidade.", "retangulos"],
    ["Cálculo antes de análise", "O curso da USP começava pela construção dos números reais. Ela achava a ideia linda, mas “uma tragédia” como primeiro contato. Convenceu o professor Catunda a inverter: primeiro o cálculo, depois a justificativa."],
    ["A história como ferramenta", "Ver como uma ideia surgiu ajuda a escolher por onde começar a ensiná-la. Foi uma das conclusões dela depois de décadas de aula."]
  ],
  fatos: [
    ["fato", "Traduziu a História da Matemática, de Carl Boyer, publicada no Brasil em 1974."],
    ["fato", "Foi orientada por Jean Delsarte, do grupo francês Bourbaki, com um tema sugerido por André Weil."],
    ["fato", "Os colegas entravam em sua sala mesmo quando ela não estava, para pegar um livro ou ler o jornal."],
    ["tradicao", "Ser chamada de segunda doutora em matemática do Brasil. As fontes divergem, porque há duas teses de cerca de 1949: a de Maria Laura e a de Marília."]
  ],
  filosofia: ["Por onde se começa a ensinar?", "Pela definição exata ou por um problema que dá vontade de resolver? A ordem dos livros é a mesma ordem em que as pessoas entendem?"],
  galeria: [],
  videos: [["OD93QUct4ss", "Pioneiras da Ciência no Brasil: Elza Furtado Gomide", "CNPq", "2 min"]],
  cartoes: [["Quem foi a primeira doutora em matemática pela USP?", "Elza Furtado Gomide, em 1950."], ["Como se aproxima a área sob uma curva?", "Somando retângulos cada vez mais finos."], ["Que livro de história ela traduziu?", "História da Matemática, de Carl Boyer."]],
  quiz: [["Que mudança ela defendeu no curso?", ["Tirar as provas", "Cálculo antes de análise", "Só geometria", "Aulas em francês"], 1, "Primeiro a ideia, depois a justificativa."],
    ["Com retângulos mais finos, o erro da área…", ["aumenta", "diminui", "não muda", "vira negativo"], 1, "Sobra cada vez menos espaço."],
    ["Em que rio ela nadava?", ["Tietê", "Pinheiros", "Paraíba", "Amazonas"], 1, "Todos os dias, dos 5 aos 12 anos."]],
  fontes: [MT("Gomide"), { t: "Wikipédia", u: "https://pt.wikipedia.org/wiki/Elza_Furtado_Gomide" }]
},
{
  id: "manfredo", nome: "Manfredo do Carmo", chamada: "Ensinou o mundo a medir curvas", quem: "Matemático e autor", povo: "Brasil",
  nasc: "1928", morte: "2018", local: "Maceió", hoje: "Alagoas, Brasil", mapa: [-9.6498, -35.7089],
  capa: "manfredo1", retrato: "Manfredo em 1968.",
  resumo: "Engenheiro que virou geômetra. Formou a escola brasileira de geometria diferencial, no IMPA, e escreveu livros usados em universidades do mundo inteiro.",
  historia: [
    ["De Maceió a Recife", "Nasceu em Maceió, terra também de seu amigo Elon Lages Lima. Formou-se engenheiro civil em Recife, em 1951, mas a matemática falou mais alto."],
    ["Berkeley", "Passou pelo IMPA em 1959 e foi para a Califórnia. Doutorou-se em 1963 com Shiing-Shen Chern, um dos maiores geômetras do século."],
    ["Uma escola no Brasil", "Ensinou na Universidade de Brasília e saiu por causa da repressão. Em 1966, entrou no IMPA, onde ficou até o fim da vida. Presidiu a Sociedade Brasileira de Matemática de 1971 a 1973."]
  ],
  conceitos: [
    ["A película de sabão", "Entre dois aros, a água com sabão escolhe a forma de menor área. Afaste os aros: a cintura afina, até que a película arrebenta.", "sabao"],
    ["Quanto uma curva dobra", "A curvatura mede isso em cada ponto. Na reta, é zero. Num círculo pequeno, é grande; num círculo enorme, quase nada. Com ela, estudam-se estradas, lentes e o espaço."],
    ["Mínima e estável?", "Uma superfície pode equilibrar-se e, com um sopro, desmanchar. Com João Lucas Barbosa, Manfredo achou uma condição que garante a estabilidade das superfícies mínimas."]
  ],
  fatos: [
    ["fato", "Seu livro Geometria Diferencial de Curvas e Superfícies, de 1976, foi traduzido para vários idiomas."],
    ["fato", "Orientou Celso Costa, que descobriu uma superfície mínima famosa, a superfície de Costa, e Keti Tenenblat."],
    ["fato", "Com colegas, escreveu também Trigonometria e Números Complexos, para professores do ensino médio."],
    ["fato", "Recebeu a Ordem Nacional do Mérito Científico em 1995."]
  ],
  filosofia: ["A natureza é econômica?", "A bolha de sabão acha a menor área sem saber matemática. Por que a natureza parece escolher o caminho mais simples? Ou somos nós que enxergamos assim?"],
  galeria: ["manfredo2"],
  videos: [["lp7wpXJj3hw", "Jornada Manfredo do Carmo", "Instituto de Matemática Pura e Aplicada", "6 min"]],
  cartoes: [["O que é uma superfície mínima?", "Uma superfície que, com a borda dada, equilibra a área como a película de sabão."], ["Qual é a curvatura de uma reta?", "Zero."], ["Quem orientou Manfredo em Berkeley?", "Shiing-Shen Chern."]],
  quiz: [["Qual círculo tem maior curvatura?", ["O de raio 10", "O de raio 5", "O de raio 1", "Todos iguais"], 2, "Quanto menor o raio, mais a curva dobra."],
    ["Se os aros se afastam demais, a película…", ["engrossa", "arrebenta", "endurece", "cresce"], 1, "Deixa de existir a forma que liga os dois."],
    ["Antes da matemática, ele se formou em…", ["Medicina", "Engenharia civil", "Direito", "Música"], 1, "Em Recife, em 1951."]],
  fontes: [{ t: "IMPA: obituário de Manfredo do Carmo", u: "https://impa.br/notices/corpo-do-matematico-manfredo-do-carmo-e-enterrado-no-rio/" }, { t: "Departamento de Matemática da UnB: nota sobre Manfredo do Carmo", u: "https://mat.unb.br/index.php/outras-noticias/266-nota-do-mat-unb-falecimento-do-professor-manfredo-perdigao-do-carmo" }, { t: "Wikipédia", u: "https://pt.wikipedia.org/wiki/Manfredo_do_Carmo" }]
},
{
  id: "herao", nome: "Herão de Alexandria", chamada: "Ensinava com brinquedos a vapor", quem: "Engenheiro e geômetra", povo: "Mundo grego",
  nasc: "c. 10 d.C.", morte: "c. 75 d.C.", local: "Alexandria", hoje: "Egito", mapa: [31.2001, 29.9187],
  capa: "herao1", retrato: "Pintura feita séculos depois: não há retrato em vida.",
  resumo: "Mediu triângulos só pelos lados, tirou raízes com a média e descreveu mais de cem máquinas. Seus brinquedos a água, ar e vapor eram, talvez, o jeito dele de dar aula.",
  historia: [
    ["Uma data no céu", "Durante muito tempo, ninguém sabia em que século ele viveu. Em 1938, um historiador notou que Herão descrevia um eclipse da Lua. Combina com o de 13 de março do ano 62, e por isso se pensa que viveu no século I."],
    ["Aulas no Museu", "Seus livros parecem anotações de curso. Por isso se acredita que ensinava no Museu de Alexandria: matemática, física, máquinas e construção."],
    ["Pássaros que cantam", "Na Pneumática, há passarinhos que cantam, bonecos que se mexem com fogo e uma máquina que serve água quando recebe uma moeda. Há também uma esfera que gira com a força do vapor."]
  ],
  conceitos: [
    ["A raiz pela média", "Quer a raiz de 20? Comece com um retângulo de área 20. Troque um lado pela média dos dois e repita. Ele vira quase um quadrado, e o lado do quadrado é a raiz.", "raizq"],
    ["Área só com os lados", "Num triângulo de lados 13, 14 e 15, a metade do perímetro é 21. Multiplique 21 por 21 − 13, 21 − 14 e 21 − 15. Dá 7.056. A raiz disso, 84, é a área. Não foi preciso medir a altura."],
    ["Medir de longe", "Ele explicou como achar a distância entre Roma e Alexandria com um eclipse da Lua, comparando a hora local nas duas cidades."]
  ],
  fatos: [
    ["fato", "Sua esfera giratória é o primeiro aparelho conhecido que transforma vapor em rotação."],
    ["fato", "A regra da média já era usada na Babilônia, muitos séculos antes."],
    ["tradicao", "O ano em que nasceu e o ano em que morreu são estimativas. Alguns lembram que ele pode ter usado o eclipse só como exemplo."],
    ["lenda", "Que ele quase fez a Revolução Industrial. A esfera a vapor não tinha força para trabalhar: era uma demonstração."]
  ],
  filosofia: ["Brincar é coisa séria?", "Herão usava brinquedos para mostrar leis da natureza. O que você aprendeu brincando e nunca mais esqueceu?"],
  galeria: ["herao2", "herao3"],
  videos: [["SkaVxbzEQdQ", "O motor a vapor da Antiguidade: a eolípila", "Gotwo", "5 min"]],
  cartoes: [["Como Herão aproximava uma raiz quadrada?", "Dividia o número por um palpite e tirava a média entre o palpite e o resultado."], ["O que a fórmula de Herão calcula?", "A área do triângulo a partir dos três lados."], ["O que era a eolípila?", "Uma esfera que gira com a saída do vapor."]],
  quiz: [["Num triângulo de lados 13, 14 e 15, a metade do perímetro é…", ["42", "21", "84", "15"], 1, "(13 + 14 + 15) ÷ 2 = 21."],
    ["O que permitiu descobrir a época em que ele viveu?", ["Uma moeda", "Uma carta", "Um eclipse", "Um túmulo"], 2, "O eclipse da Lua que ele descreve combina com o do ano 62."],
    ["Uma das máquinas que descreveu funcionava com…", ["moeda", "carvão", "eletricidade", "ímã"], 0, "Ela servia água em troca de uma moeda."]],
  fontes: [MT("Heron"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/hero-of-alexandria/" }]
},
{
  id: "papo", nome: "Papo de Alexandria", chamada: "O último grande geômetra grego", quem: "Geômetra e professor", povo: "Mundo grego",
  nasc: "c. 290", morte: "c. 350", local: "Alexandria", hoje: "Egito", mapa: [31.2001, 29.9187],
  capa: "papo1", medalha: true, retrato: "Capa de sua Coleção, impressa em 1588. Não há retrato conhecido.",
  resumo: "Quando a geometria grega já se apagava, ele reuniu, explicou e corrigiu tudo o que pôde. Muito do que sabemos dos antigos só chegou até nós porque Papo escreveu.",
  historia: [
    ["Um eclipse e um filho", "Sabe-se quase nada de sua vida. Observou um eclipse do Sol em 18 de outubro de 320, teve um filho chamado Hermodoro, a quem dedicou livros, e dirigiu uma escola em Alexandria."],
    ["A Coleção Matemática", "Em oito livros, escritos por volta de 340, ele resume e comenta séculos de geometria. É um guia para quem ia ler os clássicos. Algumas obras que ele cita se perderam, e só as conhecemos por ele."],
    ["Séculos depois", "Um problema deixado por Papo desafiou Descartes, que o usou para mostrar a força da sua geometria com coordenadas. Outro teorema dele virou base da geometria projetiva."]
  ],
  conceitos: [
    ["A sabedoria das abelhas", "Com o mesmo tanto de cera, qual favo guarda mais mel? Quanto mais lados, maior a área. Aumente os lados e veja quem vence no fim.", "abelhas"],
    ["Por que o hexágono?", "O círculo guarda mais, mas deixa buracos entre um e outro. Só três polígonos regulares cobrem o chão sozinhos: triângulo, quadrado e hexágono. Dos três, o hexágono guarda mais."],
    ["Do fim para o começo", "Papo explicou dois caminhos do pensamento. Na análise, você supõe o problema resolvido e volta até algo conhecido. Na síntese, refaz o caminho para a frente e prova."]
  ],
  fatos: [
    ["fato", "O teorema do volume dos sólidos de revolução, que leva o nome de Guldin, já estava em Papo, cerca de 1.300 anos antes."],
    ["fato", "Generalizou o teorema de Pitágoras para triângulos quaisquer."],
    ["fato", "Num de seus livros, critica Pandrosion, que também ensinava matemática em Alexandria. Hoje se pensa que era uma mulher; edições antigas a trataram como homem."],
    ["tradicao", "Um dicionário do século X dizia que ele viveu no tempo de Teão, o pai de Hipátia. O eclipse de 320 mostrou que foi antes."],
    ["lenda", "Que as abelhas sabem geometria. O próprio Papo brinca que a sabedoria delas basta para o que precisam."]
  ],
  filosofia: ["Guardar também é criar?", "Papo inventou pouco e salvou muito. Quem preserva o conhecimento dos outros merece o mesmo respeito de quem descobre?"],
  galeria: ["papo2", "papo3"],
  videos: [["_QLB4uC0vpw", "Teorema de Pappus-Guldin, com exemplos", "Equaciona Com Paulo Pereira", "13 min"]],
  cartoes: [["Com o mesmo perímetro, qual figura tem a maior área?", "O círculo."], ["Quais polígonos regulares cobrem o plano sozinhos?", "Triângulo, quadrado e hexágono."], ["O que é análise, para Papo?", "Supor o problema resolvido e voltar até algo já conhecido."]],
  quiz: [["Com o mesmo perímetro, qual tem a maior área?", ["Triângulo", "Quadrado", "Pentágono", "Hexágono"], 3, "Entre polígonos regulares de mesmo perímetro, ganha o que tem mais lados."],
    ["A grande obra de Papo se chama…", ["Coleção Matemática", "Elementos", "Almagesto", "Aritmética"], 0, "São oito livros. O primeiro se perdeu."],
    ["Quem usou um problema de Papo para mostrar seu método novo?", ["Newton", "Euler", "Descartes", "Gauss"], 2, "Foi na Geometria, de 1637."]],
  fontes: [MT("Pappus"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Pappus_of_Alexandria" }, { t: "MacTutor: Pandrosion (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/Biographies/Pandrosion/" }]
},
{
  id: "zu", nome: "Zu Chongzhi", chamada: "Recordista do π por quase mil anos", quem: "Matemático, astrônomo e engenheiro", povo: "China",
  nasc: "429", morte: "501", local: "Jiankang, atual Nanquim", hoje: "China", mapa: [32.0603, 118.7969],
  capa: "zu1", retrato: "Escultura moderna: não há retrato feito em vida.",
  frase: ["Não vieram de espíritos nem de fantasmas, mas de observações cuidadosas e contas exatas.", "Zu Chongzhi, em defesa do seu calendário"],
  resumo: "Achou o π com seis casas certas no século V e uma fração fácil de guardar: 355 sobre 113. Defendeu um calendário melhor contra um ministro que o acusava de ofender o céu.",
  historia: [
    ["Família de astrônomos", "O avô e o pai serviam ao imperador, e o saber passava de pai para filho. Zu estudou o comentário de Liu Hui aos Nove Capítulos e também escreveu dez romances."],
    ["O calendário recusado", "Em 462, propôs um calendário baseado em ciclos de 391 anos. O ministro Tai Faxin foi contra. Zu respondeu que as pessoas deviam olhar as provas. O imperador aprovou, mas morreu em 464, e a mudança foi cancelada."],
    ["Pai e filho", "Deixou o serviço público e dedicou-se ao estudo, ao lado do filho, Zu Geng. O filho explicou o volume da esfera, que Liu Hui confessara não saber calcular."]
  ],
  conceitos: [
    ["A melhor fração para o π", "Cada barra é um denominador. Quanto mais alta, mais perto do π chega a fração. Passe por todos e veja quais se destacam.", "fracpi"],
    ["Entre dois vizinhos", "Num círculo de diâmetro 10.000.000, ele disse que a volta fica entre 31.415.926 e 31.415.927. Isso prende o π entre 3,1415926 e 3,1415927."],
    ["O ano medido", "Calculou o ano em 365,24281 dias. O erro é de cerca de 50 segundos."]
  ],
  fatos: [
    ["fato", "O livro dele virou matéria de exame imperial e depois foi retirado por ser difícil demais. Acabou se perdendo."],
    ["fato", "Só por volta de 1400, com Madhava, na Índia, e logo depois com Al-Kashi, alguém calculou o π com mais casas."],
    ["tradicao", "Que usou um polígono de 24.576 lados. É o que os historiadores calculam que seria preciso, mas o livro sumiu e ninguém pode confirmar."],
    ["lenda", "Que 355/113 é o valor exato. Ela acerta seis casas e erra na sétima."]
  ],
  filosofia: ["O que fazer quando a prova incomoda?", "O ministro disse que Zu distorcia a verdade sobre o céu. Zu pediu que olhassem as provas. Você já mudou de ideia por causa de uma evidência?"],
  galeria: ["zu2"],
  videos: [["gTIU8kIZZkA", "Zu Chongzhi: o gênio esquecido do Pi (em inglês)", "Know The Genius", "3 min"]],
  cartoes: [["Que fração famosa Zu Chongzhi deu para o π?", "355/113, com seis casas certas."], ["Como guardar 355/113 de memória?", "Escreva 113355 e parta ao meio: os três primeiros algarismos vão embaixo."], ["Quem explicou o volume da esfera na China?", "Zu Geng, filho de Zu Chongzhi."]],
  quiz: [["Qual fração chega mais perto do π?", ["22/7", "355/113", "3/1", "31/10"], 1, "355/113 = 3,1415929…"],
    ["Por que o livro dele se perdeu?", ["Foi queimado", "Era considerado difícil demais", "Nunca foi escrito", "Caiu no mar"], 1, "Saiu do programa de estudos e deixou de ser copiado."],
    ["Ele estudou o comentário de qual matemático?", ["Euclides", "Aryabhata", "Al-Khwarizmi", "Liu Hui"], 3, "Liu Hui comentou Os Nove Capítulos em 263."]],
  fontes: [MT("Zu_Chongzhi"), MT2("Zu_Geng", "Zu Geng, o filho")]
},
{
  id: "qin", nome: "Qin Jiushao", chamada: "Gênio dos restos, homem sem escrúpulos", quem: "Matemático e funcionário do império", povo: "China",
  nasc: "1202", morte: "1261", local: "Puzhou, atual Anyue", hoje: "China", mapa: [30.0972, 105.3357],
  capa: "qin1", medalha: true, retrato: "Página de uma edição do Tratado em Nove Seções. Não há retrato conhecido.",
  resumo: "Resolveu de uma vez o antigo enigma dos restos e equações de grau dez. Era também poeta, esgrimista, arqueiro e um governante corrupto. A história da matemática não é feita só de santos.",
  historia: [
    ["Jovem rebelde", "Aos 17 anos, alistou-se para combater uma revolta. Na capital, estudou astronomia e aprendeu matemática com um sábio que vivia recluso. Nunca soubemos o nome desse mestre."],
    ["Anos de guerra", "Os mongóis invadiram sua província em 1234. Ele conta que passou dez anos entre flechas e pedras, em perigo e tristeza."],
    ["O livro no luto", "A mãe morreu em 1244, e ele se afastou do cargo para o luto. Nesse tempo escreveu o Tratado Matemático em Nove Seções, de 1247. Mais tarde, foi demitido de um governo por corrupção, depois de cem dias."]
  ],
  conceitos: [
    ["Adivinhar pelos restos", "Conte os soldados de 3 em 3, de 5 em 5 e de 7 em 7, e olhe só o que sobra. Procure o número que deixa sobras 2, 3 e 2.", "restos"],
    ["Um método para todos os casos", "O enigma dos restos tinha uns 800 anos na China. Qin deu um caminho geral, que funciona até quando os divisores têm fatores em comum."],
    ["A cidade e a árvore", "Há uma árvore 3 li ao norte de uma cidade redonda. Saindo pelo sul e andando 9 li para o leste, dá para vê-la. Qual o diâmetro? Ele armou uma equação de grau dez. A resposta é 9 li."]
  ],
  fatos: [
    ["fato", "Escrevia o zero como um pequeno círculo."],
    ["fato", "Chegou, por conta própria, a uma regra equivalente à de Herão para a área do triângulo."],
    ["fato", "Um contemporâneo escreveu ao imperador que ele era violento como um tigre e venenoso como um escorpião."],
    ["tradicao", "Alguns desconfiam que copiou o método de outra pessoa. Não há nenhum indício de quem teria sido."]
  ],
  filosofia: ["Dá para separar a obra do autor?", "Qin enganou amigos e enriqueceu com dinheiro sujo. Seu método ainda protege mensagens hoje. O que fazemos com uma boa ideia de uma pessoa má?"],
  galeria: ["qin2", "qin3"],
  videos: [["ZJcd8t2z8dQ", "Apresentação do algoritmo chinês do resto", "Programa de Iniciação Científica da OBMEP", "12 min"]],
  cartoes: [["O que é o teorema chinês dos restos?", "Um modo de achar um número sabendo os restos de várias divisões."], ["Que número deixa resto 2 por 3, 3 por 5 e 2 por 7?", "23 é o menor. Os outros vêm de 105 em 105."], ["Em que situação Qin escreveu sua grande obra?", "No luto pela mãe."]],
  quiz: [["23 dividido por 7 deixa resto…", ["1", "2", "3", "5"], 1, "7 × 3 = 21, e sobram 2."],
    ["Depois de 23, qual o próximo número com os mesmos restos por 3, 5 e 7?", ["46", "58", "105", "128"], 3, "23 + 105 = 128, porque 3 × 5 × 7 = 105."],
    ["Como Qin escrevia o zero?", ["Com um círculo", "Com um ponto", "Não usava", "Com uma cruz"], 0, "Um pequeno círculo, parecido com o nosso."]],
  fontes: [MT("Qin_Jiushao"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Qin_Jiushao" }]
},
{
  id: "seki", nome: "Seki Takakazu", chamada: "O samurai dos números", quem: "Matemático e samurai", povo: "Japão",
  nasc: "c. 1642", morte: "1708", local: "Fujioka", hoje: "Japão", mapa: [36.2587, 139.0744],
  capa: "seki1", retrato: "Pintura japonesa antiga.",
  resumo: "Num Japão quase fechado ao mundo, chegou sozinho a ideias que a Europa descobria na mesma época. Foi o primeiro a estudar determinantes e encontrou os números de Bernoulli sem conhecer Bernoulli.",
  historia: [
    ["O menino e o criado", "Nasceu numa família de samurais e foi adotado por outra, a Seki. Aos nove anos, um criado da casa percebeu seu talento e lhe apresentou a matemática. O resto ele aprendeu sozinho, com livros chineses e japoneses."],
    ["Quinze desafios", "Era costume publicar problemas sem resposta para os leitores resolverem. Em 1674, Seki publicou a solução de quinze deles e ficou famoso."],
    ["Contas do senhor feudal", "Trabalhou conferindo as contas do senhor de Koshu. Quando este se tornou herdeiro do xogum, Seki foi junto para a corte. Na lápide, chamam-no de sábio da aritmética."]
  ],
  conceitos: [
    ["O número que resume a tabela", "Quatro números numa tabela viram dois segmentos no papel quadriculado. O determinante é a área que eles cercam. Mude um dos números e descubra quando ela some.", "deter"],
    ["Para que serve?", "Num sistema de duas equações, se o determinante é zero, as retas não se cruzam num ponto só. Se não é zero, há exatamente uma solução."],
    ["Dois livros, um ano de diferença", "Uma tabela dos chamados números de Bernoulli saiu no livro de Seki em 1712. No livro do suíço Bernoulli, saiu em 1713. Os dois já tinham morrido."]
  ],
  fatos: [
    ["fato", "Estudou determinantes em 1683, dez anos antes de Leibniz."],
    ["fato", "Escreveu sobre quadrados mágicos e resolveu equações por aproximações."],
    ["fato", "No Japão daquele tempo, gente de toda classe pendurava problemas de geometria em templos, pintados em madeira. São os sangaku."],
    ["tradicao", "Que ele inventou um cálculo próprio. As escolas guardavam segredo, e é difícil saber o que é dele e o que é dos alunos."]
  ],
  filosofia: ["As ideias esperam para nascer?", "Duas pessoas, em lados opostos do mundo, acharam a mesma coisa sem se falar. A matemática foi inventada ou já estava lá?"],
  galeria: ["seki2", "seki4"],
  videos: [["vsMmPFdkvgc", "Seki Takakazu e a matemática japonesa (em inglês)", "Math Mystique", "5 min"]],
  cartoes: [["O que Seki foi o primeiro a estudar, em 1683?", "Os determinantes."], ["O que significa determinante zero num sistema 2 por 2?", "Que não há uma solução única."], ["O que são os sangaku?", "Problemas de geometria pintados em madeira e pendurados em templos japoneses."]],
  quiz: [["Quanto vale o determinante de 3, 1, 1, 2?", ["7", "6", "5", "1"], 2, "3 × 2 − 1 × 1 = 5."],
    ["Quem percebeu o talento dele, aos nove anos?", ["Um criado", "O xogum", "Um monge", "A mãe"], 0, "Um criado da casa lhe apresentou a matemática."],
    ["Que europeu estudou determinantes dez anos depois?", ["Newton", "Pascal", "Euler", "Leibniz"], 3, "Leibniz, em 1693, sem saber de Seki."]],
  fontes: [MT("Seki"), { t: "Biblioteca Nacional da Dieta, Japão: a matemática japonesa (em inglês)", u: "https://www.ndl.go.jp/math/e/s1/2.html" }]
},
{
  id: "thabit", nome: "Thabit ibn Qurra", chamada: "Descobriu a regra dos números amigos", quem: "Matemático, médico e tradutor", povo: "Mundo islâmico",
  nasc: "836", morte: "901", local: "Harran", hoje: "Turquia", mapa: [36.8647, 39.0313],
  datas: "O MacTutor dá 836. A Enciclopédia Biográfica dos Astrônomos prefere cerca de 830.",
  capa: "thabit1", retrato: "Manuscrito das Cônicas de Apolônio, em árabe. Não há retrato conhecido.",
  resumo: "Falava siríaco, grego e árabe, e com isso salvou livros inteiros da Grécia. Também criou: achou uma regra para os números amigos e somou áreas como quem se aproxima do cálculo.",
  historia: [
    ["O jovem das três línguas", "Vinha de Harran, de uma comunidade que venerava os astros. Muhammad ibn Musa, um dos irmãos Banu Musa, passou pela cidade, impressionou-se com ele e o levou para estudar em Bagdá."],
    ["Ideias perigosas", "De volta à sua terra, suas opiniões o levaram a um tribunal religioso, e ele teve de renegá-las. Partiu de novo e se tornou astrônomo do califa."],
    ["Tradutor e revisor", "Revisou a tradução dos Elementos de Euclides que serviu de base às versões árabes seguintes. Vários textos gregos só existem hoje graças a esse trabalho."]
  ],
  conceitos: [
    ["Números amigos", "Some os divisores de 220, menos ele mesmo: dá 284. Faça o mesmo com 284: dá 220. Escolha um número e veja para onde ele manda.", "amigos"],
    ["Uma regra com prova", "Ele não quis publicar a regra sem demonstrá-la. Ela transforma três primos especiais num par de amigos. Com ela chega-se também ao par 17.296 e 18.416."],
    ["Pitágoras para todos", "Estendeu o teorema de Pitágoras a triângulos que não têm ângulo reto, como Papo também tinha feito."]
  ],
  fatos: [
    ["fato", "Há uma cratera na Lua com seu nome: Thebit."],
    ["fato", "O filho Sinan e o neto Ibrahim também foram estudiosos importantes."],
    ["tradicao", "Que foi cambista na juventude. É possível, mas os historiadores não concordam."],
    ["tradicao", "Que Pitágoras já conhecia os números amigos. O próprio Thabit acreditava nisso, mas a história é bem posterior."]
  ],
  filosofia: ["Os números existem sem nós?", "Para Thabit, os números existem mesmo que ninguém os conheça. 220 e 284 já eram amigos antes de alguém contar?"],
  galeria: ["thabit2"],
  videos: [["p2R_X11CTFg", "Números amigos", "Creuzo Matemago", "1 min"]],
  cartoes: [["O que são números amigos?", "Dois números em que a soma dos divisores próprios de um dá o outro."], ["Qual o par mais famoso?", "220 e 284."], ["Que línguas Thabit dominava?", "Siríaco, grego e árabe."]],
  quiz: [["Os divisores próprios de 6 somam…", ["5", "6", "11", "12"], 1, "1 + 2 + 3 = 6. Por isso o 6 é chamado de perfeito."],
    ["O amigo de 284 é…", ["142", "248", "284", "220"], 3, "1 + 2 + 4 + 71 + 142 = 220."],
    ["O que leva o nome dele na Lua?", ["Uma cratera", "Um mar", "Um vale", "Uma montanha"], 0, "A cratera Thebit."]],
  fontes: [MT("Thabit"), { t: "Enciclopédia Biográfica dos Astrônomos, Universidade McGill (em inglês)", u: "https://islamsci.mcgill.ca/RASI/BEA/Thabit_ibn_Qurra_BEA.htm" }]
},
{
  id: "kashi", nome: "Al-Kashi", chamada: "O π com dezesseis casas", quem: "Matemático e astrônomo", povo: "Mundo islâmico",
  nasc: "c. 1380", morte: "1429", local: "Kashan", hoje: "Irã", mapa: [33.985, 51.41],
  capa: "kashi1", retrato: "Cópia de 1656 de A Chave da Aritmética. Não há retrato feito em vida.",
  resumo: "Estudou na pobreza, de cidade em cidade, e virou o maior calculador do seu tempo. Em 1424, achou o π com dezesseis casas. Também explicou os números com vírgula em um livro feito para ensinar.",
  historia: [
    ["Pobreza e estrelas", "Cresceu durante as conquistas de Tamerlão, em tempos de miséria. Mudava de cidade em cidade, estudando. A primeira data certa de sua vida é um eclipse da Lua que observou em 2 de junho de 1406."],
    ["Samarcanda", "O príncipe Ulugh Beg, ele mesmo astrônomo, criou uma escola e um observatório e chamou uns sessenta sábios. Al-Kashi era o melhor deles e trabalhava ao lado do príncipe."],
    ["Cartas ao pai", "Escrevia ao pai contando as reuniões, os problemas que só ele resolvia e a obra do observatório. Não sabia os modos da corte, e o príncipe não se importava."]
  ],
  conceitos: [
    ["Dobrar até acertar", "Um polígono dentro do círculo quase dá a volta. Dobre os lados e ele cola mais. Al-Kashi parou em 805.306.368 lados. Dobre e conte as casas certas.", "casas"],
    ["Quanta precisão é bastante?", "Ele queria que, num círculo 600 mil vezes maior que a Terra, o erro fosse menor que a grossura de um fio de crina de cavalo."],
    ["A vírgula ganha explicação", "A Chave da Aritmética, de 1427, mostra como contar com décimos, centésimos e milésimos. O livro ensinava astrônomos, construtores, contadores e comerciantes."]
  ],
  fatos: [
    ["fato", "Na França, a lei dos cossenos é chamada às vezes de teorema de Al-Kashi."],
    ["fato", "Seu recorde do π durou quase 200 anos."],
    ["fato", "Calculou a área das cúpulas e dos enfeites em forma de colmeia das mesquitas."],
    ["tradicao", "Que inventou as frações decimais. Ele as explicou muito bem, mas Al-Samawal e outros já as usavam."]
  ],
  filosofia: ["Para que tanta precisão?", "Ninguém precisa de dezesseis casas para fazer uma roda. O que nos leva a ir além do que é útil?"],
  galeria: ["kashi2", "kashi3"],
  videos: [["1vctcU6MOug", "Como este matemático calculou Pi com precisão impressionante em 1424", "Hikmah Archive Português", "7 min"]],
  cartoes: [["Quantas casas do π Al-Kashi calculou?", "Dezesseis, em 1424."], ["O que ensina A Chave da Aritmética?", "Contas para o trabalho, inclusive com frações decimais."], ["Quem era Ulugh Beg?", "O príncipe astrônomo de Samarcanda que o convidou."]],
  quiz: [["Ao dobrar os lados do polígono, o erro do π…", ["dobra", "fica igual", "cai para uns {1/4}", "vira zero"], 2, "Cada duplicação divide o erro por quatro, aproximadamente."],
    ["Em que cidade ele fez seu melhor trabalho?", ["Samarcanda", "Bagdá", "Cairo", "Isfahan"], 0, "Na escola de Ulugh Beg."],
    ["O décimo de hora vale…", ["10 minutos", "1 minuto", "6 minutos", "60 segundos"], 2, "60 ÷ 10 = 6 minutos."]],
  fontes: [MT("Al-Kashi"), { t: "MacTutor: uma história do π (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/" }]
},
{
  id: "pacioli", nome: "Luca Pacioli", chamada: "O frade amigo de Leonardo da Vinci", quem: "Frade franciscano e professor", povo: "Itália",
  nasc: "c. 1445", morte: "1517", local: "Sansepolcro", hoje: "Itália", mapa: [43.5701, 12.1441],
  capa: "pacioli1", retrato: "Pintura de cerca de 1495, atribuída a Jacopo de’ Barbari.",
  resumo: "Reuniu em italiano, para todos, a matemática do seu tempo. Espalhou pela Europa o jeito de registrar dinheiro em duas colunas e escreveu um livro sobre proporção com desenhos de Leonardo da Vinci.",
  historia: [
    ["Tutor em Veneza", "Ainda jovem, foi morar na casa de um rico comerciante para ensinar seus três filhos. Ali aprendeu também como funcionam os negócios. Depois se tornou frade franciscano."],
    ["O livro de 600 páginas", "Em 1494, publicou a Suma: aritmética, álgebra, geometria, tabelas de moedas e as contas dos mercadores. Tinha pouco de novo, e ele dizia de quem aprendera cada coisa. Era em italiano, não em latim."],
    ["Dois amigos em fuga", "Em Milão, conheceu Leonardo da Vinci, que desenhou os sólidos do livro A Divina Proporção. Quando os franceses tomaram a cidade, em 1499, os dois fugiram juntos e dividiram uma casa em Florença."]
  ],
  conceitos: [
    ["Tudo tem dois lados", "Cada negócio aparece duas vezes: no que você tem e em de onde aquilo veio. As duas colunas têm sempre a mesma altura. Acompanhe uma padaria.", "balanco"],
    ["A divina proporção", "Corte um segmento de modo que o todo esteja para a parte maior como a maior está para a menor. A razão é cerca de 1,618. É o número de ouro."],
    ["O jogo interrompido", "Dois jogadores param antes do fim. Como dividir o prêmio? Pacioli errou a resposta. Pascal e Fermat acertaram uns 160 anos depois, e daí nasceu a probabilidade."]
  ],
  fatos: [
    ["fato", "Os desenhos dos sólidos em A Divina Proporção são de Leonardo da Vinci."],
    ["fato", "Escreveu também sobre xadrez e uma coleção de passatempos matemáticos."],
    ["tradicao", "Ser o pai da contabilidade. Ele a publicou e espalhou, mas os mercadores italianos já usavam as duas colunas."],
    ["tradicao", "Que roubou o trabalho do pintor Piero della Francesca, como acusou Vasari. Ele usou muito desse trabalho, mas citava suas fontes."]
  ],
  filosofia: ["Quem ensina precisa ser original?", "Pacioli dizia de quem havia aprendido cada coisa. Explicar bem o que outros descobriram é uma obra menor?"],
  galeria: ["pacioli2", "pacioli3"],
  videos: [["JqBay49SR_8", "Luca Pacioli e a Suma da Aritmética, de 1494", "GCoelho", "2 min"]],
  cartoes: [["O que são as partidas dobradas?", "Registrar cada negócio em dois lugares, com o mesmo valor."], ["Quem desenhou os sólidos de A Divina Proporção?", "Leonardo da Vinci."], ["Quanto vale, mais ou menos, o número de ouro?", "1,618."]],
  quiz: [["A padaria compra 60 de farinha em dinheiro. O total do que ela tem…", ["não muda", "sobe 60", "cai 60", "dobra"], 0, "Sai dinheiro, entra farinha do mesmo valor."],
    ["Em que língua ele escreveu a Suma?", ["Latim", "Grego", "Italiano", "Francês"], 2, "Assim, os comerciantes podiam ler."],
    ["Que problema ele tentou e errou?", ["O volume da esfera", "A divisão do prêmio num jogo interrompido", "A raiz de 2", "O valor do π"], 1, "Pascal e Fermat resolveram em 1654."]],
  fontes: [MT("Pacioli"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/luca-pacioli/" }]
},
{
  id: "tartaglia", nome: "Niccolò Tartaglia", chamada: "Guardou uma fórmula em versos", quem: "Professor de matemática", povo: "Itália",
  nasc: "1500", morte: "1557", local: "Bréscia", hoje: "Itália", mapa: [45.5416, 10.2118],
  capa: "tartaglia1", retrato: "Gravura antiga.",
  resumo: "Um menino pobre, ferido na guerra, que aprendeu sozinho e venceu um duelo de equações. Perdeu o segredo e a paz. Também estudou o voo das balas de canhão e pôs Euclides em italiano.",
  historia: [
    ["A ferida e o apelido", "O pai, que entregava cartas a cavalo, foi assassinado quando ele tinha seis anos. Aos doze, no saque de Bréscia, um soldado francês cortou-lhe o rosto. A mãe o salvou com seus cuidados. Ficou com dificuldade para falar, e daí veio o apelido: gago."],
    ["Trinta contra trinta", "Em 1535, ele e Fior trocaram trinta problemas cada um. Os de Fior eram todos de um só tipo de equação. Na madrugada de 13 de fevereiro, Tartaglia achou o método e resolveu tudo em menos de duas horas."],
    ["O segredo perdido", "Em 1539, contou a fórmula a Cardano, em forma de poema, sob juramento. Cardano publicou em 1545, com crédito. Em 1548, Tartaglia debateu em Milão com Ferrari, aluno de Cardano, e foi embora no primeiro dia. Morreu pobre, em Veneza."]
  ],
  conceitos: [
    ["O melhor ângulo do canhão", "Em 1537, ele afirmou que a bala vai mais longe quando o canhão aponta a 45°. Teste outros ângulos.", "tiro"],
    ["A equação do duelo", "Equações como x³ + 6x = 20. Aqui a resposta é 2, pois 8 + 12 = 20. O difícil era ter um método que servisse sempre, mesmo quando a resposta não é inteira."],
    ["Euclides para quem não lê latim", "Em 1543, publicou os Elementos em italiano, a primeira tradução impressa para uma língua moderna. Galileu estudou por textos dele."]
  ],
  fatos: [
    ["fato", "Usava barba para esconder as cicatrizes."],
    ["fato", "Escreveu as primeiras tabelas de tiro de canhão."],
    ["fato", "Quem primeiro resolveu a cúbica foi Scipione del Ferro, que guardou segredo até a morte."],
    ["tradicao", "Que Cardano o traiu. Ele quebrou o que prometera, mas deu crédito e já tinha visto a solução de Del Ferro."]
  ],
  filosofia: ["De quem é uma descoberta?", "Tartaglia escondeu, Cardano espalhou. O conhecimento pertence a quem achou primeiro ou a quem o entrega a todos?"],
  galeria: ["tartaglia3", "tartaglia4"],
  videos: [["K70MQ6kf7lE", "Existe um “Bhaskara” do 3º grau?", "Principia Matemática", "10 min"]],
  cartoes: [["O que quer dizer Tartaglia?", "Gago. O nome dele era Niccolò Fontana."], ["Com que ângulo a bala vai mais longe, sem contar o ar?", "45°."], ["Como ele guardou a fórmula da cúbica?", "Num poema."]],
  quiz: [["Qual a solução de x³ + 6x = 20?", ["1", "2", "3", "4"], 1, "8 + 12 = 20."],
    ["Quem resolveu a cúbica primeiro?", ["Tartaglia", "Cardano", "Ferrari", "Del Ferro"], 3, "Scipione del Ferro, que só contou a um aluno."],
    ["Ele foi o primeiro a imprimir em língua moderna…", ["os Elementos de Euclides", "o Almagesto", "a Bíblia", "o Liber abaci"], 0, "Em italiano, em 1543."]],
  fontes: [MT("Tartaglia"), { t: "MacTutor: Tartaglia contra Cardano (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Tartaglia_v_Cardan/" }]
},
{
  id: "nunes", nome: "Pedro Nunes", chamada: "O matemático das grandes navegações", quem: "Cosmógrafo-mor de Portugal", povo: "Portugal",
  nasc: "1502", morte: "1578", local: "Alcácer do Sal", hoje: "Portugal", mapa: [38.3725, -8.5144],
  capa: "nunes1", retrato: "Gravura antiga.",
  resumo: "Ensinou pilotos, príncipes e o homem que chefiou a primeira expedição de colonização do Brasil. Descobriu que seguir sempre o mesmo rumo da bússola desenha uma espiral no globo.",
  historia: [
    ["Da medicina ao mar", "Estudou em Salamanca e tornou-se doutor em medicina. Mas foi a matemática que o levou à corte: em 1529, o rei o nomeou cosmógrafo do reino, com a tarefa de ensinar navegação."],
    ["O aluno que veio ao Brasil", "A partir de 1527, ensinou navegação a Martim Afonso de Sousa, que em 1530 comandou a primeira expedição enviada para colonizar o Brasil. Um pouco da nossa história passou pela sala dele."],
    ["Coimbra", "Em 1544, assumiu a cadeira de matemática da Universidade de Coimbra, criada para as necessidades da navegação. Ficou até 1562. Escreveu também um livro de álgebra, em castelhano, e poesia."]
  ],
  conceitos: [
    ["A curva do rumo constante", "Um navio que segue sempre o mesmo ângulo da bússola não anda em linha reta: faz uma espiral em direção ao polo. Mude o rumo e veja.", "rumo"],
    ["Dois caminhos", "O caminho mais curto entre dois portos é um arco de círculo máximo, e nele o rumo muda o tempo todo. O de rumo fixo é mais longo, mas muito mais fácil de seguir."],
    ["O nónio", "Para ler frações de grau, ele traçou 45 arcos no instrumento: um dividido em 90 partes, o seguinte em 89, depois 88, até 46. Quase sempre alguma marca coincide."]
  ],
  fatos: [
    ["fato", "Respondeu a um príncipe qual é o dia de crepúsculo mais curto do ano, e daí saiu um livro inteiro."],
    ["fato", "Mostrou os erros de um francês famoso que dizia ter quadrado o círculo."],
    ["tradicao", "Que foi professor de Clavius, o homem do nosso calendário. Clavius estudou em Coimbra, e é bem possível."],
    ["fato", "Vinha provavelmente de família judia. Netos seus foram presos pela Inquisição."]
  ],
  filosofia: ["Que caminho seguir?", "O mais curto pede ajustes o tempo todo. O de rumo fixo é mais longo e mais simples. Na vida, qual dos dois você costuma escolher?"],
  galeria: ["nunes2", "nunes3", "nunes4"],
  videos: [["SdihHVrvhyk", "Isto é Matemática: o milimétrico Pedro Nunes", "sigma3web", "7 min"]],
  cartoes: [["O que é a loxodromia, ou linha de rumo?", "A curva de quem segue sempre o mesmo ângulo da bússola."], ["Qual a ligação de Pedro Nunes com o Brasil?", "Ensinou navegação a Martim Afonso de Sousa."], ["Para que servia o nónio?", "Para ler frações de grau nos instrumentos."]],
  quiz: [["No globo, um rumo fixo entre o norte e o leste desenha…", ["uma reta", "um círculo", "uma espiral", "um quadrado"], 2, "Ela se enrola em direção ao polo."],
    ["O caminho mais curto entre dois pontos do globo é…", ["um arco de círculo máximo", "a linha de rumo", "um paralelo", "o equador"], 0, "É o que os aviões tentam seguir."],
    ["Quem aprendeu navegação com ele antes de vir ao Brasil?", ["Cabral", "Martim Afonso de Sousa", "Vasco da Gama", "Anchieta"], 1, "Martim Afonso veio na expedição de 1530."]],
  fontes: [MT("Nunes"), { t: "Projeto Galileo, Universidade Rice (em inglês)", u: "https://galileo.library.rice.edu/Catalog/NewFiles/nunez.html" }]
},
{
  id: "galileu", nome: "Galileu Galilei", chamada: "Leu o universo em língua matemática", quem: "Matemático, físico e astrônomo", povo: "Itália",
  nasc: "1564", morte: "1642", local: "Pisa", hoje: "Itália", mapa: [43.7228, 10.4017],
  capa: "galileu1", retrato: "Pintura de Justus Sustermans.",
  frase: ["Está escrito em língua matemática, e seus caracteres são triângulos, círculos e outras figuras geométricas.", "Galileu, sobre o universo, em O Ensaiador, 1623"],
  resumo: "Mediu a queda com bolas rolando em rampas, apontou uma luneta para o céu e viu luas em volta de Júpiter. Por defender que a Terra se move, terminou a vida preso em casa.",
  historia: [
    ["O filho que não quis ser médico", "O pai, músico, sonhava com um filho doutor. Galileu largou a medicina sem diploma, depois de assistir a aulas sobre Euclides. O professor delas, Ricci, tinha sido aluno de Tartaglia."],
    ["Dois meses que mudaram o céu", "Em 1609, ouviu falar de um tubo que aproximava as coisas e construiu os seus, cada vez melhores. Naquele inverno, viu montanhas na Lua, estrelas na Via Láctea e quatro luas em volta de Júpiter."],
    ["O julgamento", "Em 1633, a Inquisição o condenou por defender o movimento da Terra. Ficou em prisão domiciliar até morrer. Ali escreveu seu melhor livro, que saiu da Itália escondido e foi impresso na Holanda."]
  ],
  conceitos: [
    ["A queda em câmera lenta", "Uma queda é rápida demais para medir. Numa rampa, ela fica lenta. Se no primeiro tempo a bola anda 1, depois anda 3, 5, 7. Avance o tempo.", "rampa"],
    ["O quadrado do tempo", "Some os ímpares: 1, 4, 9, 16. A distância cresce com o quadrado do tempo. No dobro do tempo, a bola anda quatro vezes mais."],
    ["Tantos quadrados quanto números", "Cada número tem um quadrado, e cada quadrado vem de um número. Então há tantos quadrados quanto números, embora pareçam menos. Galileu parou aí. Cantor continuou."]
  ],
  fatos: [
    ["fato", "Não inventou a luneta. Ele mesmo dizia que a ideia vinha de fora, mas fez as melhores do seu tempo."],
    ["fato", "Errou também: achava que as marés provavam o movimento da Terra."],
    ["tradicao", "Que soltou pesos do alto da Torre de Pisa. Quem conta é um aluno, muitos anos depois. As experiências que ele registrou foram com rampas."],
    ["lenda", "Que, ao ser condenado, murmurou “e, no entanto, ela se move”. A frase só aparece muito mais tarde."]
  ],
  filosofia: ["O que fazer com uma verdade proibida?", "Galileu renegou suas ideias para viver, e continuou escrevendo. Foi fraqueza ou sabedoria?"],
  galeria: ["galileu2", "galileu3", "galileu4"],
  videos: [["T_1QCQIBVl8", "Como Galileu conclui a lei da queda livre", "Universo Narrado", "6 min"]],
  cartoes: [["Como a distância de uma queda cresce com o tempo?", "Com o quadrado do tempo."], ["Por que Galileu usou rampas?", "Para deixar a queda lenta e poder medir."], ["O que ele viu em volta de Júpiter?", "Quatro luas."]],
  quiz: [["Se em 1 segundo a bola anda 1, em 3 segundos ela terá andado…", ["3", "6", "9", "12"], 2, "1 + 3 + 5 = 9 = 3²."],
    ["Qual a soma dos quatro primeiros ímpares?", ["16", "12", "10", "20"], 0, "1 + 3 + 5 + 7 = 16 = 4²."],
    ["Onde Galileu passou os últimos anos?", ["Numa torre", "Em Paris", "Em Pádua", "Preso em casa"], 3, "Em Arcetri, perto de Florença."]],
  fontes: [MT("Galileo"), SEP("galileo", "Galileu")]
},
{
  id: "huygens", nome: "Christiaan Huygens", chamada: "Pôs o tempo para balançar", quem: "Matemático, físico e astrônomo", povo: "Holanda",
  nasc: "1629", morte: "1695", local: "Haia", hoje: "Países Baixos", mapa: [52.0705, 4.3007],
  capa: "huygens1", retrato: "Pintura de Caspar Netscher, de 1671.",
  resumo: "Criou o relógio de pêndulo, viu a lua Titã e entendeu os anéis de Saturno. Escreveu o primeiro livro impresso de probabilidade e foi mestre de Leibniz.",
  historia: [
    ["Visitas de Descartes", "O pai era diplomata e poeta, e Descartes aparecia na casa. O menino teve professores particulares, tocava alaúde e montava máquinas."],
    ["Lentes e anéis", "Com o irmão, aprendeu a polir lentes melhores. Em 1655, descobriu uma lua de Saturno, hoje chamada Titã. Depois explicou as estranhas “orelhas” do planeta: eram um anel."],
    ["Paris e a volta para casa", "Viveu anos em Paris, na Academia de Ciências, mesmo quando a França invadiu seu país. Lá ensinou matemática ao jovem Leibniz. Doente, voltou a Haia. Seu último livro imagina vida em outros mundos."]
  ],
  conceitos: [
    ["A curva da chegada igual", "Solte duas bolinhas nesta curva, uma de cima e outra de baixo. Elas chegam ao fundo juntas. A curva se chama cicloide.", "cicloide"],
    ["Um relógio honesto", "Num pêndulo comum, um balanço grande demora um pouco mais que um pequeno. Se o peso seguir uma cicloide, o tempo é sempre igual. Foi com isso que ele sonhou um relógio para navios."],
    ["O valor de um jogo", "Em 1657, ele perguntou: quanto vale, em média, entrar neste jogo? Se você ganha 6 quando sai cara e nada quando sai coroa, vale 3. É a ideia de esperança matemática."]
  ],
  fatos: [
    ["fato", "Seu livro sobre jogos, de 1657, é o primeiro impresso sobre probabilidade."],
    ["fato", "Defendeu que a luz é uma onda, contra a opinião de Newton."],
    ["fato", "Admirava Newton, mas achava absurda a ideia de atração à distância."],
    ["tradicao", "Que inventou sozinho o relógio de pêndulo. Galileu já o tinha imaginado, e o filho dele tentou construir. Huygens foi quem conseguiu."]
  ],
  filosofia: ["O que é o tempo que o relógio mede?", "Antes do pêndulo, um relógio errava muitos minutos por dia. Medir melhor o tempo nos deu mais tempo ou mais pressa?"],
  galeria: ["huygens2", "huygens3", "huygens4"],
  videos: [["lrHF5cY248M", "A história do relógio de pêndulo (em inglês)", "Silly Vintage Watches", "8 min"]],
  cartoes: [["O que a cicloide tem de especial?", "Bolinhas soltas de alturas diferentes chegam ao fundo ao mesmo tempo."], ["O que é esperança matemática?", "O ganho médio de um jogo repetido muitas vezes."], ["O que eram as “orelhas” de Saturno?", "Um anel em volta do planeta."]],
  quiz: [["Ganho 10 se sair cara e nada se sair coroa. Em média, o jogo vale…", ["10", "0", "5", "20"], 2, "Metade das vezes 10, metade 0."],
    ["Na cicloide, a bolinha solta mais do alto chega…", ["antes", "junto com a outra", "depois", "nunca"], 1, "O caminho é maior, mas ela ganha mais velocidade."],
    ["Que grande matemático aprendeu com ele em Paris?", ["Euler", "Gauss", "Fermat", "Leibniz"], 3, "Os dois se conheceram em 1672."]],
  fontes: [MT("Huygens"), { t: "Projeto Galileo, Universidade Rice (em inglês)", u: "https://galileo.library.rice.edu/Catalog/NewFiles/huygens.html" }]
},
{
  id: "bernoulli", nome: "Jacob Bernoulli", chamada: "Encontrou a ordem escondida no acaso", quem: "Matemático", povo: "Suíça",
  nasc: "1655", morte: "1705", local: "Basileia", hoje: "Suíça", mapa: [47.5596, 7.5886],
  capa: "bernoulli1", retrato: "Pintura do irmão Nicolau Bernoulli.",
  frase: ["Embora mudada, ressurjo a mesma.", "Frase em latim que ele pediu para o túmulo"],
  resumo: "Provou que, repetindo muitas vezes, o acaso se acalma. Estudando juros, encontrou o número “e”, e abriu o caminho de uma família inteira de matemáticos, com muita briga entre irmãos.",
  historia: [
    ["Contra a vontade do pai", "A família vendia especiarias. O pai o obrigou a estudar filosofia e teologia. Ele obedeceu e se formou, mas, contra a vontade da família, estudou matemática e astronomia. Quando lhe ofereceram um cargo na igreja, recusou."],
    ["O irmão aluno, o irmão rival", "Ensinou matemática ao irmão mais novo, Johann. Juntos, foram dos primeiros a entender o cálculo de Leibniz. Depois vieram o ciúme e os ataques em público, até romperem de vez em 1697."],
    ["O livro que ficou na gaveta", "Trabalhou anos em A Arte de Conjecturar, sobre probabilidade, e morreu sem terminar. O livro saiu em 1713, oito anos depois da sua morte."]
  ],
  conceitos: [
    ["A lei dos grandes números", "Poucas moedas enganam. Muitas moedas dizem a verdade: a parte de caras se aproxima da metade. Lance e acompanhe a linha.", "moedas"],
    ["Juros a cada instante", "Um real rende 100% ao ano e vira 2. Se os juros entram duas vezes, 50% e 50%, vira 2,25. Todo mês, cerca de 2,61. A cada instante, o limite é 2,718… É o número e."],
    ["A espiral que não muda", "A espiral logarítmica, ampliada ou reduzida, continua igual a si mesma. Ele a achava quase mágica e a quis no próprio túmulo."]
  ],
  fatos: [
    ["fato", "O escultor errou: gravou no túmulo outra espiral, a de Arquimedes."],
    ["fato", "Usou pela primeira vez, em 1690, a palavra integral com o sentido do cálculo."],
    ["fato", "O irmão Johann ficou com o cargo dele na universidade e foi depois professor de Euler."],
    ["lenda", "Que, depois de muitas coroas, a cara “está devendo”. A moeda não tem memória. O que se acalma é a proporção, não a sorte."]
  ],
  filosofia: ["O acaso obedece a leis?", "Ninguém prevê a próxima moeda, mas mil moedas são quase previsíveis. Será que com as pessoas também é assim?"],
  galeria: ["bernoulli3"],
  videos: [["-wx-ZewYtwk", "A lei dos grandes números", "ProjetoSigma", "12 min"]],
  cartoes: [["O que diz a lei dos grandes números?", "Repetindo muitas vezes, a frequência se aproxima da probabilidade."], ["De que problema saiu o número e?", "Dos juros compostos calculados a cada instante."], ["Que frase ele quis no túmulo?", "Embora mudada, ressurjo a mesma."]],
  quiz: [["Saíram cinco coroas seguidas. A chance de cara agora é…", ["maior", "menor", "zero", "a mesma: {1/2}"], 3, "A moeda não lembra o que já saiu."],
    ["Quem foi aluno e depois rival de Jacob?", ["O irmão Johann", "Leibniz", "Euler", "Newton"], 0, "Romperam em 1697."],
    ["O número e vale cerca de…", ["1,618", "2,718", "3,141", "1,414"], 1, "É o limite dos juros a cada instante."]],
  fontes: [MT("Bernoulli_Jacob"), { t: "MacTutor: o número e (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/e/" }]
},
{
  id: "chatelet", nome: "Émilie du Châtelet", chamada: "Deu Newton à França", quem: "Matemática, física e tradutora", povo: "França",
  nasc: "1706", morte: "1749", local: "Paris", hoje: "França", mapa: [48.8566, 2.3522],
  capa: "chatelet1", retrato: "Pintura de Maurice Quentin de La Tour.",
  resumo: "Entrou de roupa de homem num café onde mulheres não podiam discutir ciência. Traduziu e explicou o maior livro de Newton, correndo contra a morte que pressentia.",
  historia: [
    ["Latim, esgrima e números", "Os pais lhe deram professores de línguas, esgrima e equitação. Ela gostava mesmo de matemática. Casada aos 18 anos com um militar, que quase sempre estava longe, voltou a estudar depois dos filhos."],
    ["O café proibido", "Em 1734, foi barrada no Café Gradot, em Paris, onde os matemáticos conversavam. Voltou uma semana depois, vestida de homem. Todos sabiam quem era, e ela foi servida."],
    ["Uma casa de ciência", "Com o filósofo Voltaire, encheu uma casa de campo de livros e instrumentos. Ela estudou o fogo, escreveu um livro de física e trabalhou até a noite do parto na tradução de Newton. Morreu dias depois, aos 42 anos."]
  ],
  conceitos: [
    ["O dobro da velocidade, quatro vezes o estrago", "Bolas de metal caem no barro mole. Com o dobro da velocidade, o buraco fica quatro vezes mais fundo. Mude a velocidade.", "impacto"],
    ["A força viva", "Newton media o movimento por massa vezes velocidade. Leibniz defendia a velocidade ao quadrado. Ela tomou o partido de Leibniz nessa questão. Hoje sabemos que as duas medidas são importantes, e a segunda levou à energia."],
    ["Traduzir é entender", "Ela não só passou os Princípios do latim para o francês: explicou, refez contas na linguagem do cálculo novo e mandou conferir tudo. A obra completa saiu em 1759."]
  ],
  fatos: [
    ["fato", "Foi, por muitos anos, a única tradução completa dos Princípios em francês."],
    ["fato", "Concorreu em segredo a um prêmio sobre o fogo e só contou a Voltaire depois do resultado. Nenhum dos dois ganhou."],
    ["fato", "Voltaire disse que o livro dele sobre Newton foi escrito com ela."],
    ["tradicao", "Que ela mesma repetiu a experiência das bolas no barro. A experiência é do holandês ’s Gravesande. Ela a divulgou e tirou as consequências."]
  ],
  filosofia: ["Quantos talentos ficam escondidos?", "Ela escreveu que muitas mulheres não sabem do próprio talento por causa da educação que recebem. Quem, na sua escola, ainda não descobriu o seu?"],
  galeria: ["chatelet2", "chatelet3", "chatelet4"],
  videos: [["gIOgO-zTdVs", "Mulheres na Ciência: Émilie du Châtelet", "Núcleo de Pesquisa de Ciências", "13 min"]],
  cartoes: [["Que obra Émilie du Châtelet traduziu e comentou?", "Os Princípios, de Newton."], ["Se a velocidade dobra, a energia do movimento fica…", "quatro vezes maior."], ["O que ela fez para entrar no Café Gradot?", "Voltou vestida de homem."]],
  quiz: [["Se a velocidade triplica, a energia do movimento fica…", ["3 vezes maior", "9 vezes maior", "6 vezes maior", "igual"], 1, "3² = 9."],
    ["De que língua ela traduziu Newton?", ["Do inglês", "Do grego", "Do latim", "Do italiano"], 2, "Os Princípios foram escritos em latim."],
    ["Quem dividiu com ela a casa de Cirey e os estudos?", ["Voltaire", "Descartes", "Rousseau", "Euler"], 0, "O filósofo Voltaire."]],
  fontes: [MT("Chatelet"), SEP("emilie-du-chatelet", "Émilie du Châtelet"), { t: "American Physical Society: Émilie du Châtelet (em inglês)", u: "https://aps.org/apsnews/2008/12/emilie-du-chatelet" }]
},
{
  id: "laplace", nome: "Pierre-Simon Laplace", chamada: "O céu como um relógio, o acaso como conta", quem: "Matemático e astrônomo", povo: "França",
  nasc: "1749", morte: "1827", local: "Beaumont-en-Auge, na Normandia", hoje: "França", mapa: [49.2764, 0.1083],
  capa: "laplace1", retrato: "Retrato do começo do século XIX.",
  frase: ["A teoria das probabilidades é, no fundo, só o bom senso reduzido a cálculo.", "Laplace, introdução à Teoria analítica das probabilidades"],
  resumo: "Mostrou que o movimento dos planetas cabe em equações e deu à probabilidade a forma de uma teoria. Imaginou uma inteligência que, sabendo tudo de um instante, veria o passado e o futuro.",
  historia: [
    ["Da sidra a Paris", "O pai trabalhava no comércio de sidra e queria um filho padre. Ele estudava teologia quando dois professores de matemática perceberam seu talento. Aos 19 anos ele foi para Paris, e D'Alembert logo lhe arranjou um emprego de professor."],
    ["O examinador de Napoleão", "Em 1785, como examinador da artilharia, aprovou um cadete de 16 anos chamado Napoleão Bonaparte. Anos depois, Napoleão fez dele ministro do Interior. Durou seis semanas."],
    ["Mudou com os ventos", "Atravessou a Revolução, o Império e a volta dos reis, e mudou de lado a cada vez. Isso lhe garantiu cargos e lhe custou amigos."]
  ],
  conceitos: [
    ["O demônio de Laplace", "Se você soubesse a posição e a velocidade de tudo, saberia o futuro? Mova o tempo. A segunda bola saiu quase igual à primeira, com um pequeno erro na direção. Veja o que acontece com o erro.", "demonio"],
    ["A chance de um sucesso", "Quando todos os casos são igualmente possíveis, a probabilidade é o número de casos favoráveis dividido pelo total. Ao lançar um dado, sair um número maior que 4 tem chance {2/6}, ou {1/3}."],
    ["A nuvem que virou planetas", "Em 1796, propôs que o Sol e os planetas nasceram de uma grande nuvem de gás quente que girava, esfriava e encolhia."]
  ],
  fatos: [
    ["fato", "Em cinco volumes, a Mecânica celeste reuniu e ampliou o que se sabia sobre o movimento dos astros."],
    ["fato", "Suspeitou que uma estrela muito grande poderia prender a própria luz. Hoje falamos em buracos negros."],
    ["tradicao", "Napoleão teria perguntado por que Deus não aparecia no livro. Laplace teria respondido: “Não precisei dessa hipótese”. A cena é muito contada, mas não se sabe se foi assim."],
    ["lenda", "Que a família era de camponeses pobres. O pai vivia bem, e a mãe vinha de gente com terras."]
  ],
  filosofia: ["O futuro já está escrito?", "Se tudo segue leis exatas, a nossa escolha é livre ou só parece livre? Laplace usava a probabilidade porque nós, ao contrário da inteligência que ele imaginou, não sabemos tudo."],
  galeria: ["laplace2", "laplace4"],
  videos: [["je3MelMOai4", "Pierre-Simon Laplace, o “Isaac Newton” francês", "Verve Científica", "4 min"]],
  cartoes: [["O que é o demônio de Laplace?", "Uma inteligência imaginada que, sabendo tudo de um instante, calcularia o passado e o futuro."], ["Como Laplace calculava a probabilidade?", "Casos favoráveis divididos pelo total de casos igualmente possíveis."], ["O que diz a hipótese da nebulosa?", "Que o Sol e os planetas nasceram de uma nuvem de gás que girava."]],
  quiz: [["Num dado comum, qual é a chance de sair um número maior que 4?", ["{1/6}", "{1/2}", "{1/3}", "{2/3}"], 2, "São 2 casos favoráveis (5 e 6) em 6 possíveis."],
    ["Quem Laplace examinou em 1785?", ["Napoleão", "Fourier", "Gauss", "Voltaire"], 0, "Era um cadete de 16 anos."],
    ["O demônio de Laplace precisaria conhecer…", ["só o futuro", "todas as posições e forças de um instante", "a sorte", "apenas a posição do Sol"], 1, "Com isso e as leis da natureza, calcularia todo o resto."]],
  fontes: [MT("Laplace"), SEP("determinism-causal", "o determinismo")]
},
{
  id: "hamilton", nome: "William Rowan Hamilton", chamada: "Gravou uma equação numa ponte", quem: "Matemático e astrônomo", povo: "Irlanda",
  nasc: "1805", morte: "1865", local: "Dublin", hoje: "Irlanda", mapa: [53.3498, -6.2603],
  capa: "hamilton1", retrato: "Retrato do século XIX.",
  frase: ["Um circuito elétrico pareceu se fechar, e saltou uma faísca.", "Hamilton, sobre o dia da descoberta"],
  resumo: "Procurou por anos um jeito de multiplicar pontos do espaço. A resposta veio num passeio e exigiu quebrar uma regra que parecia sagrada: a de que a ordem dos fatores não altera o produto.",
  historia: [
    ["O menino dos idiomas", "Criado por um tio professor, aos cinco anos já lia latim, grego e hebraico. Aos oito, perdeu um torneio de contas para um menino americano, e essa derrota parece ter despertado seu interesse pela matemática."],
    ["“Papai, já sabe multiplicar?”", "Ele sabia somar pontos do espaço, mas não multiplicar. Toda manhã os filhos perguntavam se já tinha conseguido. Ele respondia que não: só somar e subtrair."],
    ["16 de outubro de 1843", "Caminhava com a esposa, Helen, à beira do canal, quando entendeu: eram precisos quatro números, e não três. Pegou uma faca e riscou a fórmula na pedra da ponte Broom. O risco sumiu, mas há uma placa no lugar."]
  ],
  conceitos: [
    ["A ordem importa", "Dois dados iguais recebem os mesmos dois giros, em ordem trocada. Avance e compare as faces no final.", "giros"],
    ["Os quatérnios", "São números com quatro partes. A regra gravada na ponte é i² = j² = k² = ijk = −1. Dela sai que i · j = k, mas j · i = −k. Trocar a ordem troca o sinal."],
    ["Para que servem hoje", "Eles descrevem giros no espaço sem travar. Por isso aparecem em jogos, animação, robôs e satélites."]
  ],
  fatos: [
    ["fato", "Virou professor de astronomia da universidade aos 21 anos, antes mesmo de se formar."],
    ["fato", "Escreveu poemas a vida toda e foi amigo do poeta Wordsworth, que lhe aconselhou, com jeito, a ficar na ciência."],
    ["fato", "Achou um erro num livro de Laplace quando ainda era adolescente."],
    ["tradicao", "Conta-se que ele dominava uma língua para cada ano de idade. Sabia muitas, mas o número exato varia conforme quem conta."]
  ],
  filosofia: ["Uma regra pode ser só um costume?", "Todos achavam que a · b = b · a valia para qualquer número. Hamilton descobriu números em que não vale. Que certezas suas são regra, e quais são hábito?"],
  galeria: ["hamilton4", "hamilton5", "hamilton2"],
  videos: [["ZczVQXZVE7c", "Os quatérnios, direto da ponte em Dublin (em inglês)", "Hamish Todd", "2 min"], ["mLyyEfgS24A", "Hamilton e os quatérnions", "Felipe Acker", "3 min"]],
  cartoes: [["Que regra os quatérnios quebram?", "A comutativa: neles, a ordem dos fatores muda o produto."], ["Onde Hamilton gravou a fórmula?", "Na ponte Broom, em Dublin, em 1843."], ["Quantas partes tem um quatérnio?", "Quatro."]],
  quiz: [["Nos quatérnios, se i · j = k, então j · i é…", ["k", "−k", "0", "1"], 1, "Trocar a ordem troca o sinal."],
    ["Onde os quatérnios são usados hoje?", ["Em receitas", "Na contagem de votos", "Na gramática", "Em giros de jogos e satélites"], 3, "Eles descrevem rotações no espaço."],
    ["Em que situação da vida a ordem também importa?", ["Calçar meia e sapato", "Somar 3 e 5", "Multiplicar 2 por 7", "Juntar duas moedas"], 0, "Sapato antes da meia não dá o mesmo resultado."]],
  fontes: [MT("Hamilton"), { t: "Linda Hall Library (em inglês)", u: "https://www.lindahall.org/about/news/scientist-of-the-day/william-rowan-hamilton/" }]
},
{
  id: "weierstrass", nome: "Karl Weierstrass", chamada: "O professor de escola que arrumou o cálculo", quem: "Matemático e professor", povo: "Alemanha",
  nasc: "1815", morte: "1897", local: "Ostenfelde", hoje: "Alemanha", mapa: [51.8736, 8.0406],
  capa: "weierstrass1", retrato: "Retrato do século XIX.",
  frase: ["Um matemático que não tenha também algo de poeta nunca será um matemático completo.", "Frase atribuída a Weierstrass"],
  resumo: "Largou a faculdade e passou cerca de catorze anos ensinando em escolas do interior. Quase aos 40, publicou um artigo que surpreendeu a Europa. Seu rigor virou o padrão do cálculo.",
  historia: [
    ["A escolha errada", "O pai queria que estudasse finanças. Karl foi, mas passou quatro anos entre a esgrima e a cerveja, estudando matemática por conta própria. Saiu sem diploma e fez um curso para ser professor."],
    ["Professor de tudo", "Nas escolas, ensinou matemática, física, botânica e até ginástica. Mais tarde contou que foram anos tristes, sem colegas para conversar e sem biblioteca. Mesmo assim, pesquisava nas horas livres."],
    ["O mestre de Berlim", "Em 1854, um artigo seu lhe deu fama, um doutorado de honra e, depois, a universidade. Quando Sofia Kovalevskaya foi proibida de assistir às aulas por ser mulher, ele a ensinou em particular."]
  ],
  conceitos: [
    ["A curva toda feita de bicos", "Aproxime uma curva comum e ela vira quase uma reta. Aproxime esta e aparecem novos bicos, sem fim. Ela não se interrompe em nenhum ponto e não tem tangente em lugar algum.", "bicos"],
    ["O que é chegar perto", "“Tende a” era uma expressão vaga. Weierstrass trocou por um desafio: diga o tamanho do erro que você aceita, e eu digo quão perto é preciso chegar. Se houver resposta para todo erro, o limite existe."],
    ["Desconfiar do desenho", "Quase todos pensavam que uma curva contínua teria tangente, salvo em alguns pontos. Em 1872, ele mostrou que o olho se engana. Por isso a matemática pede prova."]
  ],
  fatos: [
    ["fato", "Entre seus alunos estão Cantor, Kovalevskaya e muitos outros nomes importantes."],
    ["fato", "Publicava pouco, pois sempre queria refazer tudo desde a base. Muito do que criou se espalhou pelos cadernos dos alunos."],
    ["fato", "Trocou mais de 160 cartas com Kovalevskaya. Depois que ela morreu, queimou as que tinha recebido."],
    ["lenda", "Que quem não brilha cedo não brilha mais. Ele tinha quase 40 anos quando o mundo ouviu falar dele."]
  ],
  filosofia: ["Ver basta para saber?", "Uma curva impossível de desenhar mostrou que a intuição tem limite. Quando você confia no que vê, e quando pede uma prova?"],
  galeria: ["weierstrass3"],
  videos: [["_NZBM4Tp2lE", "A função que todos pensavam ser impossível (em inglês)", "Dr. Will Wood", "7 min"]],
  cartoes: [["O que há de estranho na função de Weierstrass?", "É contínua, mas não tem tangente em nenhum ponto."], ["Quem ele ensinou em particular?", "Sofia Kovalevskaya, proibida de frequentar a universidade."], ["O que fazia antes da fama?", "Era professor de escola."]],
  quiz: [["Ao aproximar a curva de Weierstrass, vemos…", ["uma reta", "novos bicos", "um círculo", "nada"], 1, "Os bicos aparecem em qualquer escala."],
    ["Além de matemática, ele deu aula de…", ["ginástica", "culinária", "teatro", "pintura"], 0, "E também de física e botânica."],
    ["Uma curva contínua é aquela que…", ["é sempre reta", "nunca sobe", "se fecha", "não tem interrupções"], 3, "Dá para percorrê-la sem dar saltos."]],
  fontes: [MT("Weierstrass"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Karl_Weierstrass" }]
},
{
  id: "dedekind", nome: "Richard Dedekind", chamada: "Tapou os buracos da reta", quem: "Matemático", povo: "Alemanha",
  nasc: "1831", morte: "1916", local: "Braunschweig", hoje: "Alemanha", mapa: [52.2689, 10.5268],
  capa: "dedekind2", retrato: "Fotografia do começo do século XX.",
  resumo: "Último aluno de Gauss, viveu quase toda a vida na cidade natal. Preparando uma aula, percebeu que ninguém sabia dizer direito o que é um número como √2. Resolveu com um corte.",
  historia: [
    ["Uma dúvida de professor", "Em 1858, em Zurique, ia ensinar cálculo pela primeira vez. Notou que a base da matéria se apoiava em desenhos. A ideia do corte veio em 24 de novembro, dia que ele anotou. Só publicou em 1872."],
    ["Amigos e livros", "Aprendeu muito com Dirichlet, com quem conversava quase todo dia. Depois cuidou da edição das obras de Gauss, Dirichlet e Riemann, um trabalho paciente em favor dos outros."],
    ["Aliado do infinito", "Em 1872, numas férias na Suíça, conheceu Cantor. Os dois trocaram ideias sobre o infinito quando quase ninguém queria ouvir falar disso."]
  ],
  conceitos: [
    ["O corte", "As frações parecem encher a reta. Separe as que têm quadrado menor que 2 das que têm quadrado maior. Aumente o denominador: os dois lados se aproximam, mas nenhuma fração cai no meio. Esse corte é a √2.", "corte"],
    ["O que é um conjunto infinito", "Dedekind virou o problema em definição: infinito é o conjunto que tem o mesmo tamanho de uma parte dele. Os números 1, 2, 3… e os pares 2, 4, 6… combinam um a um."],
    ["Os ideais", "Em certos números, a fatoração em primos deixa de ser única. Ele criou os ideais, conjuntos que devolvem a ordem. Emmy Noether construiu sua álgebra sobre essa ideia."]
  ],
  fatos: [
    ["fato", "Nunca se casou e viveu com uma irmã a maior parte da vida adulta."],
    ["fato", "Foi um dos primeiros a dar aula sobre a teoria de Galois numa universidade."],
    ["fato", "Seu livro de 1888 tem um título que é uma pergunta: O que são e para que servem os números?"],
    ["lenda", "Que as frações preenchem a reta porque há sempre outra entre duas delas. Mesmo assim, faltam pontos: a √2 é um deles."]
  ],
  filosofia: ["Os números são descobertos ou criados?", "Dedekind dizia que os números são criações livres do espírito humano. Se é assim, por que não podemos fazer 2 + 2 dar 5?"],
  galeria: ["dedekind1", "dedekind3", "dedekind4"],
  videos: [["6PD0Pt-Svs8", "Corte de Dedekind: a construção dos números reais", "Matemática Universitária com Professor Renan Lima", "12 min"]],
  cartoes: [["O que é um corte de Dedekind?", "Uma divisão das frações em dois grupos, um todo abaixo do outro. Cada corte marca um número real."], ["Como Dedekind define conjunto infinito?", "O que combina um a um com uma parte dele mesmo."], ["De quem ele foi o último aluno?", "De Gauss."]],
  quiz: [["Que número fica no corte entre as frações de quadrado menor e maior que 2?", ["1,4", "2", "{3/2}", "√2"], 3, "Nenhuma fração tem quadrado igual a 2."],
    ["O que levou Dedekind ao corte?", ["Uma aposta", "A preparação de uma aula", "Um eclipse", "Um jogo de cartas"], 1, "Ele ia ensinar cálculo pela primeira vez."],
    ["Qual destes números é irracional?", ["0,25", "{7/3}", "√2", "−5"], 2, "Os outros podem ser escritos como fração."]],
  fontes: [MT("Dedekind"), SEP("dedekind-foundations", "Dedekind e os fundamentos")]
},
{
  id: "russell", nome: "Bertrand Russell", chamada: "Uma pergunta que abalou a lógica", quem: "Filósofo, lógico e matemático", povo: "Reino Unido",
  nasc: "1872", morte: "1970", local: "Trelleck, no País de Gales", hoje: "Reino Unido", mapa: [51.7447, -2.7253],
  capa: "russell1", retrato: "Fotografia de 1954.",
  frase: ["A matemática possui não só a verdade, mas a suprema beleza.", "Russell, Misticismo e lógica"],
  resumo: "Achou uma contradição no alicerce da matemática e passou dez anos tentando consertar. Ganhou o Nobel de Literatura e foi preso duas vezes por defender a paz.",
  historia: [
    ["Criado pela avó", "Neto de um primeiro-ministro, perdeu a mãe aos dois anos e o pai aos três. Foi educado em casa pela avó. Em Cambridge, estudou matemática e filosofia."],
    ["A carta a Frege", "Em 1901, encontrou um paradoxo na ideia de conjunto. No ano seguinte, contou a Gottlob Frege, que estava com um livro sobre os fundamentos da aritmética no prelo. Frege reconheceu, com honestidade, que a base do seu trabalho tinha caído."],
    ["Um pacifista teimoso", "Perdeu o emprego em Cambridge por se opor à Primeira Guerra e, em 1918, passou meses na prisão, onde escreveu um livro. Em 1961, com 89 anos, foi preso de novo, num protesto contra as bombas nucleares."]
  ],
  conceitos: [
    ["O barbeiro da aldeia", "Numa aldeia, o barbeiro faz a barba de todos os homens que não se barbeiam, e só deles. Quem faz a barba do barbeiro? Escolha uma resposta.", "barbeiro"],
    ["O paradoxo de verdade", "Pense no conjunto de todos os conjuntos que não contêm a si mesmos. Ele contém a si mesmo? Se sim, então não. Se não, então sim. Nem todo “conjunto de tudo que…” pode existir."],
    ["Provar que 1 + 1 = 2", "Com Whitehead, tentou construir a matemática só com lógica, nos Principia Mathematica. A prova de que 1 + 1 = 2 aparece na página 83 do segundo volume."]
  ],
  fatos: [
    ["fato", "Recebeu o Nobel de Literatura em 1950."],
    ["fato", "Em 1955, lançou com Einstein um manifesto contra as armas nucleares."],
    ["fato", "O paradoxo levou à criação de regras mais cuidadosas para os conjuntos, usadas até hoje."],
    ["lenda", "Que a história do barbeiro foi inventada por ele. Alguém lhe sugeriu, e ele achava que não era a mesma coisa que o seu paradoxo."]
  ],
  filosofia: ["É bom duvidar da base?", "Russell procurava certeza e encontrou uma rachadura. Mostrar um erro no trabalho de alguém é um ataque ou um presente?"],
  galeria: ["russell4", "russell2", "russell5"],
  videos: [["fpXlGqhO2Fk", "O paradoxo que quebrou a matemática", "Ciência Todo Dia", "11 min"]],
  cartoes: [["O que pergunta o paradoxo de Russell?", "Se o conjunto dos conjuntos que não contêm a si mesmos contém a si mesmo."], ["Que obra Russell escreveu com Whitehead?", "Principia Mathematica, uma tentativa de tirar a matemática da lógica."], ["Que prêmio Russell ganhou em 1950?", "O Nobel de Literatura."]],
  quiz: [["Um barbeiro que barbeia todos os que não se barbeiam, e só eles…", ["barbeia a si mesmo", "não pode existir", "não tem barba", "são dois homens"], 1, "Se ele se barbeia, não pode se barbear. Se não se barbeia, tem de se barbear. É uma contradição."],
    ["Para quem Russell escreveu contando o paradoxo?", ["Hilbert", "Cantor", "Frege", "Gödel"], 2, "A carta é de 1902."],
    ["Por que Russell foi preso?", ["Por dívidas", "Por plágio", "Por espionagem", "Por protestar contra a guerra"], 3, "Em 1918 e em 1961."]],
  fontes: [MT("Russell"), SEP("russell-paradox", "o paradoxo de Russell"), SEP("principia-mathematica", "Principia Mathematica")]
},
{
  id: "neumann", nome: "John von Neumann", chamada: "Do jogo ao computador", quem: "Matemático", povo: "Hungria e Estados Unidos",
  nasc: "1903", morte: "1957", local: "Budapeste", hoje: "Hungria", mapa: [47.4979, 19.0402],
  capa: "neumann1", retrato: "Fotografia de Los Alamos, dos anos 1940.",
  frase: ["Se as pessoas não acreditam que a matemática é simples, é só porque não percebem como a vida é complicada.", "Von Neumann"],
  resumo: "Lia listas telefônicas e as repetia de memória. Criou a teoria dos jogos, deu base à física quântica e descreveu a organização que os computadores usam até hoje. Também trabalhou na bomba atômica.",
  historia: [
    ["O menino de Budapeste", "Aos seis anos, fazia piadas com o pai em grego antigo. As visitas escolhiam uma página da lista telefônica, ele lia algumas vezes e depois respondia de quem era cada número."],
    ["Química para agradar o pai", "O pai temia que matemática não desse dinheiro. Ele então se formou em engenharia química em Zurique e, no mesmo ano de 1926, tornou-se doutor em matemática em Budapeste."],
    ["O lado sombrio", "Nos Estados Unidos, trabalhou no projeto da bomba atômica e fez cálculos para a que caiu em Nagasaki. Depois, usou a mesma energia para criar computadores. Morreu de câncer aos 53 anos."]
  ],
  conceitos: [
    ["Eu corto, você escolhe", "Você corta o bolo, e o outro pega o pedaço maior. Onde cortar? Procure o corte em que o seu pior resultado é o melhor possível. Essa é a ideia do minimax, de 1928.", "bolo"],
    ["Programa também é dado", "No relatório de 1945, ele descreve uma máquina que guarda as contas e as instruções na mesma memória. Por isso o seu celular troca de tarefa sem trocar de peças."],
    ["Dividir para ordenar", "Para pôr muitas fichas em ordem, divida em duas pilhas, ordene cada uma e depois junte, comparando as de cima. Ele criou esse método em 1945, e ainda é usado."]
  ],
  fatos: [
    ["fato", "Foi um dos primeiros professores do Instituto de Estudos Avançados de Princeton, junto com Einstein."],
    ["fato", "George Pólya dizia que Johnny foi o único aluno de quem teve medo: ele resolvia no fim da aula problemas que ninguém tinha resolvido."],
    ["fato", "A ideia do computador com programa na memória nasceu em grupo. Eckert e Mauchly, que construíram as máquinas, também trabalharam nela."],
    ["tradicao", "Contam que resolvia de cabeça, somando infinitas parcelas, um problema que tinha um atalho simples."]
  ],
  filosofia: ["Quem descobre responde pelo uso?", "A mesma mente ajudou a fazer a bomba e o computador. Um cientista deve pensar no que farão com a sua descoberta?"],
  galeria: ["neumann6", "neumann2", "neumann4"],
  videos: [["zin63cLEUM4", "John von Neumann", "Verve Científica", "4 min"]],
  cartoes: [["O que é a estratégia minimax?", "Escolher a jogada em que o pior resultado possível é o menos ruim."], ["O que guarda a memória na arquitetura de Von Neumann?", "Os dados e também o programa."], ["Que teoria ele criou para estudar decisões?", "A teoria dos jogos."]],
  quiz: [["Você corta o bolo, e o outro escolhe. O melhor é cortar…", ["um pedaço bem pequeno", "ao acaso", "bem no meio", "em três"], 2, "Assim você garante a metade."],
    ["No computador que ele descreveu, o programa fica…", ["na memória, com os dados", "num livro", "na tela", "no teclado"], 0, "Por isso a mesma máquina faz tarefas diferentes."],
    ["Em que ele se formou para agradar o pai?", ["Direito", "Medicina", "Música", "Engenharia química"], 3, "Em Zurique, em 1926."]],
  fontes: [MT("Von_Neumann"), SEP("game-theory", "a teoria dos jogos")]
},
{
  id: "kolmogorov", nome: "Andrei Kolmogorov", chamada: "Deu regras claras ao acaso", quem: "Matemático e educador", povo: "Rússia",
  nasc: "1903", morte: "1987", local: "Tambov", hoje: "Rússia", mapa: [52.7212, 41.4523],
  capa: "kolmogorov1", retrato: "Fotografia do século XX.",
  frase: ["A teoria das probabilidades pode e deve ser desenvolvida a partir de axiomas, do mesmo modo que a geometria e a álgebra.", "Kolmogorov, 1933"],
  resumo: "Em 1933, fez pela probabilidade o que Euclides fez pela geometria: escolheu poucas regras e tirou delas todo o resto. Depois dedicou anos a uma escola para jovens.",
  historia: [
    ["O menino que viu um padrão", "A mãe morreu no parto, e quem o criou foi a tia Vera. Aos seis anos notou sozinho que 1 = 1², 1 + 3 = 2², 1 + 3 + 5 = 3², e assim por diante."],
    ["Trem, história e matemática", "Trabalhou como condutor de trem. Na universidade, escreveu um estudo sobre a Rússia antiga. O professor teria dito que, em história, uma prova só não basta: são precisas dez. Ele preferiu a ciência em que uma basta."],
    ["A escola", "Nos anos 1960, ajudou a criar em Moscou um internato para estudantes talentosos. Dava aula, escrevia os livros e ainda levava a turma para caminhar, ouvir música e ler poesia."]
  ],
  conceitos: [
    ["Probabilidade é como área", "O quadrado inteiro vale 1. Cada acontecimento é um pedaço dele. Aproxime os dois retângulos: ao somar, a parte comum seria contada duas vezes, e por isso é preciso tirar uma.", "uniao"],
    ["As três regras", "Nenhuma probabilidade é negativa. A do que certamente acontece é 1. Se duas coisas não podem ocorrer juntas, a chance de uma ou outra é a soma. O resto sai daí."],
    ["Quanto custa descrever?", "“01” repetido mil vezes cabe numa frase curta. Uma sequência sorteada não tem resumo. Para Kolmogorov, o tamanho da menor descrição mede a complexidade."]
  ],
  fatos: [
    ["fato", "Estudou também a turbulência, o redemoinho da água e do ar, em dois artigos de 1941 que são citados até hoje."],
    ["fato", "Aos 19 anos, criou um exemplo que surpreendeu os especialistas e fez seu nome correr o mundo."],
    ["fato", "Estudou com números o ritmo dos versos do poeta Púchkin."],
    ["lenda", "Que o acaso não tem regra. Um lance não se prevê, mas as chances obedecem a leis exatas."]
  ],
  filosofia: ["O que é, afinal, o acaso?", "Os axiomas dizem como calcular as chances, mas não dizem o que elas são. Uma moeda no ar é mesmo sorte, ou só falta informação?"],
  galeria: ["kolmogorov5", "kolmogorov3", "kolmogorov4"],
  videos: [["giflJczWOqs", "O matemático que transformou a probabilidade (em inglês)", "MigOroEdu", "14 min"]],
  cartoes: [["Qual é a probabilidade do que certamente acontece?", "1, ou 100%."], ["Como se calcula a chance de A ou B?", "P(A) + P(B) − P(A e B)."], ["O que Kolmogorov fez em 1933?", "Construiu a probabilidade a partir de axiomas."]],
  quiz: [["Numa turma, 50% gostam de futebol, 40% de vôlei e 20% dos dois. Quantos gostam de pelo menos um?", ["90%", "70%", "110%", "20%"], 1, "50 + 40 − 20 = 70."],
    ["Qual destes números não pode ser uma probabilidade?", ["0", "0,5", "1", "1,2"], 3, "Nenhuma passa de 1."],
    ["1 + 3 + 5 + 7 é igual a…", ["4²", "3²", "5²", "7²"], 0, "Dá 16. É o padrão que ele notou aos seis anos."]],
  fontes: [MT("Kolmogorov"), SEP("probability-interpret", "o que é probabilidade")]
},
{
  id: "erdos", nome: "Paul Erdős", chamada: "O viajante dos problemas", quem: "Matemático", povo: "Hungria",
  nasc: "1913", morte: "1996", local: "Budapeste", hoje: "Hungria", mapa: [47.4979, 19.0402],
  capa: "erdos1", retrato: "Fotografia de 1992, em Budapeste.",
  frase: ["Aqui estou. Minha mente está aberta.", "Erdős, ao chegar à casa de um colega"],
  resumo: "Sem casa fixa nem emprego fixo, viajava de um colega a outro para pensar junto. Escreveu cerca de 1.500 artigos com mais de 500 pessoas. Para ele, matemática era coisa de amigos.",
  historia: [
    ["Filho único por tristeza", "Os pais ensinavam matemática. Duas irmãs morreram de escarlatina poucos dias antes de ele nascer, e a mãe o manteve longe da escola por anos. O pai passou seis anos preso na Sibéria, onde aprendeu inglês sozinho."],
    ["Obrigado a partir", "Judeu, precisou deixar a Hungria em 1934. Muitos parentes morreram na guerra. Nos anos 1950, os Estados Unidos lhe negaram a volta ao país por quase dez anos."],
    ["Uma mala e muitos amigos", "Batia à porta de um colega, trabalhava com ele alguns dias e seguia viagem. Dava quase todo o dinheiro que ganhava a estudantes ou como prêmio por problemas que propunha."]
  ],
  conceitos: [
    ["Amigos ou estranhos", "Numa festa com seis pessoas, há sempre três que se conhecem ou três que não se conhecem. Toque nas linhas para trocar a cor e tente evitar um triângulo de uma cor só. Com cinco, dá. Com seis, nunca.", "festa"],
    ["Sempre há um primo no meio", "Entre um número e o seu dobro há sempre um primo: entre 10 e 20 estão 11, 13, 17 e 19. Já se sabia, mas aos 18 anos ele achou uma prova curta e bonita."],
    ["O número de Erdős", "Quem escreveu com ele tem número 1. Quem escreveu com um desses tem número 2. É uma brincadeira que mostra como a matemática é uma rede de pessoas."]
  ],
  fatos: [
    ["fato", "Chamava as crianças de “épsilons”, a letra grega que os matemáticos usam para coisas bem pequenas."],
    ["fato", "Falava de um Livro em que Deus guardaria as provas mais belas. Dizia que você não precisa crer em Deus, mas deve crer no Livro."],
    ["fato", "Alguns dos problemas com prêmio que deixou ainda estão abertos."],
    ["lenda", "Que é dele a frase “um matemático é uma máquina de transformar café em teoremas”. Quem disse foi seu amigo Alfréd Rényi."]
  ],
  filosofia: ["Pensamos melhor juntos?", "Muita gente imagina o gênio sozinho no quarto. Erdős fez o contrário. Que ideia sua ficou melhor depois de uma conversa?"],
  galeria: ["erdos2", "erdos3"],
  videos: [["kLd-I9ygMrw", "Erdős, o gênio nômade", "Matemática Explorada", "12 min"]],
  cartoes: [["O que garante uma festa com seis pessoas?", "Que há três que se conhecem ou três que não se conhecem."], ["O que é o número de Erdős?", "A distância até ele numa rede de pessoas que escreveram juntas."], ["O que existe sempre entre n e 2n?", "Um número primo, para n maior que 1."]],
  quiz: [["Quantas pessoas bastam para garantir três conhecidos ou três desconhecidos?", ["4", "5", "6", "10"], 2, "Com cinco ainda dá para evitar."],
    ["Qual é um primo entre 20 e 40?", ["21", "27", "39", "31"], 3, "21, 27 e 39 são divisíveis por 3."],
    ["O que era “O Livro”, para Erdős?", ["O lugar das provas mais belas", "Seu diário", "Um livro de receitas", "A lista telefônica"], 0, "Um livro imaginário, guardado por Deus."]],
  fontes: [MT("Erdos"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Paul_Erd%C5%91s" }]
},
{
  id: "shannon", nome: "Claude Shannon", chamada: "Mediu a informação", quem: "Matemático e engenheiro", povo: "Estados Unidos",
  nasc: "1916", morte: "2001", local: "Petoskey, em Michigan", hoje: "Estados Unidos", mapa: [45.3736, -84.9553],
  capa: "shannon1", retrato: "Fotografia dos Laboratórios Bell.",
  frase: ["Informação é a resolução da incerteza.", "Frase atribuída a Shannon"],
  resumo: "Mostrou que texto, som e imagem podem virar uma fila de zeros e uns, e que dá para corrigir os erros do caminho. Toda mensagem do seu celular passa por essa ideia.",
  historia: [
    ["Boole encontra o fio", "No mestrado, em 1937, percebeu que os interruptores ligados e desligados obedecem à álgebra de Boole, feita quase cem anos antes. Foi a base dos circuitos digitais."],
    ["O artigo de 1948", "Nos Laboratórios Bell, publicou Uma teoria matemática da comunicação. Antes dele, telefone, telégrafo e rádio pareciam problemas separados. Ele mostrou que todos carregam a mesma coisa: informação."],
    ["Monociclo no corredor", "À noite, andava de monociclo pelos corredores, às vezes jogando bolinhas para o alto. Com a esposa, Betty, fez um rato mecânico que aprendia o caminho de um labirinto."]
  ],
  conceitos: [
    ["Cinco perguntas bastam", "Pense num número de 1 a 31. Para cada cartela, diga se ele aparece. Com cinco respostas de sim ou não, o app descobre qual é.", "cartelas"],
    ["O que é um bit", "É a informação de uma resposta entre duas igualmente possíveis, como cara ou coroa. Com 2 bits distinguimos 4 casos; com 3, 8; com 10, 1.024."],
    ["Repetir para não errar", "Num telefone com chiado, repetimos: “B de bola”. Shannon provou que, com códigos bem escolhidos, dá para reduzir os erros quanto quisermos, até certo limite de velocidade de cada canal."]
  ],
  fatos: [
    ["fato", "A palavra “bit” aparece impressa pela primeira vez no artigo de 1948. Ele mesmo disse que a sugestão foi do colega John Tukey."],
    ["fato", "Em 1950, publicou um plano para um computador jogar xadrez."],
    ["fato", "Inventou uma calculadora que trabalhava com números romanos."],
    ["fato", "Achava que a sua teoria estava sendo usada para coisas demais, e pediu cautela."]
  ],
  filosofia: ["Informação é o mesmo que sentido?", "Para Shannon, uma piada e uma sequência sorteada podem ter os mesmos bits. O que a matemática mede e o que ela deixa de fora numa mensagem?"],
  galeria: ["shannon3", "shannon4"],
  videos: [["owIDIe6qguU", "Claude Shannon", "Verve Científica", "4 min"]],
  cartoes: [["O que é um bit?", "A informação de uma escolha entre duas opções igualmente possíveis."], ["Quantos casos se distinguem com 5 bits?", "32, que é 2 elevado a 5."], ["O que Shannon fez com a álgebra de Boole?", "Usou-a para projetar circuitos elétricos."]],
  quiz: [["Com 3 respostas de sim ou não, quantos casos você distingue?", ["3", "6", "8", "9"], 2, "2 × 2 × 2 = 8."],
    ["De quem foi a sugestão da palavra “bit”, segundo Shannon?", ["Tukey", "Turing", "Boole", "Von Neumann"], 0, "John Tukey trabalhava nos mesmos laboratórios."],
    ["O que fazia o rato mecânico dele?", ["Tocava piano", "Aprendia o caminho de um labirinto", "Somava", "Jogava damas"], 1, "Depois de explorar, ia direto ao alvo."]],
  fontes: [MT("Shannon"), SEP("information", "a informação")]
},
{
  id: "johnson", nome: "Katherine Johnson", chamada: "Calculou o caminho de volta", quem: "Matemática da Nasa", povo: "Estados Unidos",
  nasc: "1918", morte: "2020", local: "White Sulphur Springs, na Virgínia Ocidental", hoje: "Estados Unidos", mapa: [37.7965, -80.2976],
  capa: "johnson1", retrato: "Fotografia da Nasa, de 1983.",
  resumo: "Numa época em que pessoas negras não podiam sentar onde quisessem, ela perguntou, insistiu e entrou nas reuniões. Suas contas levaram astronautas ao espaço e os trouxeram para casa.",
  historia: [
    ["A família que se mudava", "Na sua cidade, a escola para crianças negras parava antes do ensino médio. Todo outono, a mãe levava os filhos para morar a cerca de 200 quilômetros, para que pudessem estudar. Katherine entrou na faculdade antes dos 15 anos."],
    ["Um professor atento", "O matemático William Claytor viu nela uma pesquisadora e criou uma disciplina só para ela. Formou-se aos 18 anos, em matemática e francês, e foi dar aula em escolas."],
    ["“Chamem a moça”", "Em 1953, entrou para o grupo de mulheres negras que faziam contas na agência que virou a Nasa. Em 1962, antes de dar a volta na Terra, John Glenn pediu que ela conferisse à mão os números do computador. Só então aceitou voar."]
  ],
  conceitos: [
    ["Subir, girar ou escapar", "Uma nave cai o tempo todo. Se vai rápido o bastante, a Terra se curva por baixo dela, e ela nunca chega ao chão. Mude a velocidade no alto e veja o caminho.", "orbita"],
    ["Começar pelo fim", "Diziam onde a cápsula devia cair, e ela calculava para trás o momento e a direção do lançamento. É assim que se resolve muita equação: do resultado até o começo."],
    ["Geometria que voa", "O voo de Alan Shepard, em 1961, foi quase uma parábola. O de Glenn foi uma elipse. São as curvas que os gregos estudaram cortando cones."]
  ],
  fatos: [
    ["fato", "Em 1960, assinou um relatório sobre órbitas. Foi a primeira vez que uma mulher da sua divisão apareceu como autora."],
    ["fato", "Trabalhou também nas contas das viagens à Lua e do ônibus espacial."],
    ["fato", "Em 2015, com 97 anos, recebeu do presidente Barack Obama a Medalha da Liberdade."],
    ["fato", "Sua história virou livro e filme: Estrelas Além do Tempo. O filme muda alguns detalhes para contar melhor."]
  ],
  filosofia: ["Quantos talentos perdemos?", "Katherine chegou longe porque a família mudava de cidade todo ano. Quantos não puderam? O que a sua escola pode fazer para não perder ninguém?"],
  galeria: ["johnson2", "johnson3", "johnson6", "johnson5"],
  videos: [["3Y8a3ko_sV0", "Katherine Johnson, a cientista que ajudou a Apollo 11", "Observatório do Terceiro Setor", "3 min"]],
  cartoes: [["O que John Glenn pediu antes de voar?", "Que Katherine Johnson conferisse à mão as contas do computador."], ["Por que uma nave em órbita não chega ao chão?", "Ela cai, mas anda tão rápido que a Terra se curva por baixo dela."], ["Que curva é uma órbita?", "Uma elipse. O círculo é um caso especial."]],
  quiz: [["Em 1962, Katherine conferiu as contas do voo de…", ["Yuri Gagarin", "Neil Armstrong", "Santos Dumont", "John Glenn"], 3, "Foi o primeiro americano a dar a volta na Terra."],
    ["Como ela planejava um lançamento?", ["Do ponto de chegada para trás", "Por sorteio", "Copiando outro voo", "Só com o computador"], 0, "Partia do lugar em que a cápsula devia cair."],
    ["Em que ela se formou?", ["Física e química", "Matemática e francês", "História", "Direito"], 1, "Aos 18 anos."]],
  fontes: [MT("Johnson_Katherine"), { t: "Nasa: biografia de Katherine Johnson", u: "https://www.nasa.gov/centers-and-facilities/langley/katherine-johnson-biography/" }]
},
{
  id: "mandelbrot", nome: "Benoit Mandelbrot", chamada: "A geometria das coisas ásperas", quem: "Matemático", povo: "Polônia, França e Estados Unidos",
  nasc: "1924", morte: "2010", local: "Varsóvia", hoje: "Polônia", mapa: [52.2297, 21.0122],
  capa: "mandelbrot1", retrato: "Fotografia de 2010, ano em que morreu.",
  frase: ["Nuvens não são esferas, montanhas não são cones, litorais não são círculos.", "Mandelbrot, A geometria fractal da natureza"],
  resumo: "Olhou para o que a geometria deixava de lado: a costa recortada, a nuvem, a couve-flor. Deu nome aos fractais e, com o computador, mostrou um mundo sem fim numa regra curta.",
  historia: [
    ["Fugas e um tio matemático", "De família judia, deixou a Polônia aos 11 anos e foi para a França, onde um tio era professor de matemática. Na guerra, viveu com medo de ser preso e estudou como pôde. Dizia que isso o ensinou a pensar por imagens."],
    ["Um dia de aula", "Entrou na famosa Escola Normal de Paris e saiu depois de um dia: não gostava da matemática sem figuras que se fazia ali. Foi para outra escola."],
    ["Liberdade na IBM", "Em 1958, foi trabalhar na IBM, nos Estados Unidos. Lá podia estudar o que quisesse: preços do algodão, ruídos de telefone, rios. Em todos achou o mesmo tipo de irregularidade."]
  ],
  conceitos: [
    ["O conjunto de Mandelbrot", "A regra cabe numa linha: eleve ao quadrado, some um número, repita. Se o resultado não fugir para longe, o ponto é pintado de escuro. Toque na borda para aproximar.", "mandel"],
    ["Quanto mede o litoral?", "Com uma régua de 100 km dá um valor. Com uma de 1 km, que entra nas baías, dá mais. Com uma de 1 m, muito mais. O comprimento depende da régua."],
    ["A parte parece o todo", "Quebre um ramo de brócolis e ele parece um brócolis pequeno. Fractal é a forma que continua cheia de detalhes quando você se aproxima."]
  ],
  fatos: [
    ["fato", "Criou a palavra “fractal” em 1975, a partir de uma palavra latina que quer dizer quebrado."],
    ["fato", "O conjunto que leva seu nome já tinha sido desenhado em 1978 por Robert Brooks e Peter Matelski. As imagens de Mandelbrot, de 1980, o tornaram famoso."],
    ["fato", "Aos 20 anos, recebeu do tio um artigo de Gaston Julia sobre o assunto e não gostou. Voltou a ele 30 anos depois."],
    ["lenda", "Que na natureza existem fractais perfeitos. A semelhança se repete algumas vezes e para. O infinito é da matemática."]
  ],
  filosofia: ["O irregular também tem ordem?", "Durante séculos, a geometria estudou formas lisas e chamou o resto de confusão. O que você chama de bagunça talvez só espere outro jeito de olhar?"],
  galeria: ["mandelbrot2", "mandelbrot3", "mandelbrot6"],
  videos: [["XHIPlHunSYk", "O que são os fractais", "BBC News Brasil", "8 min"], ["2JUAojvFpCo", "O conjunto de Mandelbrot: como funciona (em inglês)", "Jimi Sol", "4 min"]],
  cartoes: [["O que é um fractal?", "Uma forma que continua cheia de detalhes quando a aproximamos."], ["Por que o litoral não tem um comprimento certo?", "Porque ele cresce quando a régua diminui."], ["Qual é a regra do conjunto de Mandelbrot?", "Elevar ao quadrado, somar um número fixo e repetir."]],
  quiz: [["Com uma régua menor, o litoral medido fica…", ["menor", "igual", "maior", "reto"], 2, "A régua menor acompanha mais curvas."],
    ["A palavra “fractal” vem de uma que significa…", ["quebrado", "bonito", "redondo", "grande"], 0, "É parente de fração e fratura."],
    ["Comece em 0. Eleve ao quadrado e some 1, três vezes. Onde chega?", ["1", "2", "3", "5"], 3, "0 vira 1, depois 2, depois 5. O número 1 foge do conjunto."]],
  fontes: [MT("Mandelbrot"), { t: "IBM: Benoit Mandelbrot (em inglês)", u: "https://www.ibm.com/history/benoit-mandelbrot" }, { t: "Wikipédia: o conjunto de Mandelbrot (em inglês)", u: "https://en.wikipedia.org/wiki/Mandelbrot_set" }]
},
{
  id: "grothendieck", nome: "Alexander Grothendieck", chamada: "Subiu tão alto que tudo ficou simples", quem: "Matemático", povo: "Apátrida, na França",
  nasc: "1928", morte: "2014", local: "Berlim", hoje: "Alemanha", mapa: [52.52, 13.405],
  capa: "grothendieck1", retrato: "Fotografia do século XX.",
  resumo: "Menino refugiado, refez a geometria do século XX. Não atacava um problema: criava uma visão tão ampla que ele se desfazia. No auge, largou tudo por suas convicções.",
  historia: [
    ["Infância na guerra", "Filho de anarquistas, foi deixado aos cinco anos com uma família em Hamburgo. Na França, ele e a mãe ficaram presos em campos. O pai foi morto em Auschwitz. Ele estudou numa cidadezinha que escondia crianças judias."],
    ["Por que, e não só como", "Na escola, incomodava-se com livros que ensinavam a calcular volumes sem dizer o que é volume. Sozinho, na faculdade, refez uma teoria que já existia, sem saber."],
    ["A saída", "Em 1966, recusou-se a ir a Moscou receber a Medalha Fields, em protesto. Em 1970, deixou seu instituto ao saber que havia dinheiro militar. Em 1991, isolou-se numa aldeia dos Pireneus, onde viveu até morrer."]
  ],
  conceitos: [
    ["Uma equação, muitos mundos", "x² + y² = 25 é um círculo? Depende de quais números você aceita. Avance e veja a mesma equação em mundos diferentes. Para ele, a forma verdadeira é tudo isso junto.", "mundos"],
    ["A noz e o mar", "Há dois jeitos de abrir uma noz: com martelo ou deixando-a na água até a casca amolecer. Ele preferia o segundo. Em vez de força, aumentava a compreensão até o problema ceder."],
    ["O valor de uma ideia simples", "Dizia que o zero também foi um passo “infantil”, e que a matemática ficou parada por séculos porque ninguém se atreveu a dá-lo."]
  ],
  fatos: [
    ["fato", "Em 1967, deu aulas de matemática numa floresta do Vietnã, para onde a universidade tinha fugido das bombas."],
    ["fato", "Em 1988, recusou o Prêmio Crafoord. Disse que não precisava do dinheiro."],
    ["fato", "Suas ferramentas são usadas na prova do último teorema de Fermat."],
    ["tradicao", "Conta-se que, quando lhe pediram um exemplo de número primo, respondeu 57. Mas 57 é 3 × 19. Virou o “primo de Grothendieck”."]
  ],
  filosofia: ["Vale a pena largar tudo por uma convicção?", "Ele abriu mão do cargo, dos prêmios e da companhia dos colegas. Foi coerência ou exagero? Onde você poria o seu limite?"],
  galeria: ["grothendieck3", "grothendieck4"],
  videos: [["UTUIoMa1naQ", "O gênio da matemática que desapareceu (em inglês)", "Newsthink", "9 min"]],
  cartoes: [["Como Grothendieck preferia resolver problemas?", "Ampliando a teoria até a solução aparecer, como a noz que amolece na água."], ["Por que deixou seu instituto em 1970?", "Porque recebia dinheiro militar."], ["Por que 57 é o “primo de Grothendieck”?", "É uma brincadeira: 57 não é primo, é 3 × 19."]],
  quiz: [["O número 57 é…", ["primo", "divisível por 3", "par", "um quadrado"], 1, "5 + 7 = 12, que é múltiplo de 3."],
    ["Quais inteiros satisfazem x² + y² = 25?", ["2 e 3", "1 e 5", "3 e 4", "4 e 5"], 2, "9 + 16 = 25."],
    ["Por que não foi receber a Medalha Fields?", ["Por protesto", "Por doença", "Por medo de avião", "Por esquecimento"], 0, "A cerimônia foi em Moscou, em 1966."]],
  fontes: [MT("Grothendieck"), { t: "Wikipédia (em inglês)", u: "https://en.wikipedia.org/wiki/Alexander_Grothendieck" }]
},
{
  id: "robinson", nome: "Julia Robinson", chamada: "Provou que não há receita para tudo", quem: "Matemática", povo: "Estados Unidos",
  nasc: "1919", morte: "1985", local: "St. Louis, no Missouri", hoje: "Estados Unidos", mapa: [38.627, -90.1994],
  capa: "robinson1", retrato: "Fotografia de 1975.",
  frase: ["Preferiria ser lembrada, como um matemático deve ser, pelos teoremas que provei e pelos problemas que resolvi.", "Julia Robinson"],
  resumo: "Doente, perdeu dois anos de escola. Adulta, passou mais de vinte anos num problema de Hilbert. Suas ideias foram a chave da resposta: nenhum método resolve todas as equações.",
  historia: [
    ["Dois anos sem escola", "Aos nove anos teve escarlatina e depois febre reumática. Ficou um ano de cama. Com uma professora particular, três manhãs por semana, recuperou quatro séries em um ano."],
    ["Um livro e uma regra injusta", "Leu Homens da Matemática, de Bell, e descobriu que existiam matemáticos. Em Berkeley, casou-se com o professor Raphael Robinson. Pela regra da época, não pôde mais dar aula no departamento do marido."],
    ["Amizade além da fronteira", "Em 1970, o jovem russo Yuri Matiyasevich pôs a peça que faltava. Ela ficou feliz e escreveu a ele. Em plena Guerra Fria, os dois passaram a trabalhar juntos por carta."]
  ],
  conceitos: [
    ["Procurar sem saber quando parar", "Escolha um número e procure três cubos, positivos ou negativos, que somem ele. Às vezes aparece logo. Às vezes, nada. Quando desistir? Esse é o drama do décimo problema.", "cubos"],
    ["O décimo problema de Hilbert", "Em 1900, Hilbert pediu um método que dissesse, para qualquer equação de coeficientes inteiros, se ela tem solução inteira. A resposta, em 1970, foi: esse método não existe."],
    ["Não existir também se prova", "Dizer “ninguém achou” é fraco. Ela, Martin Davis, Hilary Putnam e Matiyasevich provaram algo mais forte: ninguém jamais achará."]
  ],
  fatos: [
    ["fato", "Foi a primeira matemática eleita para a Academia Nacional de Ciências dos Estados Unidos, em 1976."],
    ["fato", "Só então Berkeley lhe ofereceu o cargo de professora titular."],
    ["fato", "Foi a primeira mulher a presidir a Sociedade Americana de Matemática."],
    ["tradicao", "Pediram que descrevesse sua semana de trabalho. De segunda a quinta: tentar provar um teorema. Sexta: o teorema é falso."]
  ],
  filosofia: ["Saber o que é impossível ajuda?", "Provar que um método não existe parece uma derrota. Mas evita que alguém passe a vida procurando. Que impossível seria bom conhecer?"],
  galeria: ["robinson4"],
  videos: [["_kVY_JoSmeA", "Mulheres na matemática: Julia Bowman Robinson", "Monitoria de Matemática da EJA", "5 min"]],
  cartoes: [["O que pedia o décimo problema de Hilbert?", "Um método para saber se qualquer equação de coeficientes inteiros tem solução inteira."], ["Qual foi a resposta?", "Que esse método não existe."], ["Quem completou a prova em 1970?", "Yuri Matiyasevich, sobre o trabalho de Julia Robinson, Davis e Putnam."]],
  quiz: [["A equação 2x + 4y = 7 tem solução inteira?", ["Sim, x = 1", "Sim, x = 7", "Não, porque o lado esquerdo é sempre par", "Sim, infinitas"], 2, "2x + 4y é par, e 7 é ímpar."],
    ["A resposta ao décimo problema de Hilbert foi…", ["o método existe", "ninguém sabe", "só com computador", "o método não existe"], 3, "É um dos grandes resultados do século XX."],
    ["Como ela queria ser lembrada?", ["Pelos teoremas que provou", "Por ser a primeira mulher", "Pelos prêmios", "Por seus livros"], 0, "Ela disse isso com todas as letras."]],
  fontes: [MT("Robinson_Julia"), { t: "Agnes Scott College: biografias de mulheres matemáticas (em inglês)", u: "https://mathwomen.agnesscott.org/women/robinson.htm" }]
},
{
  id: "wiles", nome: "Andrew Wiles", chamada: "O sonho de um menino na biblioteca", quem: "Matemático", povo: "Reino Unido",
  nasc: "1953", morte: "", local: "Cambridge", hoje: "Reino Unido", mapa: [52.2053, 0.1218],
  capa: "wiles1", retrato: "Fotografia do matemático.",
  frase: ["Não sou uma pessoa que desiste de um problema.", "Andrew Wiles"],
  resumo: "Aos dez anos, achou num livro um problema que entendeu na hora e que ninguém resolvia havia três séculos. Trinta anos depois, trabalhando em segredo, conseguiu.",
  historia: [
    ["O livro da biblioteca", "Voltando da escola, parou na biblioteca do bairro e abriu um livro sobre o último teorema de Fermat. Era simples de entender e ninguém tinha a prova. Ele decidiu tentar."],
    ["Sete anos em silêncio", "Em 1986, soube que o teorema sairia de outra ideia, sobre curvas elípticas. Trabalhou em casa por cerca de sete anos e quase não contou a ninguém além da esposa."],
    ["A queda e a volta", "Em junho de 1993, anunciou a prova em Cambridge. Meses depois, acharam uma falha. Com a ajuda de Richard Taylor, lutou por um ano. Em 19 de setembro de 1994, quando ia desistir, viu a saída. Disse que foi o momento mais importante da sua vida de trabalho."]
  ],
  conceitos: [
    ["Duas listas que combinam", "De um lado, contam-se as soluções de uma equação num relógio de p horas. Do outro, abre-se um produto infinito e leem-se os coeficientes. São mundos distantes. Mude o p e compare os números.", "listas"],
    ["Uma ponte entre dois mundos", "Wiles provou que muitas curvas elípticas têm uma forma modular como par. Se Fermat estivesse errado, haveria uma curva sem par. Logo, Fermat estava certo."],
    ["A pergunta de Fermat", "3² + 4² = 5² funciona. Mas não existem inteiros positivos com x³ + y³ = z³, nem com expoente 4, 5 ou qualquer outro maior. A pergunta cabe numa linha. A prova ocupa mais de cem páginas."]
  ],
  fatos: [
    ["fato", "Tinha passado dos 40 anos, idade máxima da Medalha Fields. Em 1998, ganhou uma placa de prata especial."],
    ["fato", "Recebeu o Prêmio Abel em 2016."],
    ["fato", "Em 2001, outros matemáticos completaram a ponte para todas as curvas elípticas."],
    ["lenda", "Que ele encontrou a prova de Fermat. A dele usa ideias do século XX. Se Fermat tinha uma, ninguém sabe qual era."]
  ],
  filosofia: ["O que fazer quando se está travado?", "Wiles diz que quem faz matemática precisa aprender a gostar de estar travado. Como você reage quando um problema não anda: larga, insiste ou dá um tempo?"],
  galeria: ["wiles5", "wiles2", "wiles3"],
  videos: [["l6ev1lGq0B4", "O homem que resolveu o problema mais famoso do mundo (em inglês)", "Newsthink", "11 min"]],
  cartoes: [["O que Andrew Wiles provou?", "O último teorema de Fermat."], ["Quantos anos ele tinha quando conheceu o problema?", "Dez."], ["Que dois mundos sua prova ligou?", "O das curvas elípticas e o das formas modulares."]],
  quiz: [["Qual destas contas é verdadeira?", ["6² + 8² = 10²", "2² + 3² = 4²", "1³ + 2³ = 3³", "3³ + 4³ = 5³"], 0, "36 + 64 = 100. Com cubos, Wiles garante que nunca dá certo."],
    ["O que aconteceu depois do anúncio de 1993?", ["Nada", "Acharam uma falha na prova", "Ele se aposentou", "Fermat foi desmentido"], 1, "Foi corrigida em 1994."],
    ["Onde ele conheceu o problema?", ["Na televisão", "Num jornal", "Num livro da biblioteca", "Numa prova"], 2, "Era a biblioteca do bairro."]],
  fontes: [MT("Wiles"), { t: "MacTutor: o último teorema de Fermat", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Fermat's_last_theorem/" }]
}
];
window.EPOCAS = [
  { nome: "Os primeiros", texto: "Escribas e sacerdotes: medir, repartir, construir.", ids: ["ahmes", "baudhayana"] },
  { nome: "Grécia antiga", texto: "Nasce a pergunta “por quê?”, e com ela a demonstração.", ids: ["tales", "pitagoras", "zenao", "hipocrates", "platao", "eudoxo", "aristoteles"] },
  { nome: "O tempo de Alexandria", texto: "A geometria vira ciência organizada e mede a Terra e o céu.", ids: ["euclides", "arquimedes", "eratostenes", "apolonio", "hiparco"] },
  { nome: "Alexandria romana", texto: "O céu em círculos, os primeiros símbolos, a última mestra.", ids: ["herao", "ptolomeu", "diofanto", "papo", "hipatia"] },
  { nome: "China e Japão", texto: "Problemas do império, o enigma dos restos e um samurai dos números.", ids: ["liuhui", "zu", "qin", "seki"] },
  { nome: "Índia", texto: "O zero, os negativos, o seno e as somas infinitas.", ids: ["aryabhata", "brahmagupta", "bhaskara", "madhava"] },
  { nome: "Mundo islâmico", texto: "O encontro da Grécia com a Índia: álgebra, luz e poesia.", ids: ["alkhwarizmi", "thabit", "alhazen", "biruni", "khayyam", "tusi", "kashi"] },
  { nome: "Renascimento", texto: "Mercadores, duelos e letras no lugar de números.", ids: ["fibonacci", "pacioli", "tartaglia", "cardano", "nunes", "viete", "napier"] },
  { nome: "Século XVII", texto: "Coordenadas, acaso, movimento: nasce o cálculo.", ids: ["galileu", "kepler", "descartes", "fermat", "pascal", "huygens", "newton", "leibniz", "bernoulli"] },
  { nome: "Século das Luzes", texto: "Escrever tudo com clareza e ensinar a todos.", ids: ["chatelet", "euler", "agnesi", "lagrange", "laplace"] },
  { nome: "Século XIX", texto: "Provar o impossível, curvar o espaço, contar o infinito.", ids: ["fourier", "germain", "gauss", "cauchy", "lobachevsky", "abel", "hamilton", "galois", "weierstrass", "boole", "lovelace", "nightingale", "riemann", "dedekind", "cantor", "kovalevskaya", "poincare"] },
  { nome: "Séculos XX e XXI", texto: "Limites da razão, máquinas que calculam e um sonho de 350 anos.", ids: ["hilbert", "russell", "noether", "ramanujan", "kolmogorov", "neumann", "godel", "turing", "erdos", "shannon", "johnson", "robinson", "mandelbrot", "grothendieck", "wiles", "mirzakhani"] },
  { nome: "Brasil", texto: "De Souzinha, no tempo do Império, à Medalha Fields.", ids: ["gomesdesouza", "malbatahan", "marialaura", "marilia", "nachbin", "gomide", "manfredo", "elon", "newtondacosta", "ubiratan", "palis", "avila"] }
];
// a ordem das páginas segue a ordem das épocas
{ const ordem = window.EPOCAS.flatMap(e => e.ids); window.PESSOAS.sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id)); }
// Legendas das imagens (a licença e o autor vêm do creditos.json)
window.LEGENDAS = {
  capa: "A Escola de Atenas, de Rafael (1509 a 1511), no Vaticano. Platão e Aristóteles caminham no centro.",
  ahmes1: "Trecho do Papiro de Rhind, hoje no Museu Britânico.", ahmes2: "Cópia em traço de uma parte do papiro, com figuras de geometria. A escrita é o hierático, a letra cursiva dos escribas.",
  baudhayana1: "Réplica do altar e dos utensílios do ritual Athirathram, na Índia.", baudhayana2: "Construção do altar em forma de falcão, no estado de Kerala.",
  tales1: "Tales de Mileto, gravura de um livro sueco do século XIX.", tales2: "Ruínas de Mileto, na Turquia de hoje.",
  pitagoras1: "Pitágoras, busto dos Museus Capitolinos, em Roma.", pitagoras2: "Pitagóricos celebram o nascer do sol, de Fyodor Bronnikov (1869).", pitagoras3: "Pitágoras na Escola de Atenas, de Rafael.",
  zenao1: "Zenão de Eleia, gravura do Rijksmuseum.", zenao2: "Zenão mostra aos jovens as portas da Verdade e da Falsidade, afresco do Escorial, na Espanha.",
  platao1: "Platão, cópia romana do retrato de Silânion, Museus Capitolinos.", platao2: "A Academia de Platão, mosaico de Pompeia, hoje em Nápoles.",
  eudoxo1: "Modelo com anéis no lugar de duas das esferas de Eudoxo.", eudoxo2: "Ruínas de Cnido, na Turquia.",
  aristoteles1: "Aristóteles, cópia romana, Palácio Altemps, em Roma.", aristoteles2: "Platão e Aristóteles no centro da Escola de Atenas, de Rafael.",
  euclides1: "Papiro de Oxirrinco 29, um dos mais antigos fragmentos dos Elementos (Livro II, proposição 5).", euclides2: "O mestre com o compasso, na Escola de Atenas, de Rafael.", euclides3: "Os Elementos na primeira edição impressa, Veneza, 1482.",
  arquimedes1: "Arquimedes pensativo, de Domenico Fetti (1620).",
  arquimedes2: "Página do Palimpsesto de Arquimedes: o texto dele aparece por baixo do livro de orações.",
  arquimedes3: "A morte de Arquimedes, segundo Édouard Vimont (1846 a 1930).",
  eratostenes1: "Eratóstenes ensinando em Alexandria, de Bernardo Strozzi.",
  eratostenes2: "Eratóstenes em gravura antiga.",
  apolonio1: "Páginas das Cônicas de Apolônio, em manuscrito árabe.",
  apolonio2: "Ruínas de Perga, na Turquia.",
  apolonio3: "O teatro de Perga.",
  hiparco1: "Hiparco observando o céu, gravura do século XIX.",
  hiparco2: "O mecanismo de Anticítera, calculadora astronômica grega de engrenagens, de data próxima à de Hiparco. Museu Arqueológico Nacional de Atenas.",
  ptolomeu1: "Ptolomeu com uma esfera armilar, pintura de cerca de 1476.",
  ptolomeu2: "Mapa-múndi feito a partir da Geografia de Ptolomeu, edição do século XV.",
  ptolomeu3: "O universo com a Terra no centro, do cartógrafo português Bartolomeu Velho (1568).",
  diofanto1: "Folha de rosto da Aritmética de Diofanto, edição de 1621.",
  diofanto2: "A edição de 1670, que imprimiu a anotação de Fermat junto do problema 8 do Livro II.",
  hipatia1: "Hipátia, fotografia encenada de Julia Margaret Cameron.",
  hipatia2: "A morte de Hipátia, em gravura do século XIX. É uma cena imaginada.",
  aryabhata1: "Estátua de Aryabhata em Pune, na Índia.",
  aryabhata2: "O satélite Aryabhata, o primeiro da Índia (1975).",
  aryabhata3: "Versos do Aryabhatiya sobre o kuttaka, o “pulverizador”.",
  brahmagupta1: "Comentário de Prithudaka, do século X, à obra de Brahmagupta.",
  brahmagupta2: "Manuscrito Bakhshali, da Índia, em casca de bétula. Nele, um ponto marca o lugar vazio, como o nosso zero. Sua idade é discutida.",
  alkhwarizmi1: "Monumento a Al-Khwarizmi em Madri.",
  alkhwarizmi2: "Selo soviético de 1983, pelos 1.200 anos de Al-Khwarizmi.",
  alkhwarizmi3: "Página do livro de álgebra de Al-Khwarizmi.",
  liuhui1: "Liu Hui, em desenho moderno.",
  liuhui2: "O problema da ilha, numa edição chinesa antiga do manual de Liu Hui.",
  alhazen1: "Alhazen, em gravura de 1647.",
  alhazen2: "Folha de rosto da tradução latina de sua óptica, de 1572: arco-íris, espelhos e refração.",
  alhazen3: "Os olhos e os nervos ópticos, numa cópia manuscrita do Livro de Óptica.",
  khayyam1: "Estátua de Omar Khayyam.",
  khayyam2: "O mausoléu de Omar Khayyam, em Nishapur.",
  bhaskara1: "Página do Lilavati, com o teorema de Pitágoras no canto.",
  madhava1: "O templo Koodalmanikyam, em Irinjalakuda, Kerala.",
  madhava2: "Páginas do Yuktibhasa, em folhas de palmeira, livro que explica as descobertas de Madhava.",
  fibonacci1: "Estátua de Fibonacci em Pisa, do século XIX.",
  fibonacci2: "Página do Liber abaci, com a sequência dos coelhos à direita.",
  cardano1: "Gerolamo Cardano, em gravura.",
  cardano2: "De subtilitate, de Cardano, em edição de 1559.",
  cardano3: "Niccolò Tartaglia, o rival.",
  viete1: "François Viète.",
  viete2: "Obras matemáticas de Viète, edição de 1646.",
  napier1: "John Napier, em 1616.",
  napier2: "Folha de rosto do livro dos logaritmos.",
  napier3: "O castelo de Merchiston, onde Napier nasceu.",
  descartes1: "René Descartes, na tradição de Frans Hals.",
  descartes2: "A rainha Cristina da Suécia ouve Descartes, à direita, em pintura do século XVIII.",
  descartes3: "Carta escrita por Descartes em dezembro de 1638.",
  fermat1: "Pierre de Fermat.",
  fermat2: "A edição de 1670, com a nota de Fermat junto do problema 8 do Livro II.",
  pascal1: "Blaise Pascal, pintura de cerca de 1690.",
  pascal2: "Uma Pascalina, a máquina de calcular de Pascal. Musée des Arts et Métiers, Paris.",
  pascal3: "Florin Périer mede o mercúrio no alto do Puy de Dôme.",
  newton1: "Isaac Newton em 1689.",
  newton2: "Um exemplar da primeira edição dos Principia.",
  newton3: "Em Cambridge, uma árvore descendente da macieira de Newton.",
  leibniz1: "Gottfried Leibniz, por volta de 1695.",
  leibniz2: "A máquina de calcular de Leibniz.",
  leibniz3: "O diagrama do I Ching que pertenceu a Leibniz (1701).",
  euler1: "Leonhard Euler, de Jakob Emanuel Handmann (1753).",
  euler2: "As sete pontes de Königsberg, destacadas num mapa antigo.",
  euler3: "Euler na nota de 10 francos suíços.",
  agnesi1: "Maria Gaetana Agnesi.",
  agnesi2: "Folha de rosto das Instituições Analíticas (1748).",
  agnesi3: "O diploma de nomeação de Agnesi para a Universidade de Bolonha (1750).",
  germain1: "Sophie Germain, em ilustração de 1896.",
  germain2: "Ernst Chladni, que fez a areia desenhar o som e inspirou Germain.",
  germain3: "Placa na casa em que ela morreu, em Paris: “filósofa e matemática”.",
  gauss1: "Carl Friedrich Gauss, em retrato de 1840.",
  gauss2: "Gauss em 1803, aos 26 anos.",
  gauss3: "O antigo observatório de Göttingen.",
  lobachevsky1: "Nikolai Lobachevsky.",
  lobachevsky2: "Selo soviético de 1956, no centenário de sua morte.",
  abel1: "Niels Henrik Abel.",
  abel2: "Monumento a Abel, de Gustav Vigeland, em Oslo.",
  abel3: "Rascunho de Abel, com contas e desenhos.",
  galois1: "Évariste Galois, por volta dos 15 anos.",
  galois2: "Página da última carta de Galois, escrita na véspera do duelo.",
  galois3: "Paris em julho de 1830, a revolução que os diretores da escola impediram Galois de seguir.",
  lovelace1: "Ada Lovelace, por volta de 1840.",
  lovelace2: "A tabela da Nota G, com o cálculo dos números de Bernoulli.",
  lovelace3: "Parte da Máquina Analítica de Babbage. Museu da Ciência, Londres.",
  riemann1: "Bernhard Riemann.",
  riemann2: "Lápide de Riemann, em Biganzolo, na Itália.",
  cantor1: "Georg Cantor.",
  cantor2: "Cantor quando jovem.",
  cantor3: "A definição de conjunto escrita por Cantor, em tradução inglesa.",
  kovalevskaya1: "Sofia Kovalevskaya.",
  kovalevskaya2: "Sofia aos 18 anos.",
  kovalevskaya3: "Selo soviético de 1951.",
  hilbert1: "David Hilbert.",
  hilbert2: "O túmulo de Hilbert, em Göttingen, com a frase “Precisamos saber. Saberemos.”",
  hilbert3: "O Instituto de Matemática de Göttingen.",
  noether1: "Emmy Noether.",
  noether2: "Cartão-postal de Noether, de 1915, com assuntos de álgebra.",
  noether3: "O claustro de Bryn Mawr, nos Estados Unidos, onde estão suas cinzas.",
  ramanujan1: "Srinivasa Ramanujan.",
  ramanujan2: "Ramanujan, ao centro, em Cambridge.",
  ramanujan3: "Página de um manuscrito de Ramanujan.",
  godel1: "Kurt Gödel em 1925.",
  godel2: "O túmulo de Kurt e Adele Gödel, em Princeton.",
  turing1: "Alan Turing.",
  turing2: "Reconstrução da Bombe, em Bletchley Park.",
  turing3: "Estátua de Turing em Bletchley Park, de Stephen Kettle, feita de lâminas de ardósia.",
  gomesdesouza1: "Joaquim Gomes de Souza, o Souzinha.",
  malbatahan1: "Júlio César de Mello e Souza, o Malba Tahan.",
  malbatahan2: "Em 1953, ele recebe a nova carteira de identidade, já com o nome Malba Tahan.",
  malbatahan3: "Monteiro Lobato e Malba Tahan, em 1943.",
  malbatahan4: "Malba Tahan em 1970.",
  marialaura1: "Maria Laura Mouzinho Leite Lopes.",
  marilia1: "Marília Chaves Peixoto.",
  nachbin1: "Leopoldo Nachbin em 1943.",
  elon1: "Elon Lages Lima.",
  elon2: "A entrada do IMPA, no Rio de Janeiro, com a faixa de Möbius.",
  elon3: "Selo brasileiro de 1967, com a faixa de Möbius, para o 6º Colóquio Brasileiro de Matemática.",
  newtondacosta1: "Newton da Costa em Berkeley, em 1973.",
  ubiratan3: "Ubiratan D’Ambrosio, à esquerda, ao receber a medalha Kenneth O. May.",
  ubiratan2: "Caricatura de Ubiratan com o tijolo, a rede e outros saberes da etnomatemática.",
  palis1: "Jacob Palis em 1973.",
  palis2: "Jacob Palis em 2006.",
  avila1: "Artur Avila em Oberwolfach.",
  biruni1: "Escultura de Al-Biruni no jardim da ONU, em Viena.",
  biruni2: "As fases da Lua, desenhadas num manuscrito de Al-Biruni.",
  tusi1: "Selo iraniano com um retrato imaginado de Al-Tusi.",
  tusi2: "Al-Tusi e outros sábios no observatório de Maragha, em pintura antiga.",
  tusi3: "O par de círculos num manuscrito de Al-Tusi.",
  kepler1: "Retrato tradicionalmente identificado como Johannes Kepler.",
  kepler2: "O sonho de 1596: um poliedro dentro do outro, entre as órbitas dos planetas.",
  kepler3: "Uma página das Tabelas Rudolfinas, de 1627.",
  kepler4: "Tycho Brahe e Kepler, lado a lado, em Praga.",
  lagrange1: "Joseph-Louis Lagrange.",
  lagrange2: "O túmulo de Lagrange, no Panteão de Paris.",
  fourier1: "Joseph Fourier, em desenho de Boilly.",
  fourier2: "Fourier com o uniforme de prefeito de Isère.",
  fourier3: "Caricaturas de Legendre, à esquerda, e de Fourier, de 1820.",
  cauchy1: "Augustin-Louis Cauchy.",
  cauchy2: "Cauchy, em retrato pintado por Jean Roller.",
  boole1: "George Boole.",
  boole2: "Vitral em homenagem a Boole, na Catedral de Lincoln.",
  nightingale1: "Florence Nightingale, em fotografia de Henry Hering.",
  nightingale2: "O gráfico original de Nightingale, com as causas das mortes na guerra.",
  nightingale3: "Nightingale recebe os feridos em Scutari, em pintura de Jerry Barrett.",
  poincare1: "Henri Poincaré.",
  poincare2: "Marie Curie e Poincaré na Conferência de Solvay, em 1911.",
  mirzakhani1: "Maryam Mirzakhani em Seul, em 2014.",
  mirzakhani2: "Maryam recebe a Medalha Fields, em 2014.",
  gomide1: "Participantes do 1º Colóquio Brasileiro de Matemática.",
  manfredo1: "Manfredo do Carmo em 1968.",
  manfredo2: "Manfredo do Carmo em 1979.",
  zero1: "Uma folha do manuscrito de Bakhshali, em casca de bétula. Os pontos marcam o zero.",
  zero2: "O número 605 na inscrição do Camboja: o ponto do meio é o zero.",
  herao1: "Herão numa pintura antiga, que o chama de filósofo.",
  herao2: "A eolípila: o vapor sai pelos bicos e a esfera gira.",
  herao3: "Livro de Herão sobre autômatos, em italiano, de 1589.",
  papo1: "A Coleção de Papo em latim, impressa em 1588.",
  papo2: "A mesma obra, na edição de 1660.",
  papo3: "Páginas da edição de 1589, com um desenho sobre máquinas.",
  zu1: "Escultura moderna de Zu Chongzhi.",
  zu2: "Busto de Zu Chongzhi no antigo observatório de Pequim.",
  qin1: "O título do Tratado Matemático em Nove Seções, numa edição chinesa.",
  qin2: "A cidade redonda e a árvore, no livro de Qin.",
  qin3: "Uma equação de terceiro grau resolvida com varetas de contar.",
  seki1: "Seki Takakazu, em pintura japonesa.",
  seki2: "Página do livro de Seki, com os números hoje chamados de Bernoulli.",
  seki4: "O livro de 1674, com a solução dos quinze problemas.",
  thabit1: "As Cônicas de Apolônio, em árabe, na tradução de Thabit.",
  thabit2: "A cratera Thebit, na Lua.",
  kashi1: "A Chave da Aritmética, em cópia de 1656.",
  kashi2: "O fim do tratado de Al-Kashi sobre a circunferência.",
  kashi3: "Outro livro de Al-Kashi, em cópia de 1520.",
  pacioli1: "Luca Pacioli ensina geometria. À esquerda, um sólido de vidro com água.",
  pacioli2: "Desenho de Leonardo da Vinci para A Divina Proporção.",
  pacioli3: "Pacioli numa letra decorada da Suma, de 1494.",
  tartaglia1: "Niccolò Tartaglia.",
  tartaglia3: "O Tratado geral de números e medidas, de 1556, com o retrato do autor.",
  tartaglia4: "Monumento a Tartaglia, em Bréscia.",
  nunes1: "Pedro Nunes.",
  nunes2: "Reconstrução moderna do nónio: um quadrante com muitos arcos.",
  nunes3: "Pedro Nunes no Padrão dos Descobrimentos, em Lisboa.",
  nunes4: "A arte de navegar, impressa em Coimbra, em 1573.",
  galileu1: "Galileu Galilei.",
  galileu2: "Duas lunetas de Galileu, de cerca de 1609 e 1610.",
  galileu3: "O compasso geométrico e militar de Galileu.",
  galileu4: "O túmulo de Galileu, em Florença.",
  huygens1: "Christiaan Huygens.",
  huygens2: "Um relógio de pêndulo e o livro O Relógio Oscilante.",
  huygens3: "Saturno e seu anel ao longo da órbita, no livro de 1659.",
  huygens4: "O telescópio sem tubo de Huygens, em gravura de 1684.",
  bernoulli1: "Jacob Bernoulli.",
  bernoulli3: "As obras reunidas de Jacob Bernoulli, de 1744.",
  chatelet1: "Émilie du Châtelet, com o compasso na mão.",
  chatelet2: "A casa de Cirey, em gravura antiga.",
  chatelet3: "No livro de Voltaire, ela é a musa que reflete a luz de Newton.",
  chatelet4: "O livro de física de Émilie, de 1740.",
  laplace1: "Laplace com suas condecorações.",
  laplace2: "Laplace em 1775, em pintura de Heinsius.",
  laplace4: "O calorímetro que ele fez com Lavoisier para medir o calor.",
  hamilton1: "William Rowan Hamilton.",
  hamilton2: "Placa no lugar onde Hamilton nasceu, em Dublin.",
  hamilton4: "A ponte Broom, onde ele riscou a fórmula.",
  hamilton5: "Hamilton em pintura do século XIX.",
  weierstrass1: "Karl Weierstrass, com sua assinatura.",
  weierstrass3: "Um trecho da curva de Weierstrass.",
  dedekind1: "Richard Dedekind quando jovem.",
  dedekind2: "Dedekind já idoso.",
  dedekind3: "Selo de 1981, com a fatoração em primos.",
  dedekind4: "O túmulo de Dedekind, em Braunschweig.",
  russell1: "Bertrand Russell em 1954.",
  russell2: "Russell em 1924.",
  russell4: "Trecho dos Principia: “segue-se daqui, depois de definida a adição, que 1 + 1 = 2”.",
  russell5: "Busto de Russell em Londres.",
  neumann1: "John von Neumann, na foto do crachá de Los Alamos.",
  neumann2: "Diagrama de um programa, feito com Goldstine em 1947.",
  neumann4: "O túmulo de Von Neumann, em Princeton.",
  neumann6: "O EDVAC, o computador descrito no relatório de 1945.",
  kolmogorov1: "Andrei Kolmogorov.",
  kolmogorov3: "O livro de 1933, que pôs a probabilidade sobre axiomas.",
  kolmogorov4: "Kolmogorov falando a uma plateia.",
  kolmogorov5: "Kolmogorov prepara uma palestra.",
  erdos1: "Paul Erdős em Budapeste, em 1992.",
  erdos2: "Erdős com Fan Chung e Ronald Graham, em 1986.",
  erdos3: "O túmulo de Erdős, em Budapeste.",
  shannon1: "Claude Shannon.",
  shannon3: "O labirinto e o rato mecânico, no museu do MIT.",
  shannon4: "Estátua de Shannon, nos Estados Unidos.",
  johnson1: "Katherine Johnson em 1983.",
  johnson2: "Katherine Johnson na Nasa, em 1966.",
  johnson3: "O relatório de 1960, com o nome dela na capa.",
  johnson5: "Com a Medalha da Liberdade.",
  johnson6: "Lançamento da Friendship 7, com John Glenn, em 1962.",
  mandelbrot1: "Benoit Mandelbrot em 2010.",
  mandelbrot2: "O conjunto de Mandelbrot.",
  mandelbrot3: "Um detalhe da borda, muito ampliado.",
  mandelbrot6: "O brócolis romanesco: cada ponta repete o todo.",
  grothendieck1: "Alexander Grothendieck.",
  grothendieck3: "Placa em Berlim, no chão da rua onde ele morou, em memória dos perseguidos pelo nazismo.",
  grothendieck4: "O instituto perto de Paris onde trabalhou até 1970.",
  robinson1: "Julia Robinson em 1975.",
  robinson4: "A Aritmética de Diofanto, de 1621: as equações com inteiros já eram um desafio.",
  wiles1: "Andrew Wiles.",
  wiles2: "Wiles diante do monumento a Fermat, na França.",
  wiles3: "Selo tcheco do ano 2000: a equação de Fermat, com a prova carimbada por cima.",
  wiles5: "Andrew Wiles em Boston, em 1995."
};

// Na sala de aula: [ano sugerido, assunto, atividade, resposta]
window.SALA = {
  ahmes: ["6º ano", "Multiplicação", "Faça 13 × 24 só dobrando, como os escribas. Escreva 1, 2, 4 e 8 e, ao lado, os dobros de 24. Depois some as linhas que formam 13.", "24, 48, 96, 192. Como 13 = 8 + 4 + 1, a conta é 192 + 96 + 24 = 312."],
  baudhayana: ["9º ano", "Teorema de Pitágoras", "Marque um barbante em 12 partes iguais e una as pontas. Três colegas o esticam num triângulo de lados 3, 4 e 5. Confira o canto com um esquadro.", "O canto entre os lados 3 e 4 é reto, porque 3² + 4² = 9 + 16 = 25 = 5²."],
  tales: ["9º ano", "Semelhança de triângulos", "No pátio, com sol, meça um cabo de vassoura em pé e a sua sombra. Na mesma hora, meça a sombra do mastro. Exemplo: cabo de 1,2 m, sombra de 0,8 m, sombra do mastro de 4 m.", "A razão é a mesma: 1,2 ÷ 0,8 = 1,5. O mastro tem 4 × 1,5 = 6 m."],
  pitagoras: ["9º ano", "Teorema de Pitágoras", "Recorte em papel quadriculado quadrados de lados 3, 4 e 5. Monte com eles o triângulo. Depois, tente cobrir o maior com os quadradinhos dos outros dois.", "Cobre exatamente: 9 + 16 = 25."],
  zenao: ["9º ano", "Potências e frações", "Pinte metade de uma folha. Depois, metade do que sobrou. Repita até cinco vezes. Que fração está pintada? A folha ficará toda pintada um dia?", "{31/32}. Sempre sobra um pedacinho, mas ele fica menor que qualquer medida que se escolha."],
  hipocrates: ["9º ano", "Área do círculo", "Desenhe um triângulo retângulo de catetos 6 e 8 e hipotenusa 10. Calcule os semicírculos sobre os três lados e compare.", "4,5π + 8π = 12,5π, igual ao da hipotenusa. Por isso as duas luas têm juntas a área do triângulo: 24."],
  platao: ["6º ano", "Poliedros", "Com palitos e balas de goma, monte o tetraedro, o cubo e o octaedro. Conte vértices, arestas e faces de cada um.", "Tetraedro: 4, 6, 4. Cubo: 8, 12, 6. Octaedro: 6, 12, 8. Em todos, V − A + F = 2."],
  eudoxo: ["9º ano", "Volume do cone", "Faça de cartolina um cone e um cilindro com a mesma base e a mesma altura. Quantos cones de arroz enchem o cilindro?", "Três. O cone tem um terço do volume do cilindro."],
  aristoteles: ["8º ano", "Argumentação", "Conclua, se for possível. A) Todo quadrado é retângulo; todo retângulo é paralelogramo. B) Todo gato tem quatro patas; Rex tem quatro patas.", "A) Todo quadrado é paralelogramo. B) Nada se conclui: Rex pode ser um cachorro."],
  euclides: ["8º ano", "Construções geométricas", "Trace um segmento de 6 cm. Com a abertura do compasso igual a ele, faça um arco em cada ponta. Ligue o cruzamento às pontas. Que triângulo é esse, e por quê?", "Equilátero: os três lados são raios de círculos iguais."],
  arquimedes: ["7º ano", "O número π", "Com barbante, meça o contorno e o diâmetro de cinco objetos redondos. Divida um pelo outro e faça a média da turma.", "Todos dão perto de 3,14. As diferenças vêm da medida, e não do objeto."],
  eratostenes: ["6º ano", "Números primos", "Num quadro de 1 a 100, risque o 1, os múltiplos de 2, de 3, de 5 e de 7, menos os próprios. O que sobra? Por que não é preciso ir além do 7?", "Sobram 25 primos. O próximo seria 11, e 11 × 11 = 121 já passa de 100."],
  apolonio: ["1º ano do médio", "Cônicas e parábola", "Num lugar escuro, aponte uma lanterna para a parede. Incline-a devagar e desenhe as manchas de luz. Que curvas aparecem?", "De frente, círculo. Inclinada, elipse. Mais inclinada, parábola. Paralela à parede, um ramo de hipérbole."],
  hiparco: ["9º ano", "Arcos e ângulos", "Num círculo de raio 5 cm, marque ângulos centrais de 60°, 90°, 120° e 180°. Meça cada corda. A corda dobra quando o ângulo dobra?", "Cerca de 5; 7,1; 8,7 e 10 cm. Não dobra: de 60° para 120° passa de 5 para 8,7."],
  ptolomeu: ["9º ano", "Quadriláteros inscritos", "Desenhe num círculo de raio 5 cm um retângulo de 6 por 8. Teste a regra: produto das diagonais igual à soma dos produtos dos lados opostos.", "10 × 10 = 100 e 6 × 6 + 8 × 8 = 100. No retângulo, a regra vira o teorema de Pitágoras."],
  diofanto: ["7º ano", "Equações do 1º grau", "Uma avó passou {1/3} da vida estudando, {1/2} trabalhando e 12 anos aposentada. Que idade ela tem?", "{1/3} e {1/2} somam {5/6}. O {1/6} que falta vale 12. Ela tem 72 anos."],
  hipatia: ["8º ano", "Equações com duas incógnitas", "Canetas custam 3 reais e cadernos, 5. Gastei 44 reais e levei dos dois. Quais são todas as compras possíveis?", "13 canetas e 1 caderno, 8 e 4, ou 3 e 7."],
  liuhui: ["9º ano", "Semelhança de triângulos", "Duas estacas de 5 m, afastadas 100 m, alinhadas com um morro. O recuo para ver o topo é de 12 m na primeira e 14 m na segunda. Qual é a altura do morro?", "A diferença dos recuos é 2. Altura = 5 × 100 ÷ 2 + 5 = 255 m."],
  aryabhata: ["8º ano", "Sequências", "Recorte duas escadas iguais, com degraus de 1 a 5 quadradinhos. Encaixe e forme um retângulo. Use a ideia para somar de 1 a 20.", "Duas escadas de 5 formam 5 × 6 = 30, e uma vale 15. De 1 a 20: 20 × 21 ÷ 2 = 210."],
  brahmagupta: ["7º ano", "Números negativos", "Continue o padrão e descubra a regra: 3 × (−4) = −12; 2 × (−4) = −8; 1 × (−4) = −4; 0 × (−4) = 0; (−1) × (−4) = ?; (−2) × (−4) = ?", "Cada linha aumenta 4. Logo, 4 e 8: negativo vezes negativo é positivo."],
  bhaskara: ["9º ano", "Teorema de Pitágoras", "Recorte quatro triângulos retângulos de lados 3, 4 e 5 e um quadradinho de lado 1. Monte com eles um quadrado de lado 5.", "Cada triângulo tem área 6. Então 4 × 6 + 1 = 25 = 5²."],
  madhava: ["1º ano do médio", "Sequências", "Com a calculadora, faça 4 − {4/3} + {4/5} − {4/7} + {4/9} − {4/11} e anote o resultado a cada passo. O que acontece?", "4; 2,667; 3,467; 2,895; 3,340; 2,976. Passa de um lado e do outro do π, cada vez mais perto."],
  alkhwarizmi: ["9º ano", "Equação do 2º grau", "Recorte um quadrado de lado x e dois retângulos de 3 por x. Junte-os em L para x² + 6x = 40. Que pedaço falta para virar um quadrado?", "Falta um quadrado de 3 por 3. Então (x + 3)² = 49 e x = 4. A outra raiz, −10, ele não aceitava."],
  alhazen: ["9º ano", "Semelhança", "Faça um furo de alfinete numa caixa de sapato e feche o lado oposto com papel vegetal. Se a caixa tem 20 cm, que tamanho terá a imagem de uma pessoa de 2 m a 4 m do furo?", "4 m é 20 vezes 20 cm. A imagem tem 2 m ÷ 20 = 10 cm, de cabeça para baixo."],
  khayyam: ["7º ano", "Frações e decimais", "Um calendário com 8 anos bissextos a cada 33 anos tem, em média, quantos dias por ano? Compare com o nosso, de 97 a cada 400.", "365 + {8/33} ≈ 365,2424. O nosso: 365 + {97/400} = 365,2425."],
  fibonacci: ["8º ano", "Sequências", "De quantos modos se sobe uma escada de 5 degraus, pisando de 1 em 1 ou de 2 em 2? Comece com 1, 2, 3 e 4 degraus.", "1, 2, 3, 5 e 8 modos. É a sequência de Fibonacci."],
  cardano: ["8º ano", "Probabilidade", "Lance dois dados 36 vezes e anote as somas. Que soma sai mais? Faça a tabela de possibilidades e explique.", "A soma 7, com 6 casos em 36, ou {1/6}. A soma 12 tem só 1 caso em 36."],
  viete: ["6º ano", "Códigos e padrões", "Descubra a palavra: PDWHPDWLFD. Cada letra foi trocada pela que está três lugares adiante no alfabeto. Depois, escreva um bilhete secreto.", "MATEMATICA."],
  napier: ["9º ano", "Potências", "Faça a tabela das potências de 2, de 2¹ a 2¹⁰. Use-a para achar 8 × 32 e 512 ÷ 16 sem multiplicar nem dividir.", "2³ × 2⁵ = 2⁸ = 256. 2⁹ ÷ 2⁴ = 2⁵ = 32. Somam-se e subtraem-se os expoentes."],
  descartes: ["6º ano", "Plano cartesiano", "Ligue os pontos (1, 1), (5, 1), (5, 4), (3, 6), (1, 4) e volte ao começo. Que desenho apareceu? Qual é a sua área?", "Uma casinha. Parede 4 × 3 = 12, telhado 4 × 2 ÷ 2 = 4. Total: 16."],
  fermat: ["6º ano", "Primos e quadrados", "Quais primos até 30 são soma de dois quadrados? Teste um por um.", "2 = 1 + 1, 5 = 1 + 4, 13 = 4 + 9, 17 = 1 + 16 e 29 = 4 + 25."],
  pascal: ["8º ano", "Contagem", "De 5 colegas, quantas duplas podem ser formadas? Liste todas e procure o número na linha 1, 5, 10, 10, 5, 1 do triângulo.", "10 duplas."],
  newton: ["1º ano do médio", "Função e velocidade", "Uma pedra cai 5t² metros em t segundos. Ache a velocidade média entre 1 e 2 s, entre 1 e 1,1 s e entre 1 e 1,01 s. Qual é a velocidade no instante 1?", "15; 10,5 e 10,05 m/s. Aproxima-se de 10 m/s."],
  leibniz: ["6º ano", "Sistemas de numeração", "Faça cinco cartões com 16, 8, 4, 2 e 1. Virando ou mostrando cartões, forme o 19. Qual é o maior número possível?", "16 + 2 + 1 = 19, em binário 10011. O maior é 31."],
  euler: ["6º ano", "Grafos e desafios", "Desenhe uma casinha com um X dentro e telhado, sem tirar o lápis do papel nem repetir linha. Por onde é preciso começar?", "Por um dos cantos de baixo, onde chegam três linhas. Os outros pontos têm número par de linhas."],
  agnesi: ["9º ano", "Funções", "Calcule y = 8 ÷ (x² + 4) para x = −4, −2, 0, 2 e 4. Marque os pontos e ligue-os com uma curva suave.", "0,4; 1; 2; 1; 0,4. Aparece um morrinho simétrico."],
  germain: ["6º ano", "Números primos", "Um primo é “de Germain” quando o dobro dele mais 1 também é primo. Ache todos até 30.", "2, 3, 5, 11, 23 e 29. Eles levam a 5, 7, 11, 23, 47 e 59."],
  gauss: ["6º ano", "Divisão com resto", "Se hoje é segunda-feira, que dia da semana será daqui a 100 dias? E daqui a 365?", "100 = 14 × 7 + 2: quarta-feira. 365 = 52 × 7 + 1: terça-feira."],
  lobachevsky: ["7º ano", "Ângulos do triângulo", "Recorte um triângulo de papel, rasgue os três cantos e junte-os. Depois, faça um triângulo grande com fita numa bola. A soma é a mesma?", "No papel, 180°. Na bola, passa de 180°. Na geometria de Lobachevsky, dá menos."],
  abel: ["6º ano", "Propriedades das operações", "Em quais a ordem não importa: soma, subtração, multiplicação, divisão, média de dois números? Dê um exemplo para cada.", "Soma, multiplicação e média. 5 − 3 não é 3 − 5, e 6 ÷ 2 não é 2 ÷ 6."],
  galois: ["8º ano", "Simetrias", "Recorte um quadrado e marque os cantos com A, B, C e D, na frente e no verso. De quantos modos ele pode voltar ao mesmo lugar?", "8: quatro giros e quatro viradas."],
  lovelace: ["6º ano", "Algoritmos", "Escreva ordens para um colega-robô somar os números pares de 2 a 10. Ele só pode guardar dois números e repetir passos.", "Guarde 2 e total 0. Some o número ao total, aumente-o em 2, repita até passar de 10. Resultado: 30."],
  riemann: ["6º ano", "Primos e gráficos", "Conte quantos primos há até 10, 20, 30, e assim até 100. Faça o gráfico. Ele sobe sempre no mesmo ritmo?", "4, 8, 10, 12, 15, 17, 19, 22, 24, 25. Sobe cada vez mais devagar, aos trancos."],
  cantor: ["8º ano", "Conjuntos infinitos", "Há mais números naturais ou mais múltiplos de 3? Tente formar pares, sem deixar ninguém sozinho.", "A mesma quantidade: 1 com 3, 2 com 6, 3 com 9… cada n com 3n."],
  kovalevskaya: ["7º ano", "Medidas e média", "Faça um pião com um disco de papelão e um palito. Gire cinco vezes, marque o tempo e calcule a média. Repita com o palito fora do centro.", "Os tempos dependem do pião. No centro, ele costuma girar bem mais, porque o peso fica equilibrado."],
  hilbert: ["8º ano", "Expressões algébricas", "No hotel infinito e lotado, chegam 3 hóspedes. Escreva a regra da mudança. E se chegar um ônibus infinito?", "De n para n + 3. Para o ônibus: de n para 2n, e os novos ficam com os ímpares."],
  noether: ["7º ano", "Simetria", "Quais letras maiúsculas ficam iguais no espelho, com eixo vertical? E quais ficam iguais ao girar meia volta?", "Espelho: A, H, I, M, O, T, U, V, W, X, Y. Meia volta: H, I, N, O, S, X, Z."],
  ramanujan: ["6º ano", "Contagem organizada", "De quantos modos se escreve 5 como soma de inteiros positivos, sem ligar para a ordem?", "7: 5; 4+1; 3+2; 3+1+1; 2+2+1; 2+1+1+1; 1+1+1+1+1."],
  godel: ["8º ano", "Lógica", "Num cartão, escreva na frente: “A frase do verso é verdadeira”. No verso: “A frase da frente é falsa”. As frases são verdadeiras ou falsas?", "Não há resposta sem contradição. É um paradoxo: as frases falam uma da outra."],
  turing: ["6º ano", "Números binários", "Some 1 a 1011, em binário, com a regra da máquina: da direita para a esquerda, troque 1 por 0 até achar um 0, e troque esse 0 por 1.", "1100. Conferindo: 11 + 1 = 12."],
  gomesdesouza: ["7º ano", "Tabelas e gráficos", "Posição prevista de um planeta em cinco dias: 10, 20, 30, 40, 50. Observada: 10, 21, 33, 42, 50. Faça o gráfico do desvio. Quando o puxão foi maior?", "Desvios 0, 1, 3, 2, 0. O maior foi no terceiro dia."],
  malbatahan: ["7º ano", "Frações", "Encenem a história dos 35 camelos. Depois, somem {1/2} + {1/3} + {1/9} e expliquem de onde veio o camelo que sobrou.", "Dá {17/18}. As partes não completam o todo: falta {1/18} de 36, que são 2 camelos."],
  marialaura: ["7º ano", "Área do triângulo", "Em papel quadriculado, desenhe três triângulos bem diferentes, todos com base 4 e altura 3. Calcule as áreas e recorte para comparar.", "Todos têm 4 × 3 ÷ 2 = 6 quadradinhos."],
  marilia: ["8º ano", "Porcentagem e sequências", "Comece com 100. Multiplique dez vezes por 0,9. Depois, por 1. Depois, por 1,1. Compare os finais.", "Cerca de 34,9; 100 e 259,4. Uma mudança pequena na regra muda o destino."],
  nachbin: ["9º ano", "Números irracionais", "Sem usar a tecla de raiz, ache √2 com três casas, testando quadrados na calculadora.", "1,4² = 1,96; 1,41² = 1,9881; 1,414² = 1,999396. Então √2 ≈ 1,414."],
  elon: ["6º ano", "Geometria e investigação", "Faça uma faixa de Möbius com papel e cola. Antes de cortar pelo meio, ao longo da faixa, escreva seu palpite. O que acontece?", "Não separa: vira uma faixa só, mais comprida e mais torcida."],
  newtondacosta: ["8º ano", "Argumentação", "Uma ficha diz que Ana está no 6º ano, mora em Campos e nasceu em 2015. Outra, que nasceu em 2005. O que ainda se pode afirmar? O que é preciso verificar?", "A série e a cidade continuam valendo. Só o ano de nascimento está em conflito."],
  ubiratan: ["6º ano", "Medidas", "Entreviste alguém da família: como mede sem régua ou trena, no trabalho ou em casa? Traga a medida (palmo, passo, punhado) e converta para centímetros ou gramas.", "As respostas variam. Discuta por que os palmos são diferentes e por que se criou o metro."],
  palis: ["9º ano", "Calculadora e caos", "Comece com 0,3 e aplique seis vezes: 4 × x × (1 − x). Repita com 0,31. Compare os finais.", "Cerca de 0,321 e 0,009. A diferença inicial de 0,01 virou um resultado completamente diferente."],
  avila: ["9º ano", "Calculadora e padrões", "Comece com x = 0,2 e repita r × x × (1 − x). Teste r = 2 e, depois, r = 3,2. O que cada um faz?", "Com 2, para em 0,5. Com 3,2, fica alternando entre 0,513 e 0,799."],
  biruni: ["9º ano", "Teorema de Pitágoras", "De um prédio de 45 m à beira-mar, a que distância está o horizonte? Use o raio da Terra de 6.400 km e d² ≈ 2 × R × h.", "2 × 6.400 × 0,045 = 576, e √576 = 24. São 24 km."],
  tusi: ["1º ano do médio", "Lei dos senos", "Num triângulo, o ângulo A mede 30° e o lado oposto, 10 cm. O ângulo B mede 45°. Qual é o lado oposto a B? Desenhe e confira com a régua.", "b = 10 × sen 45° ÷ sen 30° ≈ 14,1 cm."],
  kepler: ["9º ano", "Elipse", "Prenda dois alfinetes num papelão, passe um laço de barbante folgado e desenhe com o lápis esticando-o. Aproxime os alfinetes e repita. O que muda?", "Aparece uma elipse. Quanto mais próximos os alfinetes, mais parecida com um círculo. O Sol ficaria num deles."],
  lagrange: ["6º ano", "Quadrados perfeitos", "Escreva cada número de 1 a 20 como soma do menor número possível de quadrados. Quais precisam de quatro?", "Só o 7 (4+1+1+1) e o 15 (9+4+1+1)."],
  fourier: ["7º ano", "Soma de inteiros e gráficos", "Some ponto a ponto a onda A (0, 2, 3, 2, 0, −2, −3, −2) com a onda B (0, 1, 0, −1, 0, 1, 0, −1) e desenhe as três.", "0, 3, 3, 1, 0, −1, −3, −3. A nova onda já não é tão lisa."],
  cauchy: ["9º ano", "Potências e aproximação", "Some {1/2} + {1/4} + {1/8} + … Depois de quantas parcelas falta menos de 0,01 para chegar a 1?", "Sete. Depois de 7 parcelas falta {1/128}, cerca de 0,008."],
  boole: ["6º ano", "Lógica e múltiplos", "De 1 a 20, quais números são pares E múltiplos de 3? Quantos são pares OU múltiplos de 3?", "6, 12 e 18. São 13: 10 pares mais 6 múltiplos de 3, menos os 3 repetidos."],
  nightingale: ["8º ano", "Gráficos e porcentagem", "Janeiro de 1855: 2.761 mortes por doença, 83 por ferimentos, 324 por outras causas. Calcule as porcentagens e escolha o melhor gráfico para convencer um ministro.", "Cerca de 87,2%, 2,6% e 10,2%. Barras ou setores funcionam. O que importa é justificar a escolha."],
  poincare: ["6º ano", "Formas e investigação", "Separe objetos pelo número de furos que os atravessam: bola, prato, caneca, anel, tesoura, copo. Quais seriam “iguais” se fossem de massinha?", "Nenhum furo: bola, prato, copo. Um: caneca e anel. Dois: tesoura."],
  mirzakhani: ["7º ano", "Ângulos e múltiplos", "Em papel quadriculado, faça uma mesa de 2 por 3. A bola sai de um canto a 45°. Quantas vezes bate nas bordas antes de cair num canto? Teste 3 por 5.", "3 e 6 batidas. Sem divisor comum entre os lados, é a soma deles menos 2."],
  gomide: ["9º ano", "Área e aproximação", "Desenhe y = x² de 0 a 3 em papel quadriculado. Com retângulos de largura 1, calcule uma área menor e outra maior que a da curva.", "Menor: 0 + 1 + 4 = 5. Maior: 1 + 4 + 9 = 14. A área exata é 9."],
  manfredo: ["8º ano", "Perímetro e área", "Com um barbante de 24 cm, faça vários retângulos e calcule as áreas. Qual é o maior? E se for um círculo?", "O quadrado de lado 6, com 36 cm². O círculo ganha: cerca de 45,8 cm²."]
};

// Histórias de ideias: linha = [quando, texto, pessoa (opcional)]; fig = pessoa de quem se usa a figura
Object.assign(window.SALA, {
  herao: ["8º ano", "Raiz quadrada", "Ache √50 sem a tecla de raiz. Comece com o palpite 7, divida 50 por 7 e tire a média entre 7 e o resultado. Eleve a média ao quadrado e confira.", "50 ÷ 7 ≈ 7,143. A média é cerca de 7,071, e 7,071² ≈ 49,999. Um passo já bastou."],
  papo: ["7º ano", "Ângulos e ladrilhos", "Recorte vários triângulos, quadrados, pentágonos e hexágonos regulares. Quais cobrem a mesa sem deixar buraco? Explique com os ângulos: 60°, 90°, 108° e 120°.", "Triângulo, quadrado e hexágono, porque 60, 90 e 120 dividem 360. O 108 não divide: três pentágonos somam 324° e sobra um vão."],
  zu: ["7º ano", "Frações e decimais", "Na calculadora, divida 22 por 7 e 355 por 113. Compare com 3,1415927. Quantas casas depois da vírgula cada fração acerta?", "22/7 = 3,142857… acerta duas casas. 355/113 = 3,1415929… acerta seis."],
  qin: ["6º ano", "Restos e múltiplos", "Tenho menos de 100 balas. De 3 em 3, sobram 2. De 5 em 5, sobram 3. De 7 em 7, sobram 2. Quantas são? Faça listas e cruze.", "23 balas. O próximo número que serve é 128, que já passa de 100."],
  seki: ["8º ano", "Área do paralelogramo", "No papel quadriculado, marque (0, 0), (3, 1), (4, 3) e (1, 2) e ligue. Ache a área recortando ou contando. Depois calcule 3 × 2 − 1 × 1.", "A área é 5 quadradinhos, igual à conta. É o determinante."],
  thabit: ["6º ano", "Divisores", "Em duplas, um lista os divisores de 220 e o outro os de 284, sem o próprio número. Somem e comparem os resultados.", "Os de 220 (1, 2, 4, 5, 10, 11, 20, 22, 44, 55, 110) somam 284. Os de 284 (1, 2, 4, 71, 142) somam 220. São amigos."],
  kashi: ["6º ano", "Decimais e horas", "Um aluno escreveu que 1,5 hora é 1 hora e 50 minutos. Ele acertou? Passe para horas e minutos: 1,5 h; 2,25 h; 0,1 h.", "Não. O 0,5 é meia hora: 1 h 30 min. Depois, 2 h 15 min e 6 min. A vírgula conta décimos, e o relógio conta sessenta avos."],
  pacioli: ["7º ano", "Inteiros e dinheiro", "A barraca da turma começa com R$ 100. Compra R$ 60 de ingredientes, vende R$ 90 e paga R$ 30 pelas mesas. Faça uma tabela com entradas, saídas e saldo a cada passo.", "Saldos: 100, 40, 130 e 100. As entradas somam 190 e as saídas, 90. A diferença, 100, bate com o saldo final."],
  tartaglia: ["8º ano", "Equações por tentativa", "Ache o número inteiro: a) x³ + 6x = 20; b) x³ + 2x = 33; c) x³ + 3x = 76. Depois crie um desafio para um colega.", "a) 2, pois 8 + 12 = 20. b) 3, pois 27 + 6 = 33. c) 4, pois 64 + 12 = 76."],
  nunes: ["7º ano", "Proporção e ângulos", "No nónio, cada arco cobre 90°, mas com um número diferente de partes. Quantos graus indicam a marca 23 do arco de 46 partes e a marca 10 do arco de 75?", "23/46 de 90° = 45°. 10/75 de 90° = 12°."],
  galileu: ["9º ano", "Função do 2º grau", "Uma bola na rampa anda 30 cm no primeiro segundo, 90 cm no segundo e 150 cm no terceiro. Quanto andou ao todo em 1, 2, 3 e 4 segundos? Ache a fórmula.", "30, 120, 270 e 480 cm. A distância é 30 · t²."],
  huygens: ["9º ano", "Raiz e proporção", "Faça dois pêndulos com barbante e um peso: um de 25 cm e outro de 1 m. Cronometre 10 idas e voltas de cada um, em balanços pequenos. Compare os comprimentos e os tempos.", "Cerca de 10 s e 20 s. O comprimento é 4 vezes maior e o tempo só dobra: ele cresce com a raiz do comprimento."],
  bernoulli: ["8º ano", "Probabilidade", "Cada aluno lança uma moeda 20 vezes e anota a porcentagem de caras. Depois somem os resultados da turma toda. Qual número fica mais perto de 50%?", "Quase sempre, o da turma. Com 30 alunos são 600 lançamentos, e a variação costuma ser bem menor que a de cada um."],
  chatelet: ["9º ano", "Grandezas ao quadrado", "A distância de freada cresce com o quadrado da velocidade. A 40 km/h, um carro freia em 8 m. Quantos metros precisa a 80 km/h? E a 120 km/h?", "A 80 km/h, 4 × 8 = 32 m. A 120 km/h, 9 × 8 = 72 m. Isso sem contar o tempo de reação de quem dirige."]
});
Object.assign(window.SALA, {
  laplace: ["8º ano", "Probabilidade", "Ao lançar dois dados comuns, qual soma é mais provável? Faça uma tabela com os 36 resultados e calcule a chance da soma 7 e da soma 12.", "A soma 7, com 6 casos: {6/36} = {1/6}. A soma 12 só sai com 6 e 6: {1/36}."],
  hamilton: ["6º ano", "A ordem das operações", "Pegue um livro com a capa para cima. Gire 90° no plano da mesa e depois tombe-o para a frente. Recomece e faça os dois giros na ordem contrária. Ficou igual? Dê outros exemplos em que a ordem muda o resultado.", "Não fica igual. Outros exemplos: meia e sapato; 5 − 3 e 3 − 5; 8 ÷ 2 e 2 ÷ 8. Na soma e na multiplicação de números, a ordem não importa."],
  weierstrass: ["9º ano", "Gráficos e aproximação", "Num aplicativo de gráficos, desenhe y = x² e aproxime muito um ponto. O que acontece com a curva? Faça o mesmo com y = |x| no ponto 0.", "A parábola vai parecendo uma reta: é a tangente. O bico de |x| continua bico, por mais que se aproxime."],
  dedekind: ["8º ano", "Números irracionais", "Sem a tecla de raiz, prenda √2 entre dois números com uma casa decimal. Depois com duas casas e com três. Confira elevando ao quadrado.", "1,4 e 1,5; 1,41 e 1,42; 1,414 e 1,415. Por exemplo, 1,414² = 1,999396 e 1,415² = 2,002225."],
  russell: ["9º ano", "Lógica", "Em grupo, analisem: 1) “Esta frase é falsa.” 2) “Toda regra tem exceção.” 3) “Nunca diga nunca.” Qual delas não pode ser nem verdadeira nem falsa?", "A primeira: se for verdadeira, é falsa; se for falsa, é verdadeira. A segunda só pode ser falsa: se fosse verdadeira, ela mesma teria exceção. A terceira é um conselho, não uma afirmação."],
  neumann: ["7º ano", "Dividir em partes justas", "Em duplas, um corta uma tira de papel em duas partes e o outro escolhe a sua. Repitam trocando os papéis e meçam. Onde é melhor cortar? E como fazer com três pessoas?", "No meio: assim o pior pedaço possível é o maior. Com três, uma saída é cortar em três partes e quem cortou ficar com a última. As partes devem ser iguais."],
  kolmogorov: ["8º ano", "Probabilidade e conjuntos", "De 40 alunos, 20 gostam de futebol, 16 de vôlei e 8 dos dois. Sorteando um aluno, qual é a chance de ele gostar de pelo menos um? E de nenhum?", "20 + 16 − 8 = 28 alunos: {28/40} = 70%. De nenhum: 12 alunos, 30%."],
  erdos: ["7º ano", "Contagem e lógica", "Numa festa com seis pessoas, todos se cumprimentam uma vez. Quantos apertos de mão? Desenhe os seis pontos e pinte as linhas de duas cores. Alguém da turma escapa de um triângulo de uma cor só?", "São 15 apertos: 5 + 4 + 3 + 2 + 1. Ninguém escapa. De cada ponto saem 5 linhas, e ao menos 3 têm a mesma cor. Se os pontos do outro lado tiverem entre si uma linha dessa cor, fecha o triângulo. Se não, eles formam um da outra cor."],
  shannon: ["6º ano", "Potências de 2", "Um colega pensa num número de 1 a 100. Só pode responder “sim” ou “não”. Com quantas perguntas você garante a resposta? Descubra a melhor estratégia.", "Sete, perguntando sempre pela metade: “é maior que 50?”. Com 6 perguntas distinguimos 64 casos, o que é pouco. Com 7, são 128."],
  johnson: ["9º ano", "Velocidade e circunferência", "Uma nave dá a volta na Terra num círculo de 6.600 km de raio, a 28.000 km/h. Quanto tempo leva uma volta? Use π = 3,14.", "A volta tem 2 × 3,14 × 6.600 = 41.448 km. O tempo é 41.448 ÷ 28.000 ≈ 1,48 h, perto de 1 hora e 29 minutos. Foi parecido com o voo de Glenn."],
  mandelbrot: ["8º ano", "Medida e escala", "Num mapa, meça um trecho do litoral do Rio com passos de compasso de 2 cm. Repita com passos de 1 cm e de 0,5 cm. O que acontece com o comprimento?", "Ele cresce quando o passo diminui, porque os passos curtos entram nas curvas. O valor depende do mapa: compare os resultados dos grupos."],
  grothendieck: ["8º ano", "Equações e conjuntos numéricos", "Ache todos os pares de números inteiros com x² + y² = 25. Não esqueça os negativos e o zero. Depois ache um par de decimais que também sirva.", "São 12 pares: (±5, 0), (0, ±5), (±3, ±4) e (±4, ±3). Com decimais, por exemplo, 1,4 e 4,8, pois 1,96 + 23,04 = 25."],
  robinson: ["9º ano", "Equações com inteiros", "Com moedas de 2 e de 5 numa terra imaginária, quais valores inteiros você consegue pagar sem troco? E com moedas de 4 e de 6?", "Com 2 e 5, todos, menos 1 e 3. Com 4 e 6, só pares a partir de 4: a soma de dois pares nunca é ímpar. Para esse tipo de equação existe um método. Para todas as equações, não existe."],
  wiles: ["9º ano", "Teorema de Pitágoras e potências", "Ache três ternos de inteiros positivos com x² + y² = z². Depois procure um com x³ + y³ = z³, com números até 12. Qual tentativa chega mais perto?", "Por exemplo: 3, 4, 5; 5, 12, 13; 8, 15, 17. Com cubos não existe. A quase solução é 9³ + 10³ = 1.729 e 12³ = 1.728: errou por 1."]
});
window.IDEIAS = [
{
  id: "zero", sinal: "0", nome: "O zero", chamada: "O nada que virou número",
  resumo: "Escrever que não há nada parece fácil. Levou milhares de anos. Primeiro, o zero foi um lugar vazio. Depois, um sinal. Só no fim virou um número, com o qual se pode fazer conta.",
  linha: [
    ["Babilônia, antes de Cristo", "Os escribas usavam a base 60 e deixavam um espaço quando faltava uma casa. Mais tarde, puseram ali dois risquinhos. Era uma marca de lugar vazio, e não um número."],
    ["Grécia, por volta de 150", "Ptolomeu usou um pequeno círculo nas tabelas de astronomia, para indicar que não havia nada naquela casa.", "ptolomeu"],
    ["América Central", "Os maias, por conta própria, criaram uma concha para o zero.", "ubiratan"],
    ["Índia, 628", "Brahmagupta trata o zero como número: é o resultado de tirar um número dele mesmo. E diz como somar e multiplicar com ele.", "brahmagupta"],
    ["Camboja, 683", "Uma inscrição em pedra traz a data 605 da era Shaka, com um ponto no lugar do zero. É um dos zeros mais antigos com data certa."],
    ["Bagdá, século IX", "Al-Khwarizmi explica os números indianos. Em árabe, zero é sifr, “vazio”. Daí vêm as palavras “cifra” e “zero”.", "alkhwarizmi"],
    ["Itália, 1202", "Fibonacci ensina aos comerciantes os nove algarismos e o sinal 0. Muitos ainda desconfiaram por bastante tempo.", "fibonacci"]
  ],
  imagens: ["zero1", "zero2"], figs: ["ubiratan"],
  pensar: [["O nada existe?", "Aristóteles achava que o vazio não podia existir. Se escrevo 0, estou falando de alguma coisa ou de coisa nenhuma?"], ["Zero maçãs é igual a zero problemas?", "Quando tiramos tudo, o que fica igual e o que fica diferente? O zero depende daquilo que falta?"], ["Por que não se divide por zero?", "Se 6 ÷ 0 fosse um número, multiplicado por 0 ele teria de dar 6. Mas tudo vezes 0 é 0. A regra não é proibição: é falta de resposta."]],
  sala: ["6º ano", "Sistema de numeração", "Escreva 35, 305 e 3.050 em algarismos romanos e nos nossos. Em qual sistema é mais fácil confundir se esquecermos o zero?", "XXXV, CCCV e MMML. No romano não existe zero, porque a posição não muda o valor. No nosso, sem o zero, os três virariam 35."],
  nota: "O manuscrito de Bakhshali também tem pontos para o zero. Um exame de 2017 sugeriu que parte dele é do século III ou IV, mas vários historiadores contestam e o consideram bem mais novo.",
  fontes: [{ t: "MacTutor: uma história do zero (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Zero/" }, { t: "Universidade de Oxford: o manuscrito de Bakhshali (em inglês)", u: "https://www.glam.ox.ac.uk/node/218481" }]
},
{
  id: "pi", sinal: "π", nome: "O π", chamada: "O número que mora em todo círculo",
  resumo: "Meça a volta de qualquer círculo e divida pelo diâmetro. Dá sempre o mesmo número. Há quase quatro mil anos tentamos escrevê-lo por inteiro, e hoje sabemos que é impossível.",
  linha: [
    ["Egito, por volta de 1650 a.C.", "O papiro de Ahmes usa uma regra que equivale a π ≈ 3,16.", "ahmes"],
    ["Siracusa, século III a.C.", "Arquimedes não chuta: prova que o π está entre 3 + {10/71} e 3 + {1/7}.", "arquimedes"],
    ["China, 263", "Liu Hui corta o círculo em polígonos cada vez mais finos e chega a 3,14.", "liuhui"],
    ["China, século V", "Zu Chongzhi prende o π entre 3,1415926 e 3,1415927 e dá a fração 355/113.", "zu"],
      ["Índia, 499", "Aryabhata dá 3,1416 e avisa que é “aproximadamente”.", "aryabhata"],
    ["Índia, por volta de 1400", "Madhava descobre uma soma infinita para o π. Não é mais preciso desenhar.", "madhava"],
      ["Samarcanda, 1424", "Al-Kashi chega a dezesseis casas com um polígono de mais de 805 milhões de lados.", "kashi"],
    ["Londres, 1706", "O galês William Jones usa a letra grega π, inicial de “periferia”. Euler adota o sinal, e ele se espalha.", "euler"],
    ["Berlim, 1761", "Johann Lambert prova que o π não é fração: suas casas não acabam nem se repetem."],
    ["Alemanha, 1882", "Ferdinand von Lindemann prova que ele não é raiz de nenhuma equação com coeficientes inteiros. Resultado: é impossível quadrar o círculo com régua e compasso.", "hipocrates"],
    ["De 1914 até hoje", "As fórmulas de Ramanujan inspiram programas que calculam trilhões de casas.", "ramanujan"]
  ],
  imagens: [], figs: ["arquimedes", "madhava"],
  pensar: [["O π foi inventado ou descoberto?", "O sinal foi inventado. E o número? Se não houvesse ninguém no Universo, a volta de um círculo ainda seria um pouco mais de três diâmetros?"], ["Conhecemos um número que não acaba?", "Sabemos calcular qualquer casa do π, mas nunca veremos todas. Isso é conhecer ou não?"], ["Para que tantas casas?", "Com umas quarenta casas, já se calcula a volta do Universo visível com erro menor que um átomo. Por que continuar?"]],
  sala: ["7º ano", "Aproximações do π", "Transforme em decimais: {25/8}, {22/7} e {355/113}. Compare com 3,14159265. Qual povo chegou mais perto?", "3,125 (Babilônia); 3,142857… (o limite de cima de Arquimedes); 3,14159292… (Zu Chongzhi, na China, século V). O chinês acerta seis casas."],
  fontes: [{ t: "MacTutor: o π através dos tempos (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Pi_through_the_ages/" }]
},
{
  id: "negativos", sinal: "−", nome: "Os números negativos", chamada: "Os números que ninguém queria aceitar",
  resumo: "Hoje aparecem no termômetro, no elevador e no saldo do banco. Mas grandes matemáticos os chamaram de absurdos, falsos e fictícios. Se seu aluno estranha, está em boa companhia.",
  linha: [
    ["China, há cerca de 2.000 anos", "Nos Nove Capítulos, varetas de uma cor são ganhos e de outra são perdas. Liu Hui explica: vermelhas para positivos, pretas para negativos.", "liuhui"],
    ["Alexandria, século III", "Diofanto topa com uma equação de solução negativa e a chama de absurda.", "diofanto"],
    ["Índia, 628", "Brahmagupta dá as regras: fortuna e dívida. O produto de duas dívidas é uma fortuna.", "brahmagupta"],
    ["Bagdá, século IX", "Al-Khwarizmi separa as equações em seis tipos só para não precisar de negativos.", "alkhwarizmi"],
    ["Itália, 1545", "Cardano aceita as soluções negativas, mas as chama de fictícias.", "cardano"],
    ["França, 1637", "Descartes chama as raízes negativas de falsas.", "descartes"],
    ["Inglaterra, 1758", "Francis Maseres ainda escreve um livro contra eles."],
    ["Século XIX", "A matemática deixa de perguntar “o que é” um negativo e passa a perguntar “que regras ele obedece”. A desconfiança acaba."]
  ],
  imagens: [], figs: ["brahmagupta"],
  pensar: [["Pode haver menos que nada?", "Ninguém vê −3 maçãs. Mas uma dívida de 3 reais é bem real. Um número precisa ser visto para existir?"], ["Por que menos vezes menos dá mais?", "Tirar uma dívida é o mesmo que ganhar. Mas a razão mais funda é outra: qualquer escolha diferente quebraria as regras que já valiam. Regras são descobertas ou escolhidas?"], ["O erro dos grandes consola?", "Se gênios levaram séculos para aceitar uma ideia, por que esperamos que um aluno a aceite numa aula?"]],
  sala: ["7º ano", "Soma de inteiros", "Jogo em dupla: um dado e uma reta de −10 a 10, os dois no zero. Resultado par anda para a direita; ímpar, para a esquerda. Escreva cada jogada como soma. Ganha quem chegar primeiro a uma das pontas.", "Exemplo: saíram 4, 3 e 5. 0 + 4 = 4; 4 + (−3) = 1; 1 + (−5) = −4."],
  fontes: [{ t: "NRICH, Universidade de Cambridge: a história dos números negativos (em inglês)", u: "https://nrich.maths.org/5961" }]
},
{
  id: "infinito", sinal: "∞", nome: "O infinito", chamada: "A pergunta que não acaba",
  resumo: "Os gregos tinham medo dele. Galileu desistiu. Cantor entrou e descobriu que há infinitos de tamanhos diferentes. Nenhuma outra ideia aproxima tanto a matemática da filosofia.",
  linha: [
    ["Eleia, século V a.C.", "Zenão mostra que dividir sem fim leva a paradoxos: Aquiles não alcançaria a tartaruga.", "zenao"],
    ["Atenas, século IV a.C.", "Aristóteles separa dois infinitos. O potencial, que sempre pode continuar, ele aceita. O pronto e acabado, não.", "aristoteles"],
    ["Alexandria, cerca de 300 a.C.", "Euclides prova que os primos não acabam, com cuidado: há sempre mais do que qualquer quantidade dada.", "euclides"],
    ["Índia, por volta de 1400", "Madhava soma infinitas parcelas e chega a um número finito.", "madhava"],
    ["Itália, 1638", "Galileu nota que há tantos quadrados perfeitos quanto números, embora pareçam menos. Conclui que “maior” e “menor” não servem para o infinito.", "galileu"],
    ["Paris, 1821", "Cauchy doma as somas infinitas com a ideia de margem de erro.", "cauchy"],
    ["Halle, 1874", "Cantor prova que os números reais são mais numerosos que os naturais. Há mais de um infinito.", "cantor"],
    ["Braunschweig, 1888", "Dedekind transforma a surpresa em definição: infinito é o que tem o tamanho de uma parte de si mesmo.", "dedekind"],
    ["Alemanha, 1925", "Hilbert declara: “Ninguém nos expulsará do paraíso que Cantor criou”.", "hilbert"],
    ["Século XX", "Gödel e Paul Cohen mostram que uma pergunta de Cantor sobre os tamanhos do infinito não pode ser decidida com as regras usuais.", "godel"]
  ],
  imagens: [], figs: ["hilbert", "cantor"],
  pensar: [["O infinito existe ou só pensamos nele?", "O Universo pode ser finito. O tempo pode ter começo. Mas os números não têm fim. Onde mora, então, o infinito?"], ["A parte pode ser igual ao todo?", "Os pares são só uma parte dos naturais. E, no entanto, há um par para cada natural. O que muda no nosso bom senso quando a coleção não acaba?"], ["Um ser finito entende o infinito?", "Nossa vida e nossa memória têm limite. Mesmo assim, provamos coisas sobre o que não tem. O que isso diz sobre nós?"]],
  sala: ["8º ano", "Dízimas periódicas", "Quanto vale 0,999…? Parta de {1/3} = 0,333… e multiplique por 3. Depois, debata com a turma: é quase 1 ou é 1?", "3 × {1/3} = 1 e 3 × 0,333… = 0,999… São dois nomes para o mesmo número: é exatamente 1."],
  fontes: [{ t: "MacTutor: o infinito (em inglês)", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Infinity/" }, SEP("infinity", "Infinity")]
}
];
