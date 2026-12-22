// Fatos: docs/HEROIS_BLACK_ZONE.md e fichas do jogo. "historia" e as frases marcadas são RASCUNHO PARA APROVAÇÃO DO DIRETOR.
export default [
  {
    id: 'operador', nome: 'OPERADOR', cor: '#ff7a2a', classe: 'Soldado', papel: 'Linha de frente', jogavel: true, status: 'Jogável agora',
    frase: 'Atrás de mim, ninguém cai.', // rascunho
    resumo: 'Soldado de base militar. Colete cheio, rádio ligado e gola laranja para o time nunca perder ele de vista.',
    ativa: { nome: 'Escudo Portátil', sim: 'escudo', icone: 'hab_operator', texto: 'Ergue um escudo na frente dele. Tiro que vem de frente, para ali.', dados: ['Bloqueia a frente', 'Flancos abertos'], pronta: false },
    passiva: { nome: 'Recarga Rápida', sim: 'recarga', icone: 'recarga', texto: 'Recarrega qualquer arma mais rápido que os outros heróis.', dados: ['Vale para todas as armas'], pronta: false },
    dicas: 'Entre primeiro, erga o escudo e deixe o time atirar por trás dele.',
    historia: [
      'Ninguém na Base 7 lembra o nome dele. No rádio, ele sempre foi só “Operador”: a voz calma que dizia onde ficar, quando correr e quando prender a respiração.',
      'Na noite do Apagão, ele estava de guarda no portão leste. As luzes morreram, o sol travou no horizonte e uma multidão correu para a saída enquanto a Zona se fechava. A ordem era trancar. Ele arrancou a porta blindada de uma viatura, ergueu na frente do corpo e segurou a passagem aberta por onze minutos.',
      'Quando o portão desceu, duzentas pessoas estavam do lado de fora. Ele ficou do lado de dentro. Daquela porta nasceu o escudo que carrega até hoje, cortado, soldado e remendado tantas vezes que já não sobra nada da peça original.',
      'A base caiu. O rádio, não. Toda vez que alguém novo entra na Zona, a primeira voz que escuta é a dele: “Fica atrás de mim. A gente vai sair daqui.”',
    ],
  },
  {
    id: 'astrea', nome: 'ASTRÉA', cor: '#a57bff', classe: 'Guerreira-deusa', papel: 'Proteção do time', jogavel: true, status: 'Prêmio da Zona Royale',
    frase: 'Eu vi quem atirou.', // rascunho
    resumo: 'Uma deusa grega de coroa de louros, safiras e zero paciência para covardes.',
    ativa: { nome: 'Domínio Divino', sim: 'dominio', icone: 'hab_astrea', texto: 'Abre uma área sagrada ao redor dela. Todo aliado lá dentro recebe menos dano.', dados: ['−35% de dano', '5 s de duração', '8 m de raio', 'Recarga: 90 s'], pronta: true },
    passiva: { nome: 'Julgamento', sim: 'julgamento', icone: 'mira', texto: 'Acertou a Astréa? Um pulso entrega a posição de quem atirou.', dados: ['Revela por 2 s', 'Recarga: 15 s'], pronta: true },
    dicas: 'Segure o Domínio para a troca de tiro decisiva: 90 segundos de recarga é quase uma rodada inteira.',
    historia: [
      'Os antigos contavam que Astréa foi a última divindade a deixar a Terra. Cansada da guerra, subiu ao céu, virou estrela e jurou não voltar enquanto os humanos não aprendessem a ser justos.',
      'Então o sol parou. A Zona abriu uma rachadura entre os dois mundos, e a estrela dela, que brilhava havia milênios no mesmo lugar, caiu no centro do Depósito. Do meio da cratera levantou-se uma mulher de coroa de louros, furiosa por ter sido acordada.',
      'Aqui embaixo ela sangra, cansa e sente medo, como qualquer um. Mas onde ela finca os pés, o chão ainda lembra quem ela é: uma luz antiga se espalha, e as balas perdem a vontade de matar.',
      'Astréa não escolheu um lado. Escolheu uma regra: quem fere pelas costas será visto. E na Zona, ser visto por ela é uma sentença.',
    ],
  },
  {
    id: 'glitch', nome: 'GLITCH', cor: '#35d6ff', classe: 'Gênio da tecnologia', papel: 'Mobilidade', jogavel: false, status: 'Em breve',
    frase: 'O chão é opcional.', // rascunho
    resumo: 'Vinte e poucos anos, óculos grossos, fone no pescoço e um jetpack que ele mesmo montou.',
    ativa: { nome: 'Dash do Jetpack', sim: 'dash', icone: 'pulo', texto: 'Impulso instantâneo para a esquerda, para a direita ou para cima.', dados: ['3 cargas', '8 s por carga', 'Uma de cada vez'], pronta: false, convite: 'Toque para gastar uma carga' },
    passiva: { nome: 'Freio do Jetpack', sim: 'freio', icone: 'rolar', texto: 'Pulou do alto? O jetpack freia antes do chão.', dados: ['Zero dano de queda'], pronta: false },
    dicas: 'Guarde sempre uma carga para fugir. As três voltam em fila: 8, 16 e 24 segundos.',
    historia: [
      'Glitch nunca devia ter chegado perto da Zona. Morava do outro lado do país, consertava fone de ouvido e passava as madrugadas caçando sinais de rádio que ninguém mais escutava.',
      'Numa dessas noites, captou uma transmissão vinda de dentro do Apagão, de onde nada saía fazia anos. Eram nove segundos de chiado e uma voz pedindo ajuda. Ele limpou o áudio quarenta vezes até ter certeza: a voz era a dele.',
      'Com dois propulsores de drone, uma mochila rasgada e muita fita isolante, montou o jetpack em onze dias. Caiu nos três primeiros testes. No quarto, passou por cima do muro.',
      'Agora ele pula entre contêineres atrás da antena que mandou o sinal. Faz piada, muda de assunto, diz que é só curiosidade. Mas a mensagem tinha data, e essa data ainda não chegou.',
    ],
  },
  {
    id: 'raven', nome: 'RAVEN', cor: '#8dff6a', classe: 'Médica de combate', papel: 'Suporte e cura', jogavel: false, status: 'Em breve',
    frase: 'Ainda não te dei permissão para morrer.',
    resumo: 'Ruiva, confiante, sarcástica. Salva a sua vida e reclama do trabalho que deu.',
    ativa: { nome: 'Drone de Cura', sim: 'drone', icone: 'cura', texto: 'Solta um drone que cura, por alguns segundos, todo o time que estiver por perto.', dados: ['Cura em área', 'Fique perto do drone'], pronta: false },
    passiva: { nome: 'Mãos de Médica', sim: 'maos', icone: 'pegar', texto: 'Usa kits de cura mais rápido que os outros heróis.', dados: ['Menos tempo parada'], pronta: false },
    dicas: 'Solte o drone antes do confronto, não depois. Cura boa é a que ninguém percebe.',
    historia: [
      'Raven era a melhor cirurgiã de emergência do hospital de campanha, e a que mais levava advertência. O problema nunca foi a técnica. Foi responder ao general, no meio de uma operação, que ele estava bloqueando a luz.',
      'Ela entrou na Zona num comboio de resgate com doze pessoas. A missão duraria seis horas. Na segunda, os motores apagaram. Na quarta, começaram os tiros. Raven tratou todo mundo no escuro, com uma lanterna na boca e um drone de carga adaptado para levar soro.',
      'Onze voltaram para casa. Ela ainda guarda a ficha do décimo segundo no bolso da jaqueta, com o campo “hora do óbito” em branco. Enquanto não preencher, o caso está aberto.',
      'Por isso ficou. Costura inimigo, amigo e desconhecido, sempre com a mesma cara de tédio e a mesma frase. Parece sarcasmo. É uma promessa.',
    ],
  },
];
