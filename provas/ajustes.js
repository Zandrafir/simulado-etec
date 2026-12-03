// Ajustes de fidelidade ao formato oficial: todas as questões ficam dentro de um bloco com texto de apoio do tema da prova.
// textos: novos textos (elaborados para este simulado). map: número da questão (0 = primeira, na ordem dos arquivos p1..p5) -> chave do texto.
window.AJUSTES = {
p1: {
 textos: {
  nutri: "Uma alimentação equilibrada reúne carboidratos (arroz, pão, batata), proteínas (carnes, ovos, feijão), gorduras, vitaminas e sais minerais. Depois de mastigados e digeridos, os nutrientes são absorvidos e passam para o sangue, que os leva a todas as células. Séculos atrás, marinheiros que ficavam meses no mar sem comer frutas frescas sofriam de escorbuto. Hoje, o rótulo dos alimentos industrializados ajuda o consumidor a escolher melhor: ele informa as calorias, o açúcar e o sódio de cada porção. Saúde é também prática de exercícios, sono e água potável.",
  cozinha: "A cozinha é um pequeno laboratório. Ao preparar suco, o açúcar desaparece na água; ao colocar gelo no copo, o suco esfria; no congelador, a água vira gelo. A massa do pão cresce porque o fermento, formado por fungos microscópicos, “come” o açúcar da farinha e libera gás. Fritar um ovo muda para sempre o seu aspecto, enquanto o limão dá sabor azedo às receitas. Em muitas casas, a jarra de suco de 1,5 litro divide o almoço de domingo entre a família.",
  historia: "Os alimentos também contam a história do Brasil. A mandioca, base da farinha, da tapioca e do beiju, já era cultivada pelos povos indígenas antes da chegada dos portugueses. A busca por especiarias, como pimenta, canela e cravo, levou europeus a cruzar os oceanos. No período colonial, o açúcar enriqueceu os senhores de engenho. Depois da Independência, em 1822, o café passou a dominar as exportações, e sua lavoura dependeu do trabalho escravizado até a Lei Áurea, em 1888.",
  campo: "O Brasil produz mais alimentos do que consome e está entre os maiores exportadores de soja, carne e café do mundo. Mesmo assim, milhões de pessoas ainda enfrentam a fome, porque o problema está no acesso: sem renda, não há como comprar comida. O clima tropical favorece o cultivo na maior parte do país, e as regiões Sudeste e Centro-Oeste concentram grande parte da produção e da população. Cresce o consumo de alimentos orgânicos, produzidos sem agrotóxicos, mas a maior parte da carga ainda viaja por caminhões nas rodovias.",
  saude: "A saúde de uma cidade depende de saneamento básico. Quando a água não é tratada e o esgoto corre a céu aberto, aumentam as verminoses e outras doenças. Água parada em pneus e vasos também cria o ambiente ideal para o mosquito da dengue. Por isso, as campanhas de saúde pública pedem que todos lavem as mãos, guardem a comida em local protegido e eliminem os criadouros do mosquito."
 },
 map: {4:'nutri',5:'nutri',6:'nutri',24:'nutri',25:'nutri',42:'nutri',49:'nutri',
  7:'cozinha',8:'cozinha',14:'cozinha',15:'cozinha',16:'cozinha',26:'cozinha',38:'cozinha',
  9:'historia',17:'historia',27:'historia',28:'historia',44:'historia',45:'historia',
  10:'campo',18:'campo',29:'campo',31:'campo',46:'campo',47:'campo',
  23:'saude',48:'saude',
  30:'feira',34:'feira',39:'feira',40:'feira',41:'feira',35:'horta'}
},
p2: {
 textos: {
  tratamento: "Antes de chegar às torneiras, a água dos rios passa por uma estação de tratamento. Primeiro, produtos químicos juntam a sujeira em flocos; depois, esses flocos se depositam no fundo dos tanques; a água atravessa filtros de areia e recebe cloro, que elimina microrganismos. O esgoto, quando lançado sem tratamento em lagos e represas, provoca problemas graves, como a proliferação de algas e a morte de peixes.",
  propriedades: "A água tem propriedades pouco comuns. Ela é formada por moléculas de hidrogênio e oxigênio, que podem ser separadas por eletricidade. Ao congelar, ocupa mais espaço, por isso o gelo flutua. Representa cerca de 60% da massa do corpo humano e ajuda a regular a temperatura corporal. Em cidades de grande altitude, ela ferve a uma temperatura menor que 100 °C, e, sob o mar, os sons viajam por longas distâncias, o que permite a golfinhos e baleias se comunicarem.",
  agua_historia: "Desde a Antiguidade, a água orientou a ocupação humana. O Nilo, no Egito, e o Tigre e o Eufrates, na Mesopotâmia, tornaram férteis as terras onde surgiram as primeiras grandes civilizações. Os romanos construíram aquedutos para levar água às cidades. No Brasil colonial, algumas moendas de cana eram movidas por rodas-d’água, e os bandeirantes usavam rios como o Tietê para penetrar no interior do território.",
  rios_brasil: "O Brasil tem uma das maiores redes de rios do planeta. A bacia Amazônica é a maior do mundo em volume de água. O rio São Francisco, que nasce em Minas Gerais e atravessa o semiárido nordestino, é chamado de “rio da integração nacional”. Muitos rios abastecem usinas hidrelétricas, como a de Itaipu, que fornecem grande parte da energia do país. Em regiões secas, famílias constroem cisternas para guardar a água das poucas chuvas.",
  saude_urbana: "A Revolução Industrial fez as cidades inglesas crescerem sem esgoto, e a água contaminada espalhou a cólera. No Brasil, no início do século XX, as campanhas sanitárias no Rio de Janeiro provocaram a Revolta da Vacina, em 1904. Ainda hoje, a falta de saneamento causa doenças como cólera, hepatite A e leptospirose, e as enchentes, nas grandes cidades, atingem principalmente quem vive em áreas de risco.",
  consumo: "Em uma residência, o consumo de água depende dos hábitos da família. Uma caixa-d’água de 2 m por 1,5 m por 1 m abastece a casa por alguns dias; um banho demorado gasta muito mais água que um banho curto; uma torneira mal fechada desperdiça litros por hora. Para entender o consumo, as famílias anotam o volume diário gasto em um caderno e calculam a média da semana. Uma gota de água tem apenas cerca de 0,00005 litro, mas muitas gotas somam um grande desperdício."
 },
 map: {7:'aquifero',14:'tratamento',15:'tratamento',30:'tratamento',
  16:'propriedades',27:'propriedades',28:'propriedades',31:'propriedades',44:'propriedades',45:'propriedades',
  21:'agua_historia',22:'agua_historia',23:'agua_historia',48:'agua_historia',49:'agua_historia',
  24:'rios_brasil',25:'rios_brasil',26:'rios_brasil',43:'rios_brasil',
  29:'saude_urbana',40:'saude_urbana',41:'saude_urbana',42:'saude_urbana',
  32:'consumo',33:'consumo',34:'consumo',46:'consumo',47:'consumo',
  17:'represa',35:'represa'}
},
p3: {
 textos: {
  casa_energia: "A conta de luz de uma casa depende da potência dos aparelhos e do tempo de uso. Lâmpadas de LED consomem muito menos energia que as incandescentes, e as tomadas e lâmpadas de uma residência são ligadas em paralelo, para que cada aparelho funcione de forma independente. O chuveiro elétrico é um dos maiores consumidores: ele aquece a água por meio de uma resistência. Cada vez mais famílias instalam painéis solares no telhado, que transformam a luz do Sol em eletricidade, e calculam em quanto tempo a economia paga o investimento.",
  fosseis: "Petróleo, carvão e gás natural são combustíveis fósseis, formados ao longo de milhões de anos. O Brasil tem grandes reservas de petróleo na camada do pré-sal, no fundo do oceano. A queima desses combustíveis em carros, caminhões e indústrias libera gás carbônico, que intensifica o efeito estufa e o aquecimento global. Nos dias frios, quando ocorre a inversão térmica, a poluição fica presa perto do solo e agrava os problemas respiratórios nas grandes cidades.",
  viagens: "Planejar uma viagem é fazer contas. Um aplicativo de transporte cobra uma taxa fixa mais um valor por quilômetro; para uma viagem de carro, calcula-se o gasto com combustível pelo consumo do veículo; e, para chegar mais rápido de casa à escola, algumas pessoas escolhem o caminho em linha reta. No Brasil, a maior parte das cargas e dos passageiros viaja por rodovias, enquanto um voo internacional exige atenção aos fusos horários. Até as placas dos veículos, no padrão Mercosul, são formadas por combinações de letras e números.",
  mensagens: "No grupo da turma, os alunos combinaram o trajeto até o museu. Ana escreveu: “vc vem de bike ou de busão? tô te esperando no metrô”. Pedro respondeu que a bicicleta não poderia entrar no vagão, porque o aviso da estação diz: “É proibida a entrada de bicicletas no vagão”. Mais tarde, o grupo lembrou que, no sábado, todos assistiram ao documentário sobre transporte sustentável e que o prefeito anunciou que o transporte público será gratuito aos domingos.",
  historia_energia: "A história dos transportes e da energia acompanha a história da economia. A máquina a vapor, movida a carvão, impulsionou a Revolução Industrial. No início do século XX, Henry Ford adotou a linha de montagem e popularizou o automóvel. Com o petróleo mais caro, a partir de 1973, vários países buscaram fontes alternativas. No Brasil, o governo de Getúlio Vargas criou a Companhia Siderúrgica Nacional e, depois, a Petrobras, e o de Juscelino Kubitschek atraiu a indústria automobilística e construiu Brasília.",
  seguranca: "Quando um ônibus freia de repente, os passageiros em pé são lançados para a frente, porque o corpo tende a continuar em movimento. É por isso que o cinto de segurança e os apoios de mão são tão importantes: eles aplicam a força necessária para frear o corpo junto com o veículo."
 },
 map: {23:'casa_energia',24:'casa_energia',25:'casa_energia',29:'casa_energia',46:'casa_energia',
  26:'fosseis',27:'fosseis',28:'fosseis',45:'fosseis',
  30:'viagens',31:'viagens',32:'viagens',33:'viagens',41:'viagens',42:'viagens',
  34:'mensagens',35:'mensagens',36:'mensagens',37:'mensagens',49:'mensagens',
  38:'historia_energia',39:'historia_energia',40:'historia_energia',47:'historia_energia',48:'historia_energia',
  43:'seguranca',44:'seguranca'}
},
p4: {
 textos: {
  historia_cidade: "No início do século XX, as grandes cidades brasileiras passaram por reformas. No Rio de Janeiro, o prefeito Pereira Passos demoliu cortiços do centro para abrir avenidas, e muitos moradores pobres foram para os morros. Em São Paulo, a industrialização atraiu imigrantes e operários, e as jornadas longas e os baixos salários levaram a greves, como a grande greve geral de 1917.",
  historia_info: "A comunicação sempre mudou a sociedade. No século XV, a prensa de Gutenberg barateou os livros; no século XIX, o telégrafo permitiu enviar notícias em minutos. Na Guerra Fria, Estados Unidos e União Soviética disputaram a tecnologia, e a corrida espacial começou com o satélite Sputnik. Durante a ditadura civil-militar brasileira, jornais enfrentaram a censura publicando receitas de bolo no lugar de reportagens proibidas, e a Constituição de 1988 restabeleceu a liberdade de expressão.",
  cidade_geo: "As cidades brasileiras cresceram rápido e de forma desigual. Quando cidades vizinhas se juntam, ocorre a conurbação, como na Grande São Paulo. Bairros antigos valorizados atraem moradores de maior renda, e os antigos moradores são empurrados para longe, em um processo chamado gentrificação. O excesso de asfalto e concreto forma ilhas de calor. Para atender a novas necessidades de deslocamento, surgiram bicicletas e patinetes de aluguel, e a sombra de um prédio ou de um poste revela a sua altura por semelhança de triângulos.",
  digital_geo: "Os celulares usam o GPS para indicar a posição de cada pessoa por coordenadas geográficas. A automação e a inteligência artificial transformam o trabalho: tarefas repetitivas são substituídas por máquinas, e os trabalhadores precisam de novas qualificações. Mas o acesso à internet de qualidade ainda é desigual no país, e a exclusão digital atinge famílias de baixa renda e moradores de áreas rurais.",
  telas: "Crianças e jovens passam muitas horas diante de telas. Estudos associam o uso prolongado de celular e computador ao aumento da miopia, e a luz azul das telas pode atrasar o sono por inibir a produção de melatonina. Ao receber uma notificação, o som é levado ao cérebro por neurônios; os aparelhos se comunicam por ondas eletromagnéticas. Em uma pesquisa na escola, os alunos registraram o tempo diário de tela, e cada aparelho tem uma bateria cuja duração depende do consumo médio. Os arquivos, como as fotos, são medidos em bytes, em múltiplos de 2¹⁰."
 },
 map: {14:'fakenews',38:'celular',45:'cordel',
  22:'historia_cidade',23:'historia_cidade',
  24:'historia_info',25:'historia_info',26:'historia_info',48:'historia_info',49:'historia_info',
  27:'cidade_geo',28:'cidade_geo',29:'cidade_geo',39:'cidade_geo',40:'cidade_geo',
  30:'digital_geo',46:'digital_geo',47:'digital_geo',
  31:'telas',32:'telas',33:'telas',34:'telas',35:'telas',36:'telas',37:'telas'}
},
p5: {
 textos: {
  ocupacao: "A ocupação da Amazônia é marcada por disputas. O Tratado de Madri (1750) reconheceu o domínio português sobre grande parte da região. Na Cabanagem (1835-1840), indígenas, caboclos e escravizados se revoltaram contra a elite do Grão-Pará. Na ditadura civil-militar, o lema “integrar para não entregar” abriu estradas como a Transamazônica. Nos anos 1980, o seringueiro Chico Mendes lutou pelas reservas extrativistas, áreas em que as comunidades usam a floresta de modo sustentável. Imagens de satélite mostram que terras indígenas e unidades de conservação têm taxas de desmatamento bem menores do que as áreas ao redor.",
  pesquisa_campo: "Uma equipe de pesquisadores estuda um igarapé na floresta. Em uma amostra de 40 espécies de peixes, 12 são carnívoras, 20 são onívoras e as demais são herbívoras. O grupo também mede a copa das castanheiras, de forma aproximadamente circular, e dimensiona a área de um viveiro de mudas para reflorestamento, de formato retangular. Para coletar amostras, será preciso escolher alguns dos igarapés da região, e os custos do projeto dependem do número de mudas produzidas.",
  biodiversidade: "A Amazônia abriga uma parte enorme das espécies do planeta. As plantas e os animais formam teias de relações: a castanheira depende de abelhas grandes para a polinização e da cotia para dispersar suas sementes. A cor das flores e dos frutos de uma planta é determinada por genes herdados dos pais. Em um ambiente alterado por um incêndio, os insetos mais camuflados sobrevivem mais, e a energia dos produtores diminui a cada nível da cadeia alimentar.",
  clima_amazonia: "O clima equatorial da Amazônia é quente e úmido o ano todo. As queimadas liberam gás carbônico e intensificam o efeito estufa, e o Acordo de Paris, de 2015, pede aos países que reduzam suas emissões. A fotossíntese da floresta absorve parte desse gás e libera oxigênio, mas, quando a mata é queimada, ocorre o processo inverso: a combustão consome oxigênio e libera carbono.",
  rio_negro: "Perto de Manaus, o rio Negro e o Solimões correm lado a lado sem se misturar: as águas escuras e mais lentas de um encontram as águas claras e mais rápidas do outro. Os barcos de madeira que navegam por esses rios flutuam porque deslocam um volume de água cujo peso equilibra o peso da embarcação, e a água dos rios ajuda a manter a temperatura do ar mais estável, pois esquenta e esfria mais devagar que o solo.",
  mapa_amazonia: "Nos mapas, a Amazônia aparece de formas diferentes, de acordo com a projeção usada. A projeção de Mercator, muito comum, preserva a forma dos continentes, mas aumenta as áreas perto dos polos. O “arco do desmatamento” é uma faixa que vai do leste do Pará ao Acre, passando pelo norte de Mato Grosso e por Rondônia, onde a pecuária, a soja e a extração ilegal de madeira avançam sobre a floresta."
 },
 map: {5:'rios',16:'acai',27:'poema',28:'poema',29:'poema',49:'poema',
  21:'ocupacao',22:'ocupacao',23:'ocupacao',46:'ocupacao',47:'ocupacao',48:'ocupacao',
  30:'pesquisa_campo',31:'pesquisa_campo',32:'pesquisa_campo',33:'pesquisa_campo',34:'pesquisa_campo',
  35:'biodiversidade',36:'biodiversidade',37:'biodiversidade',38:'biodiversidade',
  39:'clima_amazonia',41:'rio_negro',42:'clima_amazonia',43:'clima_amazonia',
  40:'rio_negro',44:'rio_negro',11:'mapa_amazonia',45:'mapa_amazonia'}
}
};
