// Os personagens do app, do mais antigo ao mais novo. Formato explicado no COMO AUMENTAR.md.
// {a/b} vira fração. s: "fato" (documentado), "tradicao" (contado por autores antigos, séculos depois), "lenda" (sem apoio ou negado pelos historiadores).
const MT = n => ({ t: "MacTutor, Universidade de St Andrews (biografia)", u: "https://mathshistory.st-andrews.ac.uk/Biographies/" + n + "/" });
const SEP = (n, t) => ({ t: "Stanford Encyclopedia of Philosophy: " + t, u: "https://plato.stanford.edu/entries/" + n + "/" });
window.PESSOAS = [
{
  id: "ahmes", nome: "Ahmes", chamada: "O escriba que assinou a matemática", quem: "Escriba", povo: "Egito",
  nasc: "c. 1680 a.C.", morte: "c. 1620 a.C.", local: "Egito (cidade desconhecida)", hoje: "Egito",
  datas: "O MacTutor propõe 1680 a 1620 a.C. O Museu Britânico data o papiro em cerca de 1550 a.C.",
  capa: "ahmes1", retrato: "Não existe retrato de Ahmes. O que sobrou dele é a própria letra, no papiro.",
  resumo: "Há mais de 3.500 anos, um escriba egípcio copiou um rolo de problemas de matemática e fez algo raro: escreveu o próprio nome. É a pessoa mais antiga ligada à matemática que conhecemos pelo nome.",
  historia: [
    ["Um nome no papiro", "Tudo o que sabemos sobre Ahmes está no documento que ele escreveu. Ele mesmo avisa que não é o autor: copiava um texto mais antigo, de cerca de 2000 a.C. Era o trabalho de um escriba, um dos poucos que sabiam ler, escrever e calcular num reino que precisava medir terras, dividir pão e encher celeiros."],
    ["De Tebas a Londres", "Em 1858, o escocês Alexander Henry Rhind, que tinha ido ao Egito por motivo de saúde, comprou o rolo. Em 1863 ele chegou ao Museu Britânico, onde está até hoje. Por isso se chama Papiro de Rhind, embora muitos prefiram a homenagem mais justa: Papiro de Ahmes."],
    ["Um livro de problemas", "O papiro traz tabelas de frações e mais de 80 problemas: divisão de pães, volume de celeiros, áreas, progressões. Não há demonstrações nem fórmulas gerais. O leitor aprende pelo exemplo, repetindo o caminho, e confere a resposta no fim. Parece familiar?"]
  ],
  conceitos: [
    ["Multiplicar só dobrando", "Para fazer 41 × 59, o escriba dobrava o 59 (1, 2, 4, 8, 16, 32 vezes) e somava as linhas que formam 41, isto é, 32 + 8 + 1. É a ideia do sistema binário, usada muito antes dos computadores.", "dobras"],
    ["Frações de numerador 1", "Fora {2/3}, os egípcios escreviam as frações como soma de frações unitárias diferentes. Assim, {2/5} virava {1/3} + {1/15}. O papiro abre com uma tabela pronta para dividir 2 pelos ímpares."],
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
  cartoes: [["Quem é a pessoa mais antiga ligada à matemática que conhecemos pelo nome?", "Ahmes, escriba egípcio que copiou o Papiro de Rhind."], ["Como os egípcios multiplicavam?", "Dobrando um dos números e somando as linhas certas (potências de 2)."], ["O que é a falsa posição?", "Chutar um valor fácil e corrigir a resposta por proporção."]],
  quiz: [["Por que o documento se chama Papiro de Rhind?", ["Rhind era o escriba", "Rhind o comprou no Egito, em 1858", "Rhind é a cidade onde foi achado", "Rhind o traduziu do grego"], 1, "Alexander Henry Rhind comprou o rolo no Egito. Quem o escreveu foi Ahmes."],
    ["Uma quantidade mais a sua quarta parte dá 15. Que quantidade é essa?", ["10", "11", "12", "13"], 2, "12 + 3 = 15. É o Problema 24 do papiro."],
    ["Que fração os egípcios usavam mesmo não tendo numerador 1?", ["{2/3}", "{3/4}", "{2/5}", "{5/6}"], 0, "{2/3} era a exceção; as outras viravam somas de frações unitárias."]],
  fontes: [MT("Ahmes"), { t: "MacTutor: a matemática nos papiros egípcios", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/" }, { t: "Museu Britânico: Papiro de Rhind (EA10057)", u: "https://www.britishmuseum.org/collection/object/Y_EA10057" }]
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
    ["fato", "O texto traz a relação da diagonal do quadrado. Segundo o MacTutor, a versão para qualquer retângulo está em outro Sulbasutra, o de Katyayana."],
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
  fontes: [MT("Baudhayana"), { t: "MacTutor: os Sulbasutras indianos", u: "https://mathshistory.st-andrews.ac.uk/HistTopics/Indian_sulbasutras/" }]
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
    ["lenda", "Que Ptolomeu tenha apenas copiado o catálogo dele. Estudos mostram uma história bem mais complicada."]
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
  resumo: "É a primeira mulher de quem sabemos, com segurança, que teve papel importante na matemática. Ensinou filosofia, geometria e astronomia numa cidade em conflito. Foi assassinada por uma multidão, e virou símbolo.",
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
  fontes: [MT("Hypatia"), { t: "Smithsonian Magazine: Hypatia (em inglês)", u: "https://www.smithsonianmag.com/history/hypatia-ancient-alexandrias-great-female-scholar-10942888/" }]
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
}
];
window.EPOCAS = [
  { nome: "Os primeiros", texto: "Escribas e sacerdotes: medir, repartir, construir.", ids: ["ahmes", "baudhayana"] },
  { nome: "Grécia antiga", texto: "Nasce a pergunta “por quê?”, e com ela a demonstração.", ids: ["tales", "pitagoras", "zenao", "hipocrates", "platao", "eudoxo", "aristoteles"] },
  { nome: "O tempo de Alexandria", texto: "A geometria vira ciência organizada e mede a Terra e o céu.", ids: ["euclides", "arquimedes", "eratostenes", "apolonio", "hiparco"] },
  { nome: "Alexandria romana", texto: "O céu em círculos, os primeiros símbolos, a última mestra.", ids: ["ptolomeu", "diofanto", "hipatia"] },
  { nome: "Índia", texto: "O zero, os negativos e o seno.", ids: ["aryabhata", "brahmagupta"] },
  { nome: "Bagdá", texto: "O encontro da Grécia com a Índia: nasce a álgebra.", ids: ["alkhwarizmi"] }
];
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
  alkhwarizmi3: "Página do livro de álgebra de Al-Khwarizmi."
};
