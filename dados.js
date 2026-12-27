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
}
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
  euclides1: "Papiro de Oxirrinco 29, um dos mais antigos fragmentos dos Elementos (Livro II, proposição 5).", euclides2: "O mestre com o compasso, na Escola de Atenas, de Rafael.", euclides3: "Os Elementos na primeira edição impressa, Veneza, 1482."
};
