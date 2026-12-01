import { normalize, curitibaToday, matchesQuery } from './domain.ts';


{
/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P = {
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  mask:'<path d="M4 4h16v6a8 8 0 0 1-16 0z"/><path d="M9 9h.01M15 9h.01"/><path d="M9 13a3 3 0 0 0 6 0"/>',
  film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4"/>',
  palette:'<path d="M12 21a9 9 0 1 1 9-9c0 2.5-2 3.5-4 3.5h-2a2 2 0 0 0-1.5 3.3A1.4 1.4 0 0 1 12 21z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="11" cy="7" r="1.2"/><circle cx="16" cy="8.5" r="1.2"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
  dance:'<circle cx="13" cy="4" r="2"/><path d="M8 21l3-6 3 2v4M11 15l-1-5 4-2 3 3 3 1M10 10l-4 1"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  spark:'<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3.5 3.5M15.5 15.5L19 19M5 19l3.5-3.5M15.5 8.5L19 5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  pin:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  ticket:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 7v2M13 11v2M13 15v2"/>',
  camera:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0"/><circle cx="17" cy="7" r="2.5"/><path d="M17 13a5 5 0 0 1 5 5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  check:'<path d="M4 12l5 5L20 6"/>',
  back:'<path d="M15 18l-6-6 6-6"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4 8 8 12 8zM12 8s2-5 4.5-4S16 8 12 8z"/>',
  heart:'<path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  access:'<circle cx="12" cy="4" r="2"/><path d="M5 8h14M12 8v6M12 14l-4 7M12 14l4 7"/>',
  wheel:'<circle cx="11" cy="4" r="2"/><path d="M11 7v6h6l2 6"/><path d="M15 17a5 5 0 1 1-6-6"/>',
  ear:'<path d="M6 9a6 6 0 0 1 12 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  hand:'<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V3.5a1.5 1.5 0 0 1 3 0V10M14 10V5a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3 14.5a1.5 1.5 0 0 1 2.3-2L8 15"/>',
  moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  cc:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10.2a2.2 2.2 0 1 0 0 3.6M17 10.2a2.2 2.2 0 1 0 0 3.6"/>',
  sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  play:'<path d="M7 4l13 8-13 8z"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
  star:'<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  flame:'<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8a7 7 0 0 0 7 7z"/>',
  copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
  map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'
};
const logo = (cls = '') => `<span class="logo ${cls}" role="img" aria-label="ocupa"><span aria-hidden="true" style="display:inline-flex;align-items:flex-end">${'ocupa'.split('').map((c, i) => `<span class="l" style="--i:${i}">${c}</span>`).join('')}<span class="dot"></span></span></span>`;
const reduced = () => (S && S.st && S.st.rm) || matchMedia('(prefers-reduced-motion: reduce)').matches;
const ic = (n, s = 22, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------- dados ---------- */
const CATS = {
  show:{n:'Show',c:'#FF0090',i:'music'}, teatro:{n:'Teatro',c:'#00F5FF',i:'mask'}, cinema:{n:'Cinema',c:'#D4FF00',i:'film'},
  expo:{n:'Exposição',c:'#A98BFF',i:'palette'}, rima:{n:'Batalha de rima',c:'#FF7A3D',i:'mic'}, danca:{n:'Dança',c:'#FFD60A',i:'dance'},
  sarau:{n:'Sarau e poesia',c:'#3DFFB0',i:'book'}, oficina:{n:'Oficina',c:'#7AA2FF',i:'tool'}, festa:{n:'Festa',c:'#FF6B8B',i:'spark'}
};
const ACC = {
  libras:{n:'Intérprete de Libras',i:'hand'}, cadeira:{n:'Acesso para cadeira de rodas',i:'wheel'},
  audio:{n:'Audiodescrição',i:'eye'}, legenda:{n:'Legendas',i:'cc'}, sensorial:{n:'Ambiente sensorial tranquilo',i:'moon'}
};
const MUSIC = ['Rap e hip-hop','MPB','Samba e pagode','Rock','Indie','Eletrônica','Funk','Jazz e blues','Pop','Forró','Reggae','Metal','Sertanejo','Erudito'];
const REGIONS = ['Centro','Portão','Boa Vista','Santa Felicidade','Cajuru','Boqueirão','Pinheirinho','CIC','Bairro Novo','Tatuquara'];
const SEED = [
  /* rolês reais de curitiba — semana de 24 a 30 de novembro de 2026 (fontes: prefeitura, teatro guaíra, bem paraná, tribuna, paranashop) */
  {id:'r1',t:'Abertura do Natal de Curitiba com Luiza Possi',cat:'show',g:['MPB','Pop'],date:'2026-11-24',h:'20:00',v:'Praça Santos Andrade (em frente ao Guaíra)',r:'Centro',p:0,acc:[],go:412,code:'2411',desc:'Show de abertura do Natal de Curitiba 2026 com Luiza Possi e a Orquestra Musicale. Primeira das mais de 150 atrações da temporada. Gratuito.'},
  {id:'r2',t:'Roda-gigante do Natal na Rua XV',cat:'festa',g:[],date:'2026-11-25',until:'2026-12-26',off:[1],h:'16:00',v:'Calçadão da Rua XV de Novembro',r:'Centro',p:0,acc:[],go:268,code:'1525',desc:'A roda-gigante do Natal volta pro calçadão da XV, com a Casa do Natal ao lado pra montar cartão-postal antes de embarcar. De terça a domingo, das 16h às 22h, até 26 de dezembro. Gratuito.'},
  {id:'r3',t:'Estações de Luz',cat:'expo',g:[],date:'2026-11-24',until:'2027-01-06',h:'19:00',v:'Estações-tubo do Centro (Passeio Público, Rui Barbosa, Estação Central)',r:'Centro',p:0,acc:[],go:97,code:'1900',desc:'20 estações-tubo viram instalações de luz de Natal. Todo dia a partir das 19h, até 6 de janeiro. Gratuito.'},
  {id:'r4',t:'Festival Homero Curitiba 2026',cat:'teatro',g:[],date:'2026-11-26',until:'2026-11-29',h:'20:00',v:'Teatro José Maria Santos',r:'Centro',p:80,pl:'R$ 80 (meia R$ 40)',acc:[],go:64,code:'2629',desc:'Etapa final do festival da Cia. Iliadahomero de Teatro, que encena os cantos da Ilíada e da Odisseia. Quinta a domingo às 20h, 90 minutos, classificação 12 anos. Ingressos no DiskIngressos e na bilheteria do Guaíra.'},
  {id:'r5',t:'Maria Rita · Redescobrir Vol. 2',cat:'show',g:['MPB','Samba e pagode'],date:'2026-11-27',h:'21:15',v:'Teatro Positivo',r:'Santa Felicidade',p:160,pl:'a partir de R$ 160',acc:[],go:321,code:'2715',desc:'Maria Rita traz a turnê Redescobrir Vol. 2 pro Teatro Positivo (Campo Comprido). Portões às 20h15. Ingressos no Disk Ingressos e nas bilheterias.'},
  {id:'r6',t:'Abrace o Mundo',cat:'teatro',g:[],date:'2026-11-27',until:'2026-12-23',off:[3],h:'20:00',v:'Escadarias da UFPR, Praça Santos Andrade',r:'Centro',p:0,acc:[],go:233,code:'2700',desc:'Espetáculo de Natal da Fundação Cultural de Curitiba num palcão montado nas escadarias do prédio histórico da UFPR. Às 20h, todo dia menos quarta, até 23 de dezembro. Gratuito.'},
  {id:'r7',t:'Os Garotin · Força da Juventude',cat:'show',g:['MPB','Pop','Samba e pagode'],date:'2026-11-28',h:'22:00',v:'Cine Lido Curitiba',r:'Centro',p:200,pl:'a partir de R$ 200 (meia R$ 100)',acc:[],go:287,code:'2822',desc:'Show da turnê Força da Juventude no Cine Lido (Rua Desembargador Ermelino de Leão, 160). Portões às 19h. Ingressos na Ticketmaster e na bilheteria do Couto Pereira.'},
  {id:'r8',t:'Festival Connexions: Claudia Castelo Branco & Bianca Gismonti',cat:'show',g:['Jazz e blues','MPB','Erudito'],date:'2026-11-28',h:'20:00',v:'Teatro Paiol',r:'Centro',p:120,pl:'R$ 120 (meia R$ 60)',acc:[],go:58,code:'2820',desc:'O duo de pianistas comemora 20 anos de parceria na primeira noite do Festival Connexions. Passaporte pros dois dias: R$ 180 (meia R$ 90).'},
  {id:'r9',t:'Ballet of Lights: A Bela Adormecida',cat:'danca',g:['Erudito'],date:'2026-11-28',h:'16:00',v:'Teatro da FEPC',r:'Centro',p:60,pl:'a partir de R$ 60',acc:[],go:73,code:'2816',desc:'Balé com figurinos e cenário iluminados contando A Bela Adormecida. Sessão de sábado à tarde, boa pra ir com a família.'},
  {id:'r10',t:'Festival Connexions: Los Arregladores',cat:'show',g:['Jazz e blues','MPB'],date:'2026-11-29',h:'20:00',v:'Teatro Paiol',r:'Centro',p:120,pl:'R$ 120 (meia R$ 60)',acc:[],go:44,code:'2920',desc:'Segunda noite do Festival Connexions no Teatro Paiol (Prado Velho). Passaporte pros dois dias: R$ 180 (meia R$ 90).'},
  {id:'r11',t:'Nando Reis · Sou Delas',cat:'show',g:['MPB','Rock','Pop'],date:'2026-11-29',h:'21:00',v:'Ópera de Arame',r:'Boa Vista',p:0,pl:'valor na bilheteria',acc:[],go:356,code:'2921',desc:'Show inédito em voz e violão com as músicas que o Nando escreveu pra vozes femininas, principalmente Cássia Eller e Marisa Monte. Primeira vez do projeto em Curitiba.'},
  {id:'r12',t:'Tom na Fazenda',cat:'teatro',g:[],date:'2026-11-29',h:'19:00',v:'Teatro Guaíra (Guairão)',r:'Centro',p:50,pl:'R$ 50 a R$ 200 (meia R$ 25 a R$ 100)',acc:[],go:142,code:'2919',desc:'A peça com Armando Babaioff chega ao Guairão. Ingressos no DiskIngressos.'},
  {id:'r13',t:'World Press Photo',cat:'expo',g:[],date:'2026-11-24',until:'2026-12-20',off:[1],h:'10:00',hs:{0:'10:00 às 19:00'},v:'CAIXA Cultural Curitiba',r:'Centro',p:0,acc:[],go:118,code:'2012',desc:'As fotos premiadas do fotojornalismo mundial na CAIXA Cultural (Rua Conselheiro Laurindo, 280). Terça a sábado das 10h às 20h, domingo das 10h às 19h, até 20 de dezembro. Gratuito, 12 anos.'},
  {id:'r14',t:'Toda Árvore Tem Raiz',cat:'expo',g:[],date:'2026-11-24',until:'2027-02-21',off:[1],h:'10:00',v:'CAIXA Cultural Curitiba',r:'Centro',p:0,acc:[],go:61,code:'2102',desc:'Exposição gratuita na CAIXA Cultural (Rua Conselheiro Laurindo, 280). Terça a sábado das 10h às 20h, domingo das 10h às 19h, até 21 de fevereiro.'},
  {id:'r15',t:'Cirque du Soleil · Alegría',cat:'teatro',g:[],date:'2026-11-19',until:'2026-12-13',off:[1,2],h:'20:00',hs:{0:'15:00 e 19:00',3:'21:00',4:'21:00',5:'16:00 e 20:00',6:'16:00 e 20:00'},v:'Grande Tenda, Expotrade (Pinhais)',r:'Pinhais (RMC)',p:240,pl:'a partir de R$ 240',acc:[],go:504,code:'1312',desc:'Alegría – In A New Light na Grande Tenda do Expotrade, em Pinhais. Quarta e quinta 21h; sexta e sábado 16h e 20h; domingo 15h e 19h. Sem sessões segunda e terça. Até 13 de dezembro.'},
  {id:'r16',t:'Natal da Família Moletta',cat:'festa',g:[],date:'2026-11-24',until:'2027-01-03',h:'19:30',v:'Rua Nicola Pellanda, 5962 (Umbará)',r:'Bairro Novo',p:40,pl:'R$ 40 (meia R$ 20)',acc:[],go:189,code:'0301',desc:'A casa enfeitada mais famosa do Umbará. Domingo a quinta das 19h30 às 22h30, sexta e sábado até 23h. R$ 30 com 1 kg de alimento; até 5 anos não paga. Até 3 de janeiro.'},
  {id:'r17',t:'Roma e Pompeia: O Esplendor e a Tragédia',cat:'expo',g:[],date:'2026-11-24',until:'2027-01-31',h:'10:00',hs:{0:'12:00'},v:'Shopping Estação (piso L2)',r:'Centro',p:100,pl:'R$ 100 (meia R$ 50)',acc:[],go:96,code:'3101',desc:'Exposição sobre Roma antiga e a erupção que soterrou Pompeia. Segunda a sábado das 10h às 22h, domingo das 12h às 21h, até 31 de janeiro.'}
];
const PEOPLE = [
  ['Ana Lu','Centro',412],['Rafa M.','CIC',388],['Jéssica T.','Boqueirão',351],['Thiago K.','Centro',298],
  ['Bia R.','Portão',260],['Duda F.','Pinheirinho',215],['Léo S.','Boa Vista',190],['Marina P.','Centro',164],
  ['Gui O.','Cajuru',133],['Nat V.','Santa Felicidade',98],['Pedro H.','CIC',72],['Camila A.','Bairro Novo',51]
];
const GROUPS = [
  {id:'g1',n:'Rima e Batalhas CWB',tags:['rima','Rap e hip-hop'],m:342,cat:'rima',desc:'Quem curte batalha, slam e rap. A gente combina de ir junto e divulga as batalhas da semana.'},
  {id:'g2',n:'Rolê MPB e Samba',tags:['show','MPB','Samba e pagode'],m:218,cat:'show',desc:'Rodas de samba, shows de MPB e choro pela cidade.'},
  {id:'g3',n:'Cinéfilos do Passeio',tags:['cinema'],m:156,cat:'cinema',desc:'Mostras, cineclubes e sessões especiais. Depois do filme tem conversa.'},
  {id:'g4',n:'Palco de Teatro',tags:['teatro','danca'],m:97,cat:'teatro',desc:'Teatro, dança e performance. Dicas de espetáculo e caronas.'},
  {id:'g5',n:'Underground Eletrônico',tags:['festa','Eletrônica'],m:410,cat:'festa',desc:'Festas e coletivos de música eletrônica, do Centro às quebradas.'},
  {id:'g6',n:'Poesia de Bolso',tags:['sarau'],m:88,cat:'sarau',desc:'Saraus, slams e lançamentos de livros independentes.'},
  {id:'g7',n:'Arte de Rua e Lambe',tags:['oficina','expo'],m:121,cat:'oficina',desc:'Grafite, lambe, feiras e oficinas de arte.'},
  {id:'g8',n:'Rolês Acessíveis',tags:['acc'],m:64,cat:'acc',desc:'Eventos com Libras, audiodescrição, acesso para cadeira de rodas e sessões sensoriais.'}
];
const SEEDPOSTS = {
  g2:[['Thiago K.','Maria Rita sexta no Positivo, quem vai? Bora rachar o uber.'],['Ana Lu','Nando Reis domingo na Ópera de Arame, voz e violão só com as da Cássia 😭']],
  g3:[['Marina P.','World Press Photo na Caixa Cultural tá de graça até 20/12, vale muito.']],
  g4:[['Bia R.','Festival Homero no Zé Maria Santos de quinta a domingo. Alguém topa sábado?'],['Duda F.','Abrace o Mundo nas escadarias da UFPR começa sexta, de graça.']],
  g5:[['Léo S.','Os Garotin sábado no Cine Lido, portão abre 19h!']],
  g8:[['Jéssica T.','Antes de ir, liga pro local e confirma a acessibilidade. Ajuda a gente marcar no app depois 💛']]
};
const REWARDS = [
  {id:'r1',n:'Café + pão de queijo',v:'Café do Paço',c:40,i:'flame',col:'#FFD60A'},
  {id:'r2',n:'Chope artesanal',v:'Bar parceiro do Largo',c:60,i:'star',col:'#FF0090'},
  {id:'r3',n:'Porção de fritas',v:'Basement Cultural',c:80,i:'heart',col:'#FF7A3D'},
  {id:'r4',n:'50% no ingresso',v:'Cine Passeio',c:100,i:'film',col:'#D4FF00'},
  {id:'r5',n:'Print de artista local',v:'Feira de Arte Independente',c:120,i:'palette',col:'#A98BFF'},
  {id:'r6',n:'Camiseta ocupa.',v:'Retirada em qualquer parceiro',c:200,i:'gift',col:'#00F5FF'}
];
const COVERS = {pink: 'linear-gradient(120deg,#FF0090,#A98BFF,#FF0090)', cyan: 'linear-gradient(120deg,#00F5FF,#7AA2FF,#00F5FF)', lime: 'linear-gradient(120deg,#D4FF00,#3DFFB0,#D4FF00)', sunset: 'linear-gradient(120deg,#FF7A3D,#FF0090,#FFD60A)', festa: 'linear-gradient(120deg,#FF0090,#00F5FF,#D4FF00,#FF0090)', noite: 'linear-gradient(120deg,#22223A,#3A2A6E,#0D0D1A)'};
const COVERN = {pink: 'Rosa', cyan: 'Ciano', lime: 'Lima', sunset: 'Pôr do sol', festa: 'Festa', noite: 'Noite'};
const PRON = ['', 'ele/dele', 'ela/dela', 'elu/delu', 'prefiro não dizer'];
const AVC = ['#FF0090','#00F5FF','#D4FF00','#A98BFF','#FF7A3D','#FFD60A','#3DFFB0','#7AA2FF'];
const avc = s => AVC[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length];
function avatar(u, size = 34, cls = '') { const src=u.photo||''; return `<span class="av ${cls}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .36)}px;background:${u.color || '#FF0090'};border:0">${src ? `<img src="${src}" alt="">` : u.photoKey ? `<img data-photo-key="${esc(u.photoKey)}" alt="">` : esc(ini(u.name || '?'))}</span>`; }
const ini = s => String(s).trim().split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase();

/* ---------- datas ---------- */
const [todayYear,todayMonth,todayDay]=curitibaToday().split('-').map(Number); const today=new Date(todayYear,todayMonth-1,todayDay);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addD = n => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const WDF = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const MO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const diffD = s => Math.round((parse(s) - today) / 864e5);
const dLabel = s => { const n = diffD(s), d = parse(s); return n === 0 ? 'Hoje' : n === 1 ? 'Amanhã' : `${WD[d.getDay()]}, ${d.getDate()} ${MO[d.getMonth()]}`; };
const dFull = s => { const d = parse(s), n = diffD(s); return `${n === 0 ? 'Hoje, ' : n === 1 ? 'Amanhã, ' : ''}${WDF[d.getDay()]}, ${d.getDate()} de ${MO[d.getMonth()]}`; };
const money = v => !v ? 'Grátis' : 'R$ ' + Number(v).toFixed(2).replace('.', ',');

/* ---------- estado ---------- */
const KEY = 'ocupa-proto-v1';
const fresh = () => ({role:null, u:null, o:null, users:{}, orgs:{}, ev:{}, mine:[], posts:{}, myGroups:[], st:{t:'dark', fs:1, hc:false, rm:false}});
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
S = Object.assign(fresh(), S);
S.mine=(S.mine||[]).map(e=>({...e, owner:(e.owner==='me'||e.owner===S.o?.email)?(S.o?.id||S.o?.email||'local-org'):e.owner}));
if (S.draft && !S.drafts) S.drafts = {[S.o?.id||S.o?.email||'local-org']:S.draft};
if (S.drafts) S.draft=S.drafts[S.o?.id||S.o?.email||'local-org']||null;
let STORE = 'local';
try { localStorage.setItem('__oc', '1'); localStorage.removeItem('__oc'); } catch (e) { STORE = 'none'; }
const activeOrgId = () => S.o?.id || S.o?.email || 'local-org';
const migrateOrganizerData = org => {
  if (!org) return;
  const legacyEmail=org.email, stableId=org.id || `org-${slug(legacyEmail)}`;
  org.id=stableId;
  S.mine=(S.mine||[]).map(event=>({...event,owner:(event.owner==='me'||event.owner===legacyEmail)?stableId:event.owner}));
  S.drafts=S.drafts||{};
  if (S.drafts[legacyEmail] && !S.drafts[stableId]) S.drafts[stableId]=S.drafts[legacyEmail];
  delete S.drafts[legacyEmail];
  S.draft=S.drafts[stableId]||null;
  if (legacyEmail) S.orgs[legacyEmail]=org;
};
const writeDraft = (draft) => { S.drafts = S.drafts || {}; if (draft == null) delete S.drafts[activeOrgId()]; else S.drafts[activeOrgId()] = structuredClone(draft); S.draft = draft == null ? null : structuredClone(draft); };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { toast('não foi possível salvar', 'x', 'libere espaço no navegador e tente novamente.'); return false; } };

const photoDB = () => new Promise((resolve, reject) => {
  const request = indexedDB.open('ocupa-media-v1', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('photos');
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
const photoStorePut = async (key, blob) => {
  const record = { bytes: await blob.arrayBuffer(), type: blob.type || 'image/jpeg' };
  const db = await photoDB();
  await new Promise((resolve, reject) => { const tx=db.transaction('photos','readwrite'); tx.objectStore('photos').put(record,key); tx.oncomplete=resolve; tx.onerror=()=>reject(tx.error); tx.onabort=()=>reject(tx.error); });
};
const photoStoreGet = async key => {
  const db=await photoDB(); const value=await new Promise((resolve,reject)=>{ const tx=db.transaction('photos','readonly'), req=tx.objectStore('photos').get(key); req.onsuccess=()=>resolve(req.result || null); req.onerror=()=>reject(req.error); });
  if (value instanceof Blob) return value; // compatibility with earlier IDB Blob records
  return value?.bytes ? new Blob([value.bytes], {type:value.type || 'image/jpeg'}) : null;
};
const photoStoreDelete = async key => { const db=await photoDB(); await new Promise((resolve,reject)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').delete(key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);}); };
const dataUrlBlob = dataUrl => { const [meta, encoded]=dataUrl.split(','); const binary=atob(encoded); const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0)); return new Blob([bytes],{type:meta.match(/data:(.*?);/)?.[1] || 'image/jpeg'}); };
const migrateLegacyPhotos = async () => {
  const owner = S.u; if (!owner) return;
  for (const checkin of owner.checkins || []) {
    if (!checkin.photo || checkin.photoKey) continue;
    const legacyPhoto = checkin.photo, photoKey = `${owner.id || owner.email}:${checkin.ev}`;
    try {
      await photoStorePut(photoKey, dataUrlBlob(legacyPhoto));
      checkin.photoKey = photoKey; delete checkin.photo;
      if (save()) { if (R.r==='profile') { const image=view.querySelector(`img[data-photo-key="${CSS.escape(photoKey)}"]`); if(image) image.src=URL.createObjectURL(await photoStoreGet(photoKey)); } continue; }
      checkin.photo = legacyPhoto; delete checkin.photoKey; await photoStoreDelete(photoKey);
    } catch { checkin.photo = legacyPhoto; delete checkin.photoKey; }
  }
};
const hydratePhotoImages = async () => {
  const images=[...view.querySelectorAll('img[data-photo-key]')];
  for (const img of images) { try { const blob=await photoStoreGet(img.dataset.photoKey); if(blob && img.isConnected) img.src=URL.createObjectURL(blob); } catch {} }
};

const occ = e => {
  if (!e.date) return ymd(addD(e.d || 0));
  if (!e.until) return e.date;
  const end = parse(e.until), d = new Date(Math.max(today, parse(e.date)));
  while (d <= end && (e.off || []).includes(d.getDay())) d.setDate(d.getDate() + 1);
  return d <= end ? ymd(d) : ymd(addD(-1));
};
const DEMO = {id:'demo-curitiba',t:'Oficina ocupa. — evento fictício para demonstração',cat:'oficina',g:[],date:ymd(today),h:'18:00',v:'Espaço ocupa. (exemplo fictício)',r:'Centro',p:0,acc:[],go:0,code:'2026',desc:'Evento de exemplo fictício. Use o código 2026 para testar o check-in.',owner:'ocupa-demo',active:true};
const events = () => [...SEED.map(e => { const date = occ(e); return {...e, date, h: (e.hs && e.hs[parse(date).getDay()]) || e.h, ...(S.ev[e.id] || {})}; }), {...DEMO, date:ymd(today), ...(S.ev[DEMO.id] || {})}].concat(S.mine);
const ev = id => events().find(e => e.id === id);
const upd = (id, patch) => { const m = S.mine.find(e => e.id === id); if (m) Object.assign(m, patch); else S.ev[id] = {...(S.ev[id] || {}), ...patch}; };
const allGroups = () => GROUPS.concat(S.myGroups);
const isSaved = id => S.u && S.u.saved.includes(id);
const ticketFor = eventId => (S.u?.tickets || []).find(ticket=>ticket.eventId===eventId) || null;
const openTicket = eventId => { const reservation=ticketFor(eventId), event=ev(eventId); if(!reservation||!event)return; sheet(`<div style="text-align:center"><h2 class="h2">seu ingresso</h2><p class="mute">${esc(event.t)} · ${reservation.quantity}×</p></div><div class="voucher"><span class="sm">código da reserva</span><b>${esc(reservation.code)}</b><span class="sm mute">${dFull(event.date)} · ${esc(event.h)}</span></div><button class="btn" type="button" data-act="closeR" style="margin-top:14px">fechar ingresso</button>`); };
const checkedIn = id => S.u && S.u.checkins.some(c => c.ev === id);

/* ---------- roteamento ---------- */
let R = {r: 'welcome', p: {}}, stack = []; let pendingScroll = null;
let F = {q: '', when: 'all', free: false, near: false, acc: false, cat: null};
let CK = {ev: null, photo: null, code: ''}; let checkinBusy=false, redeemBusy=false, ticketBusy=false;
let RK = {tab: 'rank', scope: 'all'};
const app = $('#app'), view = $('#view'), nav = $('#nav');
function go(r, p = {}, push = true) { if (push) stack.push({...R, scroll:view.scrollTop}); R = {r, p}; render(true); }
function tab(r, p = {}) { if(!String(r).startsWith('org')) clearTimeout(window.__dt); stack = []; R = {r, p}; render(true); }
function back() { const frame=stack.pop() || {r:home(),p:{},scroll:0}; R={r:frame.r,p:frame.p||{}}; pendingScroll=frame.scroll||0; render(false); requestAnimationFrame(()=>{view.scrollTop=pendingScroll;pendingScroll=null;}); }
const home = () => S.role === 'org' ? 'org-events' : S.role === 'user' ? 'events' : 'welcome';

function applySettings() {
  app.dataset.t = S.st.t;
  app.classList.toggle('hc', !!S.st.hc);
  app.classList.toggle('rm', !!S.st.rm);
  document.documentElement.style.fontSize = (16 * S.st.fs) + 'px';
}
function render(top) {
  applySettings();
  if (!S.role && !['welcome', 'login'].includes(R.r)) R = {r: 'welcome', p: {}};
  view.innerHTML = (V[R.r] || V.welcome)(R.p);
  renderNav();
  try { S.ui = {F, RK, r: R.r, p: R.p}; save(); } catch (x) {}
  if (top) { view.scrollTop = 0; view.focus({preventScroll: true}); animateIn(); } else if(pendingScroll!==null) { view.scrollTop=pendingScroll; }
  countUp();
  (A[R.r] || (() => {}))(R.p); hydratePhotoImages();
}
let animT;
function animateIn() {
  if (reduced()) return;
  view.classList.remove('anim'); void view.offsetWidth; view.classList.add('anim');
  let i = 0;
  view.querySelectorAll('.pad, .sec-h, .list > *, .carousel > *, .stats > *, .badges > *, .menu > *, .kpis > *, .podium > *, .stack > *, .photos > *, .hero, .info > *, .search, .cover, .ph-head, .balance, .bigcode, .welcome > *').forEach(el => { if (i > 18) return; el.classList.add('ent'); el.style.setProperty('--d', (i++ * 45) + 'ms'); });
  clearTimeout(animT); animT = setTimeout(() => view.classList.remove('anim'), 1600);
}
let shownPts = null;
function countUp() {
  const el = view.querySelector('.count'); if (!el) return;
  const to = Number(el.dataset.count), from = shownPts == null ? to : shownPts; shownPts = to;
  if (from === to || reduced()) { el.textContent = to; return; }
  const t0 = performance.now(), d = 900;
  const step = t => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  el.textContent = from; requestAnimationFrame(step);
}
function confetti() {
  if (reduced()) return;
  let c = $('#fx'); if (!c) { c = document.createElement('canvas'); c.id = 'fx'; app.appendChild(c); }
  const W = c.width = app.clientWidth * 2, Hh = c.height = app.clientHeight * 2, x = c.getContext('2d');
  const cols = ['#FF0090', '#00F5FF', '#D4FF00', '#A98BFF', '#FFD60A', '#3DFFB0'];
  const ps = Array.from({length: 110}, () => ({x: W / 2, y: Hh * .55, vx: (Math.random() - .5) * 34, vy: -Math.random() * 38 - 14, s: 8 + Math.random() * 14, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.floor(Math.random() * cols.length)], sq: Math.random() > .4}));
  const t0 = performance.now();
  const step = t => { const k = (t - t0) / 1800; x.clearRect(0, 0, W, Hh); ps.forEach(p => { p.vy += 1.3; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; if (p.sq) x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); else { x.beginPath(); x.arc(0, 0, p.s / 2.4, 0, 7); x.fill(); } x.restore(); }); if (k < 1) requestAnimationFrame(step); else x.clearRect(0, 0, W, Hh); };
  requestAnimationFrame(step);
}
function burstCount(el, to) { if (!el) return; if (reduced()) { el.textContent = '+' + to; return; } const t0 = performance.now(); const st = t => { const k = Math.min(1, (t - t0) / 700); el.textContent = '+' + Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
function renderNav() {
  let items = [];
  if (S.role === 'user' && !['quiz'].includes(R.r)) items = [['events','home','rolês'],['groups','users','turmas'],['checkin','camera','check-in',1],['ranking','trophy','ranking'],['profile','user','perfil']];
  if (S.role === 'org') items = [['org-events','chart','meus rolês'],['org-new','plus','novo rolê',1],['org-profile','user','conta']];
  const root = {event:'events', group:'groups', 'edit-profile':'profile', 'org-account':'org-profile', access: S.role === 'org' ? 'org-profile' : 'profile', 'org-event':'org-events', quiz:'profile'}[R.r] || R.r;
  nav.innerHTML = items.map(([r, i, l, fab]) => `<button type="button" class="${fab ? 'fab' : ''}" data-tab="${r}" ${root === r ? 'aria-current="page"' : ''}><span class="ni">${ic(i, fab ? 26 : 22)}</span>${l}</button>`).join('');
}
let tt;
function toast(msg, icon = 'check', sub = '') { const t = $('#toast'); t.innerHTML = `<span class="ti">${ic(icon, 20, 2.4)}</span><span><b>${esc(msg)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>`; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2800); }
let cfmFocus, lastFocus;
const dialogFocusables = dialog => [...dialog.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length && !el.closest('[hidden]'));
const canRestoreFocus = el => el instanceof HTMLElement && el !== document.body && el !== document.documentElement && el.isConnected && !el.disabled && !el.closest('[inert]');
function restoreDialogFocus(trigger) { if(canRestoreFocus(trigger)){trigger.focus({preventScroll:true});return;} if(trigger?.dataset?.id && trigger?.dataset?.act){const selector=`[data-id="${CSS.escape(trigger.dataset.id)}"][data-act="${CSS.escape(trigger.dataset.act)}"]`;const replacement=document.querySelector(selector);if(canRestoreFocus(replacement)){replacement.focus({preventScroll:true});return;}} $('#view')?.focus({preventScroll:true}); }
function confirmBox(title, msg = '', btn = 'OK') {
  const c = $('#cfm'); cfmFocus = document.activeElement;
  c.innerHTML = `<div class="box"><svg class="ok" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><path d="M25 41l10 10 20-22"/></svg><h2 id="cfmT">${esc(title)}</h2>${msg ? `<p>${esc(msg)}</p>` : '<p></p>'}<button class="btn" type="button" data-act="cfmClose">${esc(btn)}</button></div>`;
  c.setAttribute('aria-hidden','false'); c.setAttribute('aria-modal','true'); c.setAttribute('aria-labelledby','cfmT'); c.classList.add('open'); c.querySelector('button').focus({preventScroll:true});
}
function closeCfm() { const c = $('#cfm'); if (!c.classList.contains('open')) return; c.classList.remove('open'); c.setAttribute('aria-hidden','true'); c.removeAttribute('aria-modal'); c.innerHTML = ''; restoreDialogFocus(cfmFocus); cfmFocus=null; }
function sheet(html) {
  const dialog=$('#sheet'); if(!dialog.classList.contains('open'))lastFocus=document.activeElement; dialog.innerHTML=`<div class="sheet"><div class="grab"></div>${html}</div>`;
  const title=dialog.querySelector('.sheet h2, .sheet h3');
  if(title){title.id='sheetTitle';dialog.setAttribute('aria-labelledby','sheetTitle');dialog.removeAttribute('aria-label');}
  else{dialog.removeAttribute('aria-labelledby');dialog.setAttribute('aria-label','Janela de diálogo');}
  dialog.setAttribute('aria-hidden','false');dialog.setAttribute('aria-modal','true');dialog.classList.add('open');
  const first=dialogFocusables(dialog)[0]; (first||dialog).focus({preventScroll:true});
}
function closeSheet() { const dialog=$('#sheet');if(!dialog.classList.contains('open'))return;dialog.classList.remove('open');dialog.setAttribute('aria-hidden','true');dialog.removeAttribute('aria-modal');dialog.innerHTML='';restoreDialogFocus(lastFocus);lastFocus=null; }

/* ---------- componentes ---------- */
const topBar = (title, opts = {}) => `<header class="top">${opts.back !== false ? `<button class="ib" type="button" data-act="back" aria-label="Voltar">${ic('back')}</button>` : ''}<div class="grow h2">${esc(title || '')}</div>${opts.right || ''}</header>`;
const catTag = (c, dark) => `<span class="${dark ? 'tag' : 'mini'}">${ic(CATS[c].i, 14)}${CATS[c].n}</span>`;
const accMini = e => e.acc && e.acc.length ? `<span class="mini acc">${ic('access', 13)}Acessível</span>` : '';
function evCard(e) {
  const c = CATS[e.cat];
  return `<button type="button" class="ev" data-go="event" data-id="${e.id}">
    <span class="tile" style="background:${c.c}">${ic(c.i, 28)}<span>${c.n}</span></span>
    <span style="flex:1">
      <span class="m" style="display:block;color:var(--pinkInk);font-weight:700">${dLabel(e.date)} · ${esc(e.h)}</span>
      <span class="t" style="display:block">${esc(e.t)}</span>
      <span class="m" style="display:block">${esc(e.v)} · ${esc(e.r)}</span>
      <span class="b">${e.p ? `<span class="mini">${money(e.p)}</span>` : e.pl ? `<span class="mini">${esc(e.pl)}</span>` : '<span class="mini free">Grátis</span>'}${accMini(e)}${isSaved(e.id) ? `<span class="mini go">${ic('check', 12, 3)}Você vai</span>` : ''}${e.boost ? `<span class="mini">${ic('star', 12)}Destaque</span>` : ''}</span>
    </span></button>`;
}
function score(e) {
  const u = S.u; if (!u) return {s: 0, why: ''};
  let s = 0, why = [];
  if (u.interests.includes(e.cat)) { s += 3; why.push(`você curte ${CATS[e.cat].n.toLowerCase()}`); }
  const gm = e.g.filter(x => u.music.includes(x)); if (gm.length) { s += 2 * gm.length; why.push(`você escuta ${gm[0]}`); }
  if (e.r === u.region) { s += 2; why.push('perto de você'); }
  if (u.access.length && u.access.every(a => e.acc.includes(a))) { s += 3; why.push('tem os recursos que você precisa'); }
  if (e.boost) s += 1.5;
  s += Math.max(0, 2 - diffD(e.date) * .3);
  return {s, why: why[0] || 'tá bombando na cidade'};
}
const upcoming = () => events().filter(e => e.active !== false && diffD(e.date) >= 0).sort((a, b) => a.date.localeCompare(b.date) || a.h.localeCompare(b.h));

/* ---------- telas ---------- */
const V = {};
const A = {};

V.welcome = () => `<section class="welcome">
  ${logo('intro')}
  <div class="posters" aria-hidden="true">
    <span style="--k:0;background:#FF0090;left:2%;top:4%;--r:-6deg;transform:rotate(-6deg)">${ic('music',18)}Show</span>
    <span style="--k:1;background:#00F5FF;right:0;top:14%;--r:5deg;transform:rotate(5deg);animation-delay:-1s">${ic('mask',18)}Teatro</span>
    <span style="--k:2;background:#D4FF00;left:12%;top:34%;--r:3deg;transform:rotate(3deg);animation-delay:-2s">${ic('mic',18)}Batalha de rima</span>
    <span style="--k:3;background:#A98BFF;right:6%;top:52%;--r:-4deg;transform:rotate(-4deg);animation-delay:-3s">${ic('palette',18)}Exposição</span>
    <span style="--k:4;background:#FFD60A;left:0;top:66%;--r:-2deg;transform:rotate(-2deg);animation-delay:-4s">${ic('dance',18)}Dança</span>
    <span style="--k:5;background:#3DFFB0;right:14%;top:82%;--r:4deg;transform:rotate(4deg);animation-delay:-5s">${ic('book',18)}Sarau</span>
  </div>
  <div>
    <h1 class="h1" style="font-size:2rem">a cidade é nossa. bora ocupar.</h1>
    <p class="mute" style="margin:10px 0 0">descobre os rolês culturais perto de você, faz check-in e troca pontos por comes e bebes nos picos parceiros.</p>
  </div>
  <div class="stack">
    <button class="btn" type="button" data-go="login" data-as="user">quero colar nos rolês ${ic('back',20,2.5).replace('<svg','<svg style="transform:rotate(180deg)"')}</button>
    <button class="btn ghost" type="button" data-go="login" data-as="org">${ic('mic',20)}sou artista ou produtor(a)</button>
  </div>
</section>`;

const loginMode = p => p.mode || ((p.as === 'org' ? Object.keys(S.orgs).length : Object.keys(S.users).length) ? 'in' : 'new');
V.login = p => {
  const org = p.as === 'org', isNew = loginMode(p) === 'new';
  const T = org ? (isNew ? ['bota seu rolê no mapa.', 'divulga show, peça, batalha e oficina. quem cola faz check-in e vira público fiel.'] : ['bora movimentar a cena.', 'entra pra gerenciar seus rolês.']) : (isNew ? ['chega mais.', 'cria sua conta em 1 minutinho. depois a gente pergunta qual é a sua vibe.'] : ['que bom te ver de volta.', 'entra com o e-mail e a senha da sua conta.']);
  return `${topBar('')}
  <section class="pad stack" style="gap:16px">
    <div class="seg" role="group" aria-label="tipo de conta">
      <button type="button" aria-pressed="${!org}" data-act="loginas" data-as="user">${ic('user', 18)} público</button>
      <button type="button" aria-pressed="${org}" data-act="loginas" data-as="org">${ic('mic', 18)} organizador</button>
    </div>
    <h1 class="h1">${T[0]}</h1>
    <p class="mute" style="margin:0">${T[1]}</p>
    <form class="stack" data-form="login" novalidate>
      ${org && isNew ? `<label class="f">nome do pico, coletivo ou artista<input class="inp" name="name" autocomplete="organization" placeholder="ex.: coletivo ocupa a praça"></label>` : ''}
      <label class="f">e-mail<input class="inp" name="email" type="email" autocomplete="email" placeholder="voce@email.com"></label>
      <label class="f">senha<input class="inp" name="pass" type="password" autocomplete="${isNew ? 'new-password' : 'current-password'}" placeholder="${isNew ? 'mínimo 6 caracteres' : 'sua senha'}">${isNew ? '<span class="hint">fica guardada só neste aparelho.</span>' : ''}</label>
      ${isNew ? '<label class="f">repete a senha<input class="inp" name="pass2" type="password" autocomplete="new-password" placeholder="igualzinha a de cima"></label>' : ''}
      <p class="err" id="loginErr" role="alert"></p>
      <button class="btn" type="submit">${isNew ? ic('plus', 20, 2.5) + 'criar conta' : ic('fwd', 20, 2.5) + 'entrar'}</button>
      <button class="link" type="button" data-act="loginmode" data-mode="${isNew ? 'in' : 'new'}" style="justify-self:center">${isNew ? 'já tem conta? entra aqui' : 'ainda não tem conta? cria uma'}</button>
    </form>
  </section>`;
};

const QSTEPS = 4;
V.quiz = p => {
  const st = p.step || 0, u = S.u, edit = !!p.edit;
  const prog = `<div class="progress" role="progressbar" aria-valuemin="1" aria-valuemax="${QSTEPS}" aria-valuenow="${st + 1}" aria-label="Passo ${st + 1} de ${QSTEPS}"><i style="width:${(st + 1) / QSTEPS * 100}%"></i></div>`;
  const head = (t, s) => `<div class="pad" style="margin-top:18px"><p class="sm mute" style="margin:0 0 6px;font-weight:700">Passo ${st + 1} de ${QSTEPS}</p><h1 class="h1">${t}</h1><p class="mute" style="margin:8px 0 18px">${s}</p></div>`;
  const chip = (grp, val, label, on, icon) => `<button type="button" class="chip" aria-pressed="${on}" data-act="qchip" data-grp="${grp}" data-v="${esc(val)}">${icon ? ic(icon, 18) : ''}<span class="ck">${ic('check', 16, 3)}</span>${esc(label)}</button>`;
  let body = '';
  if (st === 0) body = head('como te chamam e de onde você é?', 'assim a gente mostra os rolês perto de você.') + `<div class="pad stack" style="gap:16px">
      <label class="f">seu nome<input class="inp" id="qName" value="${esc(u.name)}" autocomplete="given-name" placeholder="como quer aparecer no ranking"></label>
      <div class="f" style="display:grid;gap:8px;font-weight:700;font-size:.9rem">sua região de curitiba<div class="chips wrap">${REGIONS.map(r => chip('region', r, r, u.region === r, 'pin')).join('')}</div></div>
      <label class="f">Bairro <span class="hint">(opcional)</span><input class="inp" id="qBairro" value="${esc(u.bairro || '')}" placeholder="ex.: são francisco"></label></div>`;
  if (st === 1) body = head('o que toca no seu fone?', 'escolhe quantos quiser.') + `<div class="pad chips wrap">${MUSIC.map(m => chip('music', m, m, u.music.includes(m), 'music')).join('')}</div>`;
  if (st === 2) body = head('qual é o seu tipo de rolê?', 'escolhe quantos quiser.') + `<div class="pad chips wrap">${Object.entries(CATS).map(([k, c]) => chip('interests', k, c.n, u.interests.includes(k), c.i)).join('')}</div>`;
  if (st === 3) body = head('precisa de algum recurso de acessibilidade?', 'opcional. a gente prioriza os rolês que têm o que você precisa.') + `<div class="pad chips wrap">${Object.entries(ACC).map(([k, a]) => chip('access', k, a.n, u.access.includes(k), a.i)).join('')}</div>`;
  return `<header class="top">${st > 0 || edit ? `<button class="ib" type="button" data-act="qback" aria-label="Voltar">${ic('back')}</button>` : ''}<div class="grow"></div>${st === 3 ? '<button class="link" type="button" data-act="qnext">pular</button>' : ''}</header>${prog}${body}
  <div class="pad" style="margin-top:22px"><p class="err" id="qErr"></p><button class="btn" type="button" data-act="qnext">${st === QSTEPS - 1 ? (edit ? 'salvar minha vibe' : 'partiu ver os rolês') : 'bora'}</button></div>`;
};

V.events = () => {
  const u = S.u;
  const filtering = F.q || F.when !== 'all' || F.free || F.near || F.acc || F.cat;
  let list = upcoming();
  const q = F.q.trim();
  if (q) list = list.filter(e => matchesQuery(e, q, CATS[e.cat].n));
  if (F.when === 'today') list = list.filter(e => diffD(e.date) === 0);
  if (F.when === 'week') list = list.filter(e => [0, 5, 6].includes(parse(e.date).getDay()) && diffD(e.date) <= 7);
  if (F.free) list = list.filter(e => !e.p && !e.pl);
  if (F.near) list = list.filter(e => e.r === u.region);
  if (F.acc) list = list.filter(e => e.acc.length && (!u.access.length || u.access.every(a => e.acc.includes(a))));
  if (F.cat) list = list.filter(e => e.cat === F.cat);
  const fchip = (k, v, label, icon) => { const on = k === 'when' ? F.when === v : k === 'cat' ? F.cat === v : !!F[k]; return `<button type="button" class="chip" aria-pressed="${on}" data-act="filter" data-k="${k}" data-v="${v}">${icon ? ic(icon, 17) : ''}${label}</button>`; };
  const forYou = upcoming().map(e => ({e, ...score(e)})).sort((a, b) => b.s - a.s).slice(0, 6);
  const todayList = upcoming().filter(e => diffD(e.date) === 0);
  return `<header class="top"><div class="grow">${logo()}</div><button type="button" class="pill pts" data-act="goRewards" aria-label="${u.pts} pontos. Ver recompensas">${ic('star', 16, 2.5)}<span class="count" data-count="${u.pts}">${u.pts}</span> pts</button><button type="button" class="ib" style="border-radius:50%;padding:0;overflow:hidden" data-tab="profile" aria-label="Meu perfil">${avatar(u, 44)}</button></header>
  <div class="pad"><p class="mute" style="margin:0 0 2px;font-weight:700">e aí, ${esc(u.name)}</p><h1 class="h1">qual vai ser o rolê hoje?</h1></div>
  ${(() => { const items = todayList.map(e => `<span>${esc(e.t)} · ${esc(e.h)}<i></i></span>`).join(''); return items ? `<div class="ticker" aria-hidden="true"><div class="track"><span>rolando hoje em curitiba<i></i></span>${items}<span>rolando hoje em curitiba<i></i></span>${items}</div></div>` : ''; })()}
  <form class="search" role="search" data-form="search"><span class="mute">${ic('search')}</span><label class="sr" for="q">Buscar eventos</label><input id="q" type="search" placeholder="busca rolê, pico ou estilo" value="${esc(F.q)}" autocomplete="off">${F.q ? `<button type="button" class="ib" style="width:36px;height:36px;border:0" data-act="clearq" aria-label="Limpar busca">${ic('x', 18)}</button>` : ''}</form>
  <div class="chips" role="group" aria-label="Filtros">
    ${fchip('when', 'today', 'Hoje', 'cal')}${fchip('when', 'week', 'Fim de semana', 'cal')}${fchip('free', '1', 'de graça', 'ticket')}${fchip('near', '1', 'Perto de mim', 'pin')}${fchip('acc', '1', 'Acessível', 'access')}
    ${Object.entries(CATS).map(([k, c]) => fchip('cat', k, c.n, c.i)).join('')}
  </div>
  <div id="eventResults">${filtering ? `<div class="sec"><div class="sec-h"><h2 class="h2" aria-live="polite">${list.length} ${list.length === 1 ? 'rolê' : 'rolês'}</h2><button class="link" type="button" data-act="clearf">limpar filtros</button></div>
    <div class="list">${list.map(evCard).join('') || `<div class="empty">${ic('search', 34)}<p>nada por aqui com esses filtros.<br>tenta outra data ou região.</p></div>`}</div></div>` : `
  <div class="sec"><div class="sec-h"><h2 class="h2">pra você</h2><span class="sm mute">na sua vibe</span></div>
    <div class="carousel">${forYou.map(({e, why}) => { const c = CATS[e.cat]; return `<button type="button" class="big" style="background:${c.c}" data-go="event" data-id="${e.id}"><span class="bico">${ic(c.i)}</span>${catTag(e.cat, true)}<h3>${esc(e.t)}</h3><span class="meta">${dLabel(e.date)} · ${esc(e.h)}<br>${esc(e.v)}</span><span class="why">porque ${esc(why)}</span></button>`; }).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2 class="h2">rolando hoje</h2><button class="link" type="button" data-act="filter" data-k="when" data-v="today">ver só hoje</button></div><div class="list">${todayList.map(evCard).join('') || '<div class="empty">nenhum rolê hoje.</div>'}</div></div>
  <div class="sec"><div class="sec-h"><h2 class="h2">nos próximos dias</h2></div><div class="list">${upcoming().filter(e => diffD(e.date) > 0).map(evCard).join('')}</div></div>
  <p class="note">rolês de exemplo do protótipo.</p>`}</div>`;
};

V.event = p => {
  const e = ev(p.id); if (!e) return topBar('Evento') + '<div class="empty">Evento não encontrado.</div>';
  const c = CATS[e.cat], isToday = diffD(e.date) === 0, done = checkedIn(e.id), saved = isSaved(e.id), org = S.role === 'org';
  const grp = allGroups().filter(g => g.tags.includes(e.cat) || e.g.some(x => g.tags.includes(x)) || (g.tags.includes('acc') && e.acc.length >= 2));
  const friends = PEOPLE.slice(0, 5);
  return `${topBar('', {right: `<button class="ib" type="button" data-act="share" data-id="${e.id}" aria-label="Compartilhar">${ic('share')}</button>`})}
  <section class="hero" style="background:${c.c}"><span class="bico">${ic(c.i)}</span>${catTag(e.cat, true)}<h1>${esc(e.t)}</h1><p style="margin:0;font-weight:700;position:relative">${esc(e.g.join(' · ') || c.n)}</p></section>
  <div class="info">
    <div>${ic('cal')}<span><b>${dFull(e.date)}</b></span></div>
    <div>${ic('clock')}<span>${esc(e.h)}</span></div>
    <div>${ic('pin')}<span><b>${esc(e.v)}</b><br><span class="sm mute">região ${esc(e.r)}</span></span></div>
    <div>${ic('ticket')}<span><b>${esc(e.pl || money(e.p))}</b>${e.until ? `<br><span class="sm mute">em cartaz até ${parse(e.until).getDate()} ${MO[parse(e.until).getMonth()]}</span>` : ''}</span></div>
  </div>
  ${org ? '' : `<div class="pad stack" style="margin-top:16px">
    <div class="row">
      <button class="btn ${saved ? 'dark' : ''}" type="button" data-act="save" data-id="${e.id}" aria-pressed="${saved}">${saved ? ic('check', 20, 3) + 'tô dentro!' : ic('heart', 20) + 'quero ir'}</button>
      ${e.p ? (()=>{const reservation=ticketFor(e.id);return reservation?`<button class="btn cy" type="button" data-act="viewTicket" data-id="${e.id}">${ic('ticket',20)}ver ingresso</button>`:`<button class="btn cy" type="button" data-act="ticket" data-id="${e.id}">${ic('ticket',20)}ingresso</button>`})() : ''}
    </div>
    ${done ? `<button class="btn ghost" type="button" disabled>${ic('check', 20, 3)}check-in feito</button>` : isToday ? `<button class="btn lime" type="button" data-act="goCheckin" data-id="${e.id}">${ic('camera', 20)}cheguei! fazer check-in</button>` : `<p class="sm mute" style="margin:0;text-align:center">o check-in libera no dia do rolê.</p>`}
  </div>`}
  <div class="sec pad"><h2 class="h2" style="margin-bottom:8px">sobre o rolê</h2><p class="prose">${esc(e.desc)}</p></div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:10px">acessibilidade</h2>
    ${e.acc.length ? `<div class="acc-list">${e.acc.map(a => `<div class="acc-item"><b>${ic(ACC[a].i, 20)}</b>${ACC[a].n}</div>`).join('')}</div>` : '<p class="mute" style="margin:0">a produção ainda não informou os recursos de acessibilidade.</p>'}
  </div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:10px">quem vai colar</h2>
    <div class="row"><div class="avs">${friends.map(f => `<span class="av" style="background:${avc(f[0])}">${ini(f[0])}</span>`).join('')}</div><span class="sm"><b>${(e.go || 0) + (saved ? 1 : 0)} pessoas</b> confirmaram</span></div>
    ${grp.length ? `<p class="sm mute" style="margin:12px 0 8px">turmas que curtem esse rolê</p><div class="chips wrap">${grp.slice(0, 3).map(g => `<button type="button" class="chip" data-go="group" data-id="${g.id}">${ic('users', 16)}${esc(g.n)}</button>`).join('')}</div>` : ''}
  </div>
  ${org ? '' : `<p class="note">${ic('star', 14)} check-in vale 10 pts, +5 se for sua primeira vez no pico.</p>`}`;
};

V.checkin = p => {
  const todays = upcoming().filter(e => diffD(e.date) === 0);
  if (p.id) CK.ev = p.id;
  if (CK.ev && !todays.some(e => e.id === CK.ev)) CK.ev = null;
  const sorted = todays.slice().sort((a, b) => isSaved(b.id) - isSaved(a.id));
  const sel = CK.ev ? ev(CK.ev) : null;
  return `<header class="top"><div class="grow h2">check-in</div><span class="pill pts">${ic('star', 16, 2.5)}<span class="count" data-count="${S.u.pts}">${S.u.pts}</span> pts</span></header>
  <div class="pad"><h1 class="h1">chegou no rolê? registra aí.</h1><p class="mute" style="margin:8px 0 0">foto + código do pico confirmam que você tá lá. cada check-in vale pontos.</p></div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:10px">1. em qual rolê você tá?</h2>
    <div class="stack" role="radiogroup" aria-label="Evento de hoje">${sorted.map(e => { const c = CATS[e.cat], d = checkedIn(e.id); return `<button type="button" class="radio" role="radio" aria-checked="${CK.ev === e.id}" data-act="ckev" data-id="${e.id}" ${d ? 'disabled style="opacity:.55"' : ''}><span class="dot"></span><span class="tile" style="width:46px;height:46px;background:${c.c}">${ic(c.i, 22)}</span><span style="flex:1"><b style="display:block;line-height:1.25">${esc(e.t)}</b><span class="sm mute">${esc(e.h)} · ${esc(e.v)}${d ? ' · check-in feito' : isSaved(e.id) ? ' · você disse que ia' : ''}</span></span></button>`; }).join('') || '<div class="empty">nenhum rolê rolando hoje.</div>'}</div>
  </div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:10px">2. tira uma foto do momento</h2>
    <button type="button" class="shot" data-act="photo" aria-label="${CK.photo ? 'Trocar foto' : 'Abrir câmera para tirar foto'}">
      ${CK.photo ? `<img src="${CK.photo}" alt="Sua foto do check-in"><span class="ov"><b>${esc(sel ? sel.t : 'escolhe o rolê')}</b><br>${new Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})} · toca pra trocar</span>` : `<span style="display:grid;gap:8px;justify-items:center;color:var(--mute)">${ic('camera', 44, 1.6)}<b style="color:var(--ink)">abrir câmera</b><span class="sm">ou escolher da galeria</span></span>`}
    </button>
    <button type="button" class="link" data-act="photoGal" style="display:block;margin:8px auto 0">sem câmera? escolhe uma da galeria</button>
  </div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:6px">3. código do pico</h2>
    <p class="sm mute" style="margin:0 0 10px">fica no cartaz do ocupa. na entrada ou com a produção.${sel ? ` <span style="color:var(--pinkInk);font-weight:700">código deste protótipo: ${esc(sel.code)}</span>` : ''}</p>
    <label class="sr" for="ckCode">Código de 4 dígitos</label>
    <div class="code"><input id="ckCode" class="inp" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="0000" autocomplete="one-time-code" value="${esc(CK.code || '')}"></div>
    <p class="err" id="ckErr" role="alert"></p>
    <button class="btn" type="button" data-act="confirmCheckin">${ic('check', 20, 3)}tô aqui!</button>
  </div>`;
};

function rankList() {
  const u = S.u;
  migrateU(u);
  let l = PEOPLE.map(([n, r, xp]) => ({n, r, xp})).concat([{n: u.showRank === false ? 'Anônimo' : u.name, r: u.region, xp: u.xp, me: true}]);
  if (RK.scope === 'region') l = l.filter(x => x.r === u.region);
  return l.sort((a, b) => b.xp - a.xp);
}
V.ranking = () => {
  const u = S.u;
  const head = `<header class="top"><div class="grow h2">${RK.tab === 'rank' ? 'ranking' : 'recompensas'}</div><span class="pill pts">${ic('star', 16, 2.5)}<span class="count" data-count="${u.pts}">${u.pts}</span> pts</span></header>
  <div class="pad"><div class="seg" role="group" aria-label="Seção"><button type="button" aria-pressed="${RK.tab === 'rank'}" data-act="rktab" data-v="rank">${ic('trophy', 18)} ranking</button><button type="button" aria-pressed="${RK.tab === 'rewards'}" data-act="rktab" data-v="rewards">${ic('gift', 18)} trocar pontos</button></div></div>`;
  if (RK.tab === 'rewards') {
    return head + `<div class="balance" style="margin-top:16px"><span><span style="font-weight:700">seu saldo</span><br><b>${u.pts}</b> pts</span>${ic('gift', 46, 1.8)}</div>
    <div class="list">${REWARDS.map(r => { const ok = u.pts >= r.c; return `<div class="rw"><span class="ico" style="background:${r.col}">${ic(r.i, 24)}</span><span style="flex:1"><b style="display:block">${r.n}</b><span class="sm mute">${r.v}</span><br><span class="sm" style="font-weight:700">${r.c} pts</span></span><button class="btn sm ${ok ? '' : 'ghost'}" type="button" data-act="redeem" data-id="${r.id}" ${ok ? '' : 'disabled'} aria-label="${ok ? 'Trocar' : 'Faltam ' + (r.c - u.pts) + ' pontos'} por ${r.n}">${ok ? 'trocar' : `faltam ${r.c - u.pts}`}</button></div>`; }).join('')}</div>
    ${u.redeemed.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">meus vouchers</h2></div><div class="list">${u.redeemed.slice().reverse().map(v => `<div class="rw"><span class="ico" style="background:var(--card2);color:var(--ink)">${ic('ticket', 22)}</span><span style="flex:1"><b>${esc(v.n)}</b><br><span class="sm mute">${esc(v.v)}</span></span><b style="font-family:Unbounded;font-size:.85rem">${esc(v.code)}</b></div>`).join('')}</div></div>` : ''}
    <p class="note">picos parceiros e recompensas de exemplo.</p>`;
  }
  const l = rankList(), top = l.slice(0, 3), myPos = l.findIndex(x => x.me) + 1;
  const pod = (x, h, col, pos) => x ? `<div class="pod">${x.me ? avatar(u, 52) : `<span class="av" style="background:${avc(x.n)}">${ini(x.n)}</span>`}<span class="nm">${esc(x.me ? 'você' : x.n)}<br><span class="mute">${x.xp} pts</span></span><span class="bar" style="height:${h}px;background:${col}">${pos}</span></div>` : '<div></div>';
  return head + `<div class="chips" style="margin-top:14px" role="group" aria-label="Abrangência"><button type="button" class="chip" aria-pressed="${RK.scope === 'all'}" data-act="rkscope" data-v="all">${ic('map', 17)}curitiba toda</button><button type="button" class="chip" aria-pressed="${RK.scope === 'region'}" data-act="rkscope" data-v="region">${ic('pin', 17)}${esc(u.region)}</button></div>
  <div class="pad" style="margin:6px 0 4px"><p style="margin:0"><b>você tá em ${myPos}º lugar</b> <span class="mute">com ${u.xp} pts acumulados</span></p></div>
  <div class="podium">${pod(top[1], 92, '#00F5FF', 2)}${pod(top[0], 128, '#FF0090', 1)}${pod(top[2], 70, '#D4FF00', 3)}</div>
  <div class="list" style="margin-top:14px">${l.slice(3).map((x, i) => `<div class="rk ${x.me ? 'me' : ''}"><span class="pos">${i + 4}</span>${x.me ? avatar(u, 34) : `<span class="av" style="background:${avc(x.n)};border:0">${ini(x.n)}</span>`}<span><b>${esc(x.me ? x.n + ' (você)' : x.n)}</b><br><span class="sm mute">${esc(x.r)}</span></span><span class="xp">${x.xp} pts</span></div>`).join('')}</div>
  <p class="note">o ranking usa pontos acumulados: trocar por recompensa não te derruba.</p>`;
};

V.groups = () => {
  const u = S.u, joined = u.joined;
  const match = g => g.tags.some(t => u.interests.includes(t) || u.music.includes(t)) || (g.tags.includes('acc') && u.access.length);
  const sug = allGroups().filter(g => match(g) && !joined.includes(g.id));
  const mine = allGroups().filter(g => joined.includes(g.id));
  const others = allGroups().filter(g => !match(g) && !joined.includes(g.id));
  const card = g => { const c = g.cat === 'acc' ? {c: '#00F5FF', i: 'access'} : CATS[g.cat]; const on = joined.includes(g.id); return `<div class="gp"><button type="button" class="open" data-go="group" data-id="${g.id}" aria-label="Abrir grupo ${esc(g.n)}"><span class="ico" style="background:${c.c}">${ic(c.i, 26)}</span><span><b style="display:block">${esc(g.n)}</b><span class="sm mute">${g.m + (on ? 1 : 0)} pessoas</span></span></button><button class="btn sm ${on ? 'ghost' : ''}" type="button" data-act="join" data-id="${g.id}" aria-pressed="${on}">${on ? 'tô dentro' : 'colar'}</button></div>`; };
  return `<header class="top"><div class="grow h2">turmas</div><button class="ib" type="button" data-act="newGroup" aria-label="Criar grupo">${ic('plus')}</button></header>
  <div class="pad"><h1 class="h1">acha sua turma e ocupa junto.</h1><p class="mute" style="margin:8px 0 0">galera com a mesma vibe combina os rolês e espalha os eventos.</p></div>
  ${mine.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">suas turmas</h2></div><div class="list">${mine.map(card).join('')}</div></div>` : ''}
  ${sug.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">na sua vibe</h2></div><div class="list">${sug.map(card).join('')}</div></div>` : ''}
  ${others.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">outras turmas</h2></div><div class="list">${others.map(card).join('')}</div></div>` : ''}
  <p class="note">turmas e mensagens de exemplo.</p>`;
};

V.group = p => {
  const g = allGroups().find(x => x.id === p.id); if (!g) return topBar('Grupo') + '<div class="empty">Grupo não encontrado.</div>';
  const c = g.cat === 'acc' ? {c: '#00F5FF', i: 'access', n: 'Acessibilidade'} : CATS[g.cat];
  const on = S.u && S.u.joined.includes(g.id);
  const evs = upcoming().filter(e => g.tags.includes(e.cat) || e.g.some(x => g.tags.includes(x)) || (g.tags.includes('acc') && e.acc.length >= 2)).slice(0, 4);
  const posts = (SEEDPOSTS[g.id] || []).map(([a, t]) => ({a, t})).concat(S.posts[g.id] || []);
  return `${topBar('')}
  <section class="hero" style="background:${c.c}"><span class="bico">${ic(c.i)}</span><span class="tag">${ic('users', 14)}${g.m + (on ? 1 : 0)} pessoas</span><h1>${esc(g.n)}</h1><p style="margin:0;position:relative;font-weight:500">${esc(g.desc)}</p></section>
  ${S.role === 'user' ? `<div class="pad row" style="margin-top:14px"><button class="btn ${on ? 'ghost' : ''}" type="button" data-act="join" data-id="${g.id}" aria-pressed="${on}">${on ? ic('check', 20, 3) + 'tô dentro' : ic('plus', 20, 2.5) + 'colar na turma'}</button><button class="btn cy" type="button" data-act="invite" data-id="${g.id}" style="width:auto;flex:none">${ic('share', 20)}chamar</button></div>` : ''}
  <div class="sec"><div class="sec-h"><h2 class="h2">próximos rolês da turma</h2></div><div class="list">${evs.map(evCard).join('') || '<div class="empty">sem rolê por enquanto.</div>'}</div></div>
  <div class="sec pad"><h2 class="h2" style="margin-bottom:10px">mural</h2>
    <div class="stack">${posts.map(x => `<div class="post"><div class="row" style="margin-bottom:6px">${x.me && S.u ? avatar(S.u, 30) : `<span class="av" style="background:${avc(x.a)};width:30px;height:30px;border:0">${ini(x.a)}</span>`}<b class="sm">${esc(x.me && S.u ? S.u.name : x.a)}</b></div><p style="margin:0">${esc(x.t)}</p></div>`).join('') || '<p class="mute">ninguém postou ainda. puxa o papo!</p>'}</div>
    ${on ? `<form class="row" data-form="post" data-id="${g.id}" style="margin-top:12px"><label class="sr" for="postIn">Escrever no mural</label><input id="postIn" class="inp" maxlength="200" placeholder="chama a galera pro rolê…" required><button class="ib" type="submit" aria-label="Publicar" style="background:var(--pink);color:#0D0D1A;border:0;width:52px;height:52px">${ic('send')}</button></form>` : S.role === 'user' ? '<p class="sm mute" style="margin-top:10px">cola na turma pra postar no mural.</p>' : ''}
  </div>`;
};

function badges() {
  const u = S.u, cks = u.checkins, venues = new Set(cks.map(c => (ev(c.ev) || {}).v));
  return [
    {n: 'primeiro rolê', d: '1 check-in', on: cks.length >= 1, i: 'flame'},
    {n: 'explorador(a)', d: '3 picos diferentes', on: venues.size >= 3, i: 'map'},
    {n: 'ocupante', d: '5 check-ins', on: cks.length >= 5, i: 'trophy'},
    {n: 'ponte', d: 'colar em 2 turmas', on: u.joined.length >= 2, i: 'users'},
    {n: 'fora do eixo', d: 'rolê fora do centro', on: cks.some(c => (ev(c.ev) || {}).r && ev(c.ev).r !== 'Centro'), i: 'pin'},
    {n: 'colecionador(a)', d: 'trocar 1 recompensa', on: u.redeemed.length >= 1, i: 'gift'}
  ];
}
V.profile = () => {
  const u = S.u, venues = new Set(u.checkins.map(c => (ev(c.ev) || {}).v));
  const saved = u.saved.map(ev).filter(Boolean).filter(e => diffD(e.date) >= 0);
  migrateU(u);
  const tags = u.music.slice(0, 3).map(m => `<span class="mini">${ic('music', 12)}${esc(m)}</span>`).concat(u.interests.slice(0, 3).map(k => `<span class="mini">${ic(CATS[k].i, 12)}${CATS[k].n}</span>`)).join('');
  return `<header class="top"><div class="grow h2">perfil</div><button class="ib" type="button" data-go="access" aria-label="Acessibilidade e aparência">${ic('sliders')}</button></header>
  <div class="cover" style="background-image:${COVERS[u.cover] || COVERS.pink}"></div>
  <div class="ph-head">${avatar(u, 96, 'avxl')}<button class="btn sm ghost" type="button" data-go="edit-profile" style="margin-bottom:4px">${ic('edit', 18)}editar perfil</button></div>
  <div class="pad" style="margin-top:12px"><h1 class="h1" style="font-size:1.45rem">${esc(u.name)} ${u.pron ? `<span class="pron">${esc(u.pron)}</span>` : ''}</h1>
    <p style="margin:4px 0 0"><span class="handle">@${esc(u.handle)}</span> <span class="mute sm">· ${ic('pin', 13)} ${esc(u.bairro ? u.bairro + ', ' : '')}${esc(u.region)}</span></p>
    ${u.bio ? `<p class="bio">${esc(u.bio)}</p>` : `<p class="bio mute sm">sem bio ainda. <button class="link" type="button" data-go="edit-profile">escrever uma</button></p>`}
    ${u.insta ? `<p class="sm" style="margin:8px 0 0;font-weight:700">Instagram: <span class="handle">@${esc(u.insta)}</span></p>` : ''}
    <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:12px">${tags}</div>
  </div>
  <div class="sec stats"><div class="stat"><b>${u.pts}</b><span>saldo</span></div><div class="stat"><b>${u.xp}</b><span>acumulado</span></div><div class="stat"><b>${u.checkins.length}</b><span>check-ins</span></div><div class="stat"><b>${venues.size}</b><span>espaços</span></div></div>
  <div class="sec"><div class="sec-h"><h2 class="h2">conquistas</h2></div><div class="badges">${badges().map(b => `<div class="badge ${b.on ? 'on' : ''}">${ic(b.i, 24)}${b.n}<br><span style="font-weight:500">${b.on ? 'desbloqueada' : b.d}</span></div>`).join('')}</div></div>
  <div class="sec"><div class="sec-h"><h2 class="h2">meus check-ins</h2></div>${u.checkins.length ? `<div class="photos">${u.checkins.slice().reverse().map(c => { const e = ev(c.ev); return `<figure>${c.photoKey ? `<img data-photo-key="${esc(c.photoKey)}" alt="Foto em ${esc(e ? e.t : '')}">` : c.photo ? `<img src="${c.photo}" alt="Foto em ${esc(e ? e.t : '')}">` : `<div style="height:100%;display:grid;place-items:center;color:var(--mute)">${ic('camera', 28)}</div>`}<figcaption>${esc(e ? e.t : 'Evento')} · +${c.pts}</figcaption></figure>`; }).join('')}</div>` : `<div class="empty">${ic('camera', 32)}<p>seus check-ins com foto aparecem aqui.</p><button class="btn sm" type="button" data-tab="checkin">fazer o primeiro check-in</button></div>`}</div>
  ${u.tickets.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">meus ingressos</h2></div><div class="list">${u.tickets.slice().reverse().map(t=>{const event=ev(t.eventId);return `<div class="rw"><span class="ico" style="background:var(--card2);color:var(--ink)">${ic('ticket',22)}</span><span style="flex:1"><b>${esc(event?.t||'Evento')}</b><br><span class="sm mute">${t.quantity}× · ${esc(t.code)}</span></span><button class="btn sm" type="button" data-act="viewTicket" data-id="${esc(t.eventId)}">ver ingresso</button></div>`}).join('')}</div></div>` : ''}
  ${saved.length ? `<div class="sec"><div class="sec-h"><h2 class="h2">rolês que você vai</h2></div><div class="list">${saved.map(evCard).join('')}</div></div>` : ''}
  <div class="sec menu">
    <button type="button" class="mi" data-act="editInterests">${ic('heart')}editar minha vibe${ic('back', 18)}</button>
    <button type="button" class="mi" data-go="access">${ic('access')}acessibilidade e aparência${ic('back', 18)}</button>
    <button type="button" class="mi" data-act="switchOrg">${ic('mic')}sou organizador(a) de rolê${ic('back', 18)}</button>
    <button type="button" class="mi" data-act="logout">${ic('logout')}sair${ic('back', 18)}</button>
  </div>`;
};

let PD = null;
const pdFrom = u => ({name: u.name, handle: u.handle, pron: u.pron, bio: u.bio, photo: u.photo, color: u.color, cover: u.cover, insta: u.insta, showRank: u.showRank !== false, region: u.region, bairro: u.bairro || '', email: u.email});
function migrateU(u) { u.tickets = Array.isArray(u.tickets) ? u.tickets : []; if (u.handle == null) Object.assign(u, {handle: slug(u.name), pron: '', bio: '', photo: null, color: '#FF0090', cover: 'pink', insta: '', showRank: true}); }
function previewHTML(d) { return `<div class="prev" id="pfPrev"><div class="cover" style="background-image:${COVERS[d.cover]}"></div><div class="ph-head"><span style="position:relative">${avatar(d, 80, 'avxl')}</span></div><div style="padding:8px 16px 0"><b style="font:800 1.1rem Unbounded,sans-serif">${esc(d.name || 'Seu nome')}</b> ${d.pron ? `<span class="pron">${esc(d.pron)}</span>` : ''}<br><span class="handle">@${esc(d.handle || 'usuario')}</span>${d.bio ? `<p class="bio sm" style="margin-top:6px">${esc(d.bio)}</p>` : ''}</div></div>`; }
V['edit-profile'] = () => {
  migrateU(S.u); if (!PD) PD = pdFrom(S.u); const d = PD;
  return `${topBar('personalizar perfil')}
  <div class="pad stack" style="gap:20px">
    <div><p class="sm mute" style="margin:0 0 8px;font-weight:700">prévia</p><div id="pfPrevWrap">${previewHTML(d)}</div></div>
    <div><h2 class="h2" style="margin-bottom:10px">foto</h2>
      <div class="row" style="gap:14px"><span style="position:relative;flex:none">${avatar(d, 76, 'avxl')}<button type="button" class="cambtn" data-act="pfPhoto" data-src="cam" aria-label="Tirar foto com a câmera">${ic('camera', 16)}</button></span>
        <div class="stack" style="flex:1;gap:8px"><button class="btn sm" type="button" data-act="pfPhoto" data-src="gal">${ic('palette', 18)}escolher da galeria</button>${d.photo ? `<button class="btn sm ghost" type="button" data-act="pfNoPhoto">${ic('trash', 18)}tirar foto</button>` : `<span class="hint">sem foto, aparecem suas iniciais na cor que você escolher.</span>`}</div></div>
    </div>
    <div><h2 class="h2" style="margin-bottom:10px">cor do avatar</h2><div class="swatches" role="radiogroup" aria-label="Cor do avatar">${AVC.map(c => `<button type="button" class="swatch" role="radio" aria-checked="${d.color === c}" aria-label="Cor ${c}" style="background:${c}" data-act="pfColor" data-v="${c}"></button>`).join('')}</div></div>
    <div><h2 class="h2" style="margin-bottom:10px">capa do perfil</h2><div class="swatches" role="radiogroup" aria-label="Capa">${Object.keys(COVERS).map(k => `<button type="button" class="swatch cv" role="radio" aria-checked="${d.cover === k}" aria-label="Capa ${COVERN[k]}" style="background:${COVERS[k]}" data-act="pfCover" data-v="${k}"></button>`).join('')}</div></div>
    <form class="stack" style="gap:16px" data-form="profile" novalidate>
      <label class="f">nome que aparece no app *<input class="inp" name="name" data-pf="name" value="${esc(d.name)}" maxlength="30" autocomplete="name"></label>
      <label class="f">nome de usuário<span class="handle-in"><span>@</span><input class="inp" name="handle" data-pf="handle" value="${esc(d.handle)}" maxlength="20" autocapitalize="off" spellcheck="false"></span><span class="hint">letras minúsculas, números e _</span></label>
      <label class="f">pronomes <span class="hint">(opcional)</span><select class="inp" name="pron" data-pf="pron">${PRON.map(p => `<option value="${p}" ${p === d.pron ? 'selected' : ''}>${p || 'não mostrar'}</option>`).join('')}</select></label>
      <label class="f">bio<textarea class="inp" name="bio" data-pf="bio" maxlength="120" placeholder="ex.: rata de batalha de rima e cinema de rua">${esc(d.bio)}</textarea><span class="hint" id="bioCount">${d.bio.length}/120</span></label>
      <div class="row"><label class="f" style="flex:1">região<select class="inp" name="region" data-pf="region">${REGIONS.map(r => `<option ${r === d.region ? 'selected' : ''}>${r}</option>`).join('')}</select></label></div>
      <label class="f">bairro<input class="inp" name="bairro" data-pf="bairro" value="${esc(d.bairro)}"></label>
      <label class="f">instagram <span class="hint">(opcional)</span><span class="handle-in"><span>@</span><input class="inp" name="insta" data-pf="insta" value="${esc(d.insta)}" maxlength="30" autocapitalize="off" spellcheck="false"></span></label>
      <label class="f">e-mail<input class="inp" name="email" data-pf="email" type="email" value="${esc(d.email)}"></label>
      <button type="button" class="sw" role="switch" aria-checked="${d.showRank}" data-act="pfRank"><span><b style="display:block">aparecer no ranking com meu nome</b><span class="sm mute">desligado, você aparece como “anônimo”</span></span><span class="tg" aria-hidden="true"></span></button>
      <p class="err" id="pfErr" role="alert"></p>
      <button class="btn" type="submit">${ic('check', 20, 3)}salvar perfil</button>
      <button class="btn ghost" type="button" data-act="pfCancel">deixa pra depois</button>
    </form>
  </div>`;
};

A.profile = () => { migrateLegacyPhotos(); };
V.access = () => {
  const st = S.st, sizes = [[.9, 'A−'], [1, 'A'], [1.15, 'A+'], [1.3, 'A++']];
  const sw = (k, t, d) => `<button type="button" class="sw" role="switch" aria-checked="${!!st[k]}" data-act="toggle" data-k="${k}"><span><b style="display:block">${t}</b><span class="sm mute">${d}</span></span><span class="tg" aria-hidden="true"></span></button>`;
  return `${topBar('acessibilidade e aparência')}
  <div class="pad stack" style="gap:20px">
    <div><h2 class="h2" style="margin-bottom:10px">tamanho do texto</h2><div class="seg" role="group" aria-label="Tamanho do texto">${sizes.map(([v, l]) => `<button type="button" aria-pressed="${st.fs === v}" data-act="fs" data-v="${v}" aria-label="Texto ${l}">${l}</button>`).join('')}</div><p class="mute sm" style="margin:8px 0 0">assim fica a leitura da descrição de um rolê.</p></div>
    <div><h2 class="h2" style="margin-bottom:10px">tema</h2><div class="seg" role="group" aria-label="Tema"><button type="button" aria-pressed="${st.t === 'dark'}" data-act="theme" data-v="dark">${ic('moon', 18)} escuro</button><button type="button" aria-pressed="${st.t === 'light'}" data-act="theme" data-v="light">${ic('spark', 18)} claro</button></div></div>
    <div class="stack">${sw('hc', 'alto contraste', 'cores mais fortes e bordas marcadas')}${sw('rm', 'reduzir animações', 'tira os movimentos e transições')}</div>
    <div class="card" style="padding:14px"><b>como o ocupa. cuida da acessibilidade</b><ul class="sm mute" style="margin:8px 0 0;padding-left:18px;line-height:1.6"><li>informação sempre com cor, texto e ícone juntos</li><li>botões grandes e espaçados, navegação por teclado</li><li>filtro de rolês acessíveis e recursos informados pela produção</li><li>nenhum conteúdo só em imagem ou só em áudio</li></ul></div>
    <p class="sm mute" style="margin:0">${STORE === 'none' ? 'este visualizador não salva dados. abre o arquivo no chrome ou edge pra guardar tudo.' : 'tudo o que você muda fica salvo automaticamente neste navegador.'}</p>
    <button class="btn ghost" type="button" data-act="reset">${ic('trash', 20)}reiniciar protótipo</button>
  </div>`;
};

/* ----- organizador ----- */
const myEvents = () => events().filter(e => e.owner === (S.o?.id || S.o?.email || 'local-org') || (!e.owner && e.legacyOwner === (S.o?.email || 'local-org'))).sort((a, b) => a.date.localeCompare(b.date));
V['org-events'] = () => {
  const l = myEvents(), sum = k => l.reduce((a, e) => a + (e[k] || 0), 0);
  return `<header class="top"><div class="grow">${logo()}</div><span class="pill">${ic('mic', 16)}organizador</span></header>
  <div class="pad"><p class="mute" style="margin:0 0 2px;font-weight:700">${esc(S.o.name)}</p><h1 class="h1">meus rolês</h1></div>
  <div class="sec kpis"><div class="kpi" style="background:#FF0090"><b>${sum('views')}</b><span>visualizações</span></div><div class="kpi" style="background:#00F5FF"><b>${sum('go')}</b><span>vão colar</span></div><div class="kpi" style="background:#D4FF00"><b>${sum('checkins')}</b><span>check-ins</span></div></div>
  <div class="sec list">${l.map(e => { const c = CATS[e.cat], on = e.active !== false; return `<button type="button" class="ev" data-go="org-event" data-id="${e.id}"><span class="tile" style="background:${c.c}">${ic(c.i, 28)}<span>${c.n}</span></span><span style="flex:1"><span class="b" style="margin:0 0 4px"><span class="status ${on ? 'on' : 'off'}">${on ? ic('play', 11) + 'no ar' : ic('pause', 11) + 'pausado'}</span>${e.boost ? `<span class="mini">${ic('star', 12)}Destaque</span>` : ''}${diffD(e.date) < 0 ? '<span class="mini">já rolou</span>' : ''}</span><span class="t" style="display:block">${esc(e.t)}</span><span class="m" style="display:block">${dLabel(e.date)} · ${esc(e.h)} · ${esc(e.v)}</span><span class="m" style="display:block">${ic('eye', 13)} ${e.views || 0} · ${ic('heart', 13)} ${e.go || 0} · ${ic('camera', 13)} ${e.checkins || 0}</span></span></button>`; }).join('') || '<div class="empty">você ainda não botou nenhum rolê no ar.</div>'}</div>`;
};

V['org-event'] = p => {
  const e = ev(p.id); if (!e) return topBar('Evento') + '<div class="empty">Evento não encontrado.</div>';
  const c = CATS[e.cat], on = e.active !== false, views = e.views || 0, go = e.go || 0, ck = e.checkins || 0, mx = Math.max(views, 1);
  const bar = (l, v, col) => `<div><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="sm" style="font-weight:700">${l}</span><b>${v}</b></div><div class="meter"><i style="width:${Math.max(2, v / mx * 100)}%;background:${col}"></i></div></div>`;
  return `${topBar('gerenciar rolê')}
  <section class="hero" style="background:${c.c}"><span class="bico">${ic(c.i)}</span>${catTag(e.cat, true)}<h1>${esc(e.t)}</h1><p style="margin:0;font-weight:700;position:relative">${dFull(e.date)} · ${esc(e.h)}<br>${esc(e.v)}</p></section>
  <div class="sec pad stack" style="gap:14px"><h2 class="h2">como tá indo</h2>${bar('visualizações', views, '#FF0090')}${bar('disseram que vão', go, '#00F5FF')}${bar('check-ins no pico', ck, '#D4FF00')}<p class="sm mute" style="margin:0">${go ? Math.round(ck / go * 100) : 0}% de quem disse que ia colou de verdade.</p></div>
  <div class="sec bigcode"><span class="sm" style="font-weight:700">código de check-in</span><b>${esc(e.code)}</b><span class="sm">imprime no cartaz da entrada ou fala no microfone. a galera digita no app e ganha pontos.</span></div>
  <div class="sec menu">
    <button type="button" class="sw" role="switch" aria-checked="${on}" data-act="orgToggle" data-id="${e.id}"><span><b style="display:block">rolê no ar</b><span class="sm mute">${on ? 'aparece na busca da galera' : 'pausado: ninguém vê'}</span></span><span class="tg" aria-hidden="true"></span></button>
    <button type="button" class="sw" role="switch" aria-checked="${!!e.boost}" data-act="orgBoost" data-id="${e.id}"><span><b style="display:block">destaque · r$ 9,90</b><span class="sm mute">topo da busca, aba pra você e aviso pras turmas</span></span><span class="tg" aria-hidden="true"></span></button>
    <button type="button" class="mi" data-act="orgEdit" data-id="${e.id}">${ic('edit')}editar rolê${ic('back', 18)}</button>
    <button type="button" class="mi" data-go="event" data-id="${e.id}">${ic('eye')}ver como a galera vê${ic('back', 18)}</button>
    ${String(e.id).startsWith('m') ? `<button type="button" class="mi" data-act="orgDel" data-id="${e.id}" style="color:#FF5A7A">${ic('trash')}excluir rolê${ic('back', 18)}</button>` : ''}
  </div>`;
};

let NEW = null;
const blankNew = () => ({t: '', cat: '', g: [], date: ymd(addD(0)), h: '20:00', v: '', r: REGIONS[0], free: true, p: '', desc: '', acc: [], plan: 'free'});
V['org-new'] = () => {
  if (!NEW) { NEW = S.drafts?.[activeOrgId()] ? structuredClone(S.drafts[activeOrgId()]) : blankNew(); }
  const n = NEW;
  const chip = (grp, val, label, on, icon) => `<button type="button" class="chip" aria-pressed="${on}" data-act="nchip" data-grp="${grp}" data-v="${esc(val)}">${icon ? ic(icon, 17) : ''}<span class="ck">${ic('check', 15, 3)}</span>${esc(label)}</button>`;
  const editing = !!n.editId;
  return `<header class="top">${editing ? `<button class="ib" type="button" data-act="ncancel" aria-label="Cancelar edição">${ic('back')}</button>` : ''}<div class="grow h2">${editing ? 'editar rolê' : 'bota um rolê no ar'}</div></header>
  <form class="pad stack" style="gap:18px" data-form="newev" novalidate>
    <p class="mute" style="margin:0">textos curtos e diretos ajudam todo mundo a sacar. campos com * são obrigatórios.</p>
    <label class="f">nome do rolê *<input class="inp" name="t" value="${esc(n.t)}" maxlength="60" placeholder="ex.: batalha da praça"></label>
    <div style="display:grid;gap:8px"><b class="sm">categoria *</b><div class="chips wrap">${Object.entries(CATS).map(([k, c]) => chip('cat', k, c.n, n.cat === k, c.i)).join('')}</div></div>
    <div style="display:grid;gap:8px"><b class="sm">estilos musicais <span class="hint">(opcional)</span></b><div class="chips wrap">${MUSIC.map(m => chip('g', m, m, n.g.includes(m))).join('')}</div></div>
    <div class="row"><label class="f" style="flex:1">data *<input class="inp" type="date" name="date" value="${esc(n.date)}" min="${ymd(today)}"></label><label class="f" style="flex:1">horário *<input class="inp" type="time" name="h" value="${esc(n.h)}"></label></div>
    <label class="f">pico (local) *<input class="inp" name="v" value="${esc(n.v)}" maxlength="50" placeholder="ex.: praça tiradentes"></label>
    <label class="f">região *<select class="inp" name="r">${REGIONS.map(r => `<option ${r === n.r ? 'selected' : ''}>${r}</option>`).join('')}</select></label>
    <button type="button" class="sw" role="switch" aria-checked="${n.free}" data-act="nfree"><span><b style="display:block">entrada na faixa</b><span class="sm mute">desliga pra informar o preço</span></span><span class="tg" aria-hidden="true"></span></button>
    ${n.free ? '' : `<label class="f">preço (r$) *<input class="inp" name="p" inputmode="decimal" value="${esc(n.p)}" placeholder="ex.: 20"></label>`}
    <label class="f">descrição *<textarea class="inp" name="desc" maxlength="300" placeholder="o que vai rolar, quem toca, o que levar">${esc(n.desc)}</textarea><span class="hint" id="descCount">${n.desc.length}/300</span></label>
    <div style="display:grid;gap:8px"><b class="sm">recursos de acessibilidade</b><span class="hint">aparecem no filtro “acessível” e na página do rolê.</span><div class="chips wrap">${Object.entries(ACC).map(([k, a]) => chip('acc', k, a.n, n.acc.includes(k), a.i)).join('')}</div></div>
    <div style="display:grid;gap:8px" role="radiogroup" aria-label="Plano de divulgação"><b class="sm">divulgação</b>
      <button type="button" class="plan" role="radio" aria-checked="${n.plan === 'free'}" data-act="nplan" data-v="free"><b>básico · na faixa</b><br><span class="sm mute">aparece na busca, nos filtros e pra quem curte o estilo.</span></button>
      <button type="button" class="plan" role="radio" aria-checked="${n.plan === 'boost'}" data-act="nplan" data-v="boost"><b>${ic('star', 16)} destaque · r$ 9,90</b><br><span class="sm mute">topo da busca, aba pra você e aviso nas turmas do tema. pagamento simulado.</span></button>
    </div>
    <p class="err" id="nErr" role="alert"></p>
    <button class="btn" type="submit">${ic(editing ? 'check' : 'send', 20)}${editing ? 'salvar alterações' : 'publicar rolê'}</button>
    ${editing ? '<button class="btn ghost" type="button" data-act="ncancel">deixa pra depois</button>' : '<button class="btn ghost" type="button" data-act="nclear">Limpar formulário</button>'}
    <p class="hint" style="text-align:center;margin:0">${ic('check', 14)} o rascunho fica salvo sozinho.</p>
  </form>`;
};

V['org-profile'] = () => `<header class="top"><div class="grow h2">conta</div></header>
  <div class="pad row" style="gap:14px"><span class="av" style="width:72px;height:72px;font-size:1.4rem;background:var(--cyan);border:0">${esc(ini(S.o.name))}</span><div><h1 class="h1" style="font-size:1.3rem">${esc(S.o.name)}</h1><p class="mute sm" style="margin:4px 0 0">${esc(S.o.email)}${S.o.insta ? ` · <span class="handle">@${esc(S.o.insta)}</span>` : ''}</p></div></div>
  ${S.o.about ? `<p class="pad bio">${esc(S.o.about)}</p>` : ''}
  <div class="sec menu">
    <button type="button" class="mi" data-go="org-account">${ic('edit')}editar dados da conta${ic('back', 18)}</button>
    <button type="button" class="mi" data-go="access">${ic('access')}acessibilidade e aparência${ic('back', 18)}</button>
    <button type="button" class="mi" data-act="switchUser">${ic('user')}entrar como público${ic('back', 18)}</button>
    <button type="button" class="mi" data-act="logout">${ic('logout')}sair${ic('back', 18)}</button>
  </div>
  <p class="note">planos e pagamentos são simulados neste protótipo.</p>`;

V['org-account'] = () => { const o = S.o; return `${topBar('dados da conta')}<form class="pad stack" style="gap:16px" data-form="orgacc" novalidate>
    <label class="f">nome do pico, coletivo ou artista *<input class="inp" name="name" value="${esc(o.name)}" maxlength="40"></label>
    <label class="f">e-mail *<input class="inp" name="email" type="email" value="${esc(o.email)}"></label>
    <label class="f">sobre <span class="hint">(aparece pra galera)</span><textarea class="inp" name="about" maxlength="200" placeholder="ex.: coletivo de poesia e arte de rua do centro">${esc(o.about || '')}</textarea></label>
    <label class="f">instagram<span class="handle-in"><span>@</span><input class="inp" name="insta" value="${esc(o.insta || '')}" maxlength="30" autocapitalize="off"></span></label>
    <p class="err" id="oaErr" role="alert"></p>
    <button class="btn" type="submit">${ic('check', 20, 3)}salvar dados</button>
    <button class="btn ghost" type="button" data-act="back">deixa pra depois</button></form>`; };

/* ---------- ações ---------- */
const randomId = () => { const bytes=new Uint8Array(16); if(globalThis.crypto?.getRandomValues) crypto.getRandomValues(bytes); else for(let i=0;i<bytes.length;i++) bytes[i]=Math.floor(Math.random()*256); return [...bytes].map((b,i)=>([4,6,8,10].includes(i)?'-':'')+(i===6?((b&15)|64):i===8?((b&63)|128):b).toString(16).padStart(2,'0')).join(''); };
const hp = x => { let h = 2166136261; for (const c of 'ocupa:' + x) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); };
function newUser(email, name) { return {name: name || 'Você', handle: slug(name || email.split('@')[0]), pron: '', bio: '', photo: null, color: '#FF0090', cover: 'pink', insta: '', showRank: true, email, region: '', bairro: '', music: [], interests: [], access: [], pts: 0, xp: 0, joined: [], saved: [], checkins: [], redeemed: [], tickets: [], quiz: false}; }
function enterUser() { S.role = 'user'; save(); if (!S.u.quiz) tab('quiz', {step: 0}); else tab('events'); }
function enterOrg() { clearTimeout(window.__dt); NEW=null; migrateOrganizerData(S.o); S.role='org'; S.draft=S.drafts?.[activeOrgId()]||null; NEW=S.draft?structuredClone(S.draft):null; save(); tab('org-events'); }
function shrink(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const m = 420, sc = Math.min(1, m / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .72)); }; img.onerror = rej; img.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
}
function slug(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9_]+/g, '').slice(0, 20) || 'ocupante'; }
function squarePhoto(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const img = new Image(); img.onload = () => { const m = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 320; c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 320, 320); res(c.toDataURL('image/jpeg', .8)); }; img.onerror = rej; img.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
}
const code4 = () => String(Math.floor(1000 + Math.random() * 9000));

const ACT = {
  back,
  cfmClose: () => closeCfm(),
  loginas: el => { R.p = {as: el.dataset.as}; render(); },
  loginmode: el => { R.p = {...R.p, mode: el.dataset.mode}; render(); },
  qchip: el => {
    const g = el.dataset.grp, v = el.dataset.v, u = S.u;
    if (g === 'region') { u.region = v; document.querySelectorAll('[data-grp=region]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); }
    else { const a = u[g], i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); el.setAttribute('aria-pressed', i < 0); }
    $('#qErr').textContent = ''; save();
  },
  qback: () => { const st = R.p.step || 0; if (R.p.edit && st === 1) return back(); if (st > 0) R.p = {...R.p, step: st - 1}; else return back(); render(true); },
  qnext: () => {
    const st = R.p.step || 0, u = S.u, err = $('#qErr');
    if (st === 0) { const n = $('#qName').value.trim(); if (!n) { err.textContent = 'fala seu nome aí.'; $('#qName').focus(); return; } if (!u.region) { err.textContent = 'escolhe sua região.'; return; } u.name = n; u.bairro = $('#qBairro').value.trim(); }
    if (st === 1 && !u.music.length) { err.textContent = 'escolhe pelo menos um estilo.'; return; }
    if (st === 2 && !u.interests.length) { err.textContent = 'escolhe pelo menos um tipo de rolê.'; return; }
    save();
    if (st < QSTEPS - 1) { R.p = {...R.p, step: st + 1}; render(true); return; }
    if (!u.quiz) { u.quiz = true; u.pts += 20; u.xp += 20; save(); tab('events'); confirmBox('perfil pronto!', 'você ganhou 20 pontos de boas-vindas. os rolês já tão filtrados pela sua vibe.', 'partiu'); }
    else { tab('profile'); confirmBox('vibe atualizada', 'a aba “pra você” já mudou.'); }
  },
  filter: el => {
    const k = el.dataset.k, v = el.dataset.v;
    if (k === 'when') F.when = F.when === v ? 'all' : v; else if (k === 'cat') F.cat = F.cat === v ? null : v; else F[k] = !F[k];
    if (R.r !== 'events') tab('events'); else { const sx = document.querySelector('.chips').scrollLeft; render(); document.querySelector('.chips').scrollLeft = sx; }
  },
  clearf: () => { F = {q: '', when: 'all', free: false, near: false, acc: false, cat: null}; render(); },
  clearq: () => { F.q=''; const input=$('#q'); input.value=''; updateSearchResults(); input.focus({preventScroll:true}); },
  goRewards: () => { RK.tab = 'rewards'; tab('ranking'); },
  save: el => { const id = el.dataset.id, u = S.u, i = u.saved.indexOf(id); if (i < 0) { u.saved.push(id); toast('tô dentro!', 'heart', 'o rolê foi pra “rolês que você vai”.'); } else { u.saved.splice(i, 1); toast('presença removida', 'x', 'dá pra confirmar de novo quando quiser.'); } save(); render(); },
  share: el => { const e = ev(el.dataset.id); const txt = `${e.t} — ${dFull(e.date)}, ${e.h}, ${e.v}. bora? vi no ocupa.`; sheet(`<h2 class="h2">compartilhar</h2><p class="mute">copia o convite e manda pra galera.</p><div class="card" style="padding:14px;margin:12px 0">${esc(txt)}</div><button class="btn" type="button" data-act="copy" data-t="${esc(txt)}">${ic('copy', 20)}copiar convite</button><button class="btn ghost" type="button" data-act="close" style="margin-top:10px">fechar</button>`); },
  invite: el => { const g = allGroups().find(x => x.id === el.dataset.id); const txt = `cola na turma “${g.n}” no ocupa. e bora ocupar curitiba junto!`; sheet(`<h2 class="h2">chamar pra turma</h2><div class="card" style="padding:14px;margin:12px 0">${esc(txt)}</div><button class="btn" type="button" data-act="copy" data-t="${esc(txt)}">${ic('copy', 20)}copiar convite</button><button class="btn ghost" type="button" data-act="close" style="margin-top:10px">fechar</button>`); },
  copy: el => { const t = el.dataset.t; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { closeSheet(); toast('convite copiado', 'copy', 'cola no zap ou onde quiser.'); }).catch(() => { toast('não rolou copiar sozinho', 'copy', 'seleciona o texto e copia na mão.'); }); },
  close: closeSheet,
  ticket: el => { const e=ev(el.dataset.id); if(ticketFor(e.id))return openTicket(e.id); TK={id:e.id,q:1};drawTicket(); },
  viewTicket: el => openTicket(el.dataset.id),
  tq: el => { TK.q = Math.max(1, Math.min(6, TK.q + Number(el.dataset.v))); drawTicket(); },
  tkok: () => {
    if(ticketBusy)return; ticketBusy=true;
    const event=ev(TK.id), user=S.u, existing=ticketFor(event.id);
    if(existing){ticketBusy=false;return openTicket(event.id);}
    const previous=structuredClone(user), reservation={eventId:event.id,quantity:TK.q,code:'TK-'+Math.random().toString(36).slice(2,7).toUpperCase(),createdAt:Date.now()};
    user.tickets=user.tickets||[];user.tickets.push(reservation);
    if(!isSaved(event.id))user.saved.push(event.id);
    if(!save()){
      Object.assign(user,previous);user.tickets=previous.tickets||[];S.u=user;if(user.email)S.users[user.email]=user;
      ticketBusy=false;$('#ticketErr').textContent='Não foi possível salvar a reserva. Nenhuma confirmação foi emitida; tente novamente.';return;
    }
    ticketBusy=false;const actionButton=view.querySelector(`[data-act="ticket"][data-id="${CSS.escape(event.id)}"]`);if(actionButton){actionButton.dataset.act='viewTicket';actionButton.innerHTML=`${ic('ticket',20)}ver ingresso`;}openTicket(event.id);
  },
  closeR: () => { closeSheet(); render(); },
  goCheckin: el => { CK = {ev: el.dataset.id, photo: CK.photo, code: CK.code || $('#ckCode')?.value || ''}; tab('checkin', {id: el.dataset.id}); },
  ckev: el => { CK.ev = el.dataset.id; CK.code=''; R.p = {}; const sy = view.scrollTop; render(); view.scrollTop = sy; },
  photo: () => $('#photoIn').click(),
  photoGal: () => $('#photoGal').click(),
  confirmCheckin: async () => {
    if(checkinBusy) return; checkinBusy=true;
    const err = $('#ckErr'), codeIn = $('#ckCode').value.trim();
    if (!CK.ev) { err.textContent = 'escolhe em qual rolê você tá.'; checkinBusy=false; return; }
    if (!CK.photo) { err.textContent = 'falta a foto do momento.'; checkinBusy=false; return; }
    const e = ev(CK.ev);
    if (codeIn !== String(e.code)) { err.textContent = 'código não bateu. confere no cartaz do pico.'; CK.code=codeIn; $('#ckCode').focus(); checkinBusy=false; return; }
    if (checkedIn(e.id)) { err.textContent = 'você já fez check-in nesse rolê.'; checkinBusy=false; return; }
    const u = S.u, newVenue = !u.checkins.some(c => (ev(c.ev) || {}).v === e.v), pts = 10 + (newVenue ? 5 : 0);
    const before = badges().filter(b => b.on).length;
    const snapshot=JSON.stringify(S), photoKey=`${u.id||u.email}:${e.id}`, photoBlob=dataUrlBlob(CK.photo);
    try { await photoStorePut(photoKey, photoBlob); } catch { err.textContent='não foi possível guardar a foto. tente outra vez.'; checkinBusy=false; return; }
    u.pts += pts; u.xp += pts; u.checkins.push({ev: e.id, ts: Date.now(), photoKey, pts});
    if (!u.saved.includes(e.id)) u.saved.push(e.id);
    upd(e.id, {checkins: (e.checkins || 0) + 1}); if (!save()) { const restored=JSON.parse(snapshot); Object.assign(S,restored); S.u=S.users?.[u.email] || restored.u; await photoStoreDelete(photoKey); err.textContent='check-in não salvo. nada foi confirmado; tente novamente.'; checkinBusy=false; return; }
    const nb = badges().filter(b => b.on), unlocked = nb.length > before ? nb[nb.length - 1] : null;
    CK = {ev: null, photo: null, code:''}; checkinBusy=false;
    sheet(`<div style="text-align:center"><p class="sm mute" style="margin:0;font-weight:700">check-in confirmado</p><div class="burst" id="burstN">+0</div><p style="font-weight:700;margin:4px 0 0">pontos em ${esc(e.t)}</p>${newVenue ? `<p class="mini acc" style="margin:12px auto 0">${ic('map', 14)}pico novo ocupado: +5 bônus</p>` : ''}${unlocked ? `<div class="badge on" style="margin:16px auto 0;max-width:200px">${ic(unlocked.i, 26)}conquista: ${unlocked.n}</div>` : ''}<p class="mute" style="margin:14px 0">seu saldo agora: <b style="color:var(--ink)">${u.pts} pts</b></p></div><button class="btn" type="button" data-act="ckRank">${ic('trophy', 20)}ver ranking</button><button class="btn ghost" type="button" data-act="closeR" style="margin-top:10px">continuar no rolê</button>`);
    confetti(); burstCount($('#burstN'), pts);
  },
  ckRank: () => { closeSheet(); RK.tab = 'rank'; tab('ranking'); },
  rktab: el => { RK.tab = el.dataset.v; render(true); },
  rkscope: el => { RK.scope = el.dataset.v; render(); },
  redeem: el => { const r = REWARDS.find(x => x.id === el.dataset.id); sheet(`<h2 class="h2">trocar ${r.c} pts?</h2><div class="rw" style="margin:14px 0"><span class="ico" style="background:${r.col}">${ic(r.i, 24)}</span><span><b>${r.n}</b><br><span class="sm mute">${r.v}</span></span></div><p class="mute">seu saldo fica em ${S.u.pts - r.c} pts. sua posição no ranking não muda.</p><button class="btn" type="button" data-act="redeemOk" data-id="${r.id}">bora trocar</button><button class="btn ghost" type="button" data-act="close" style="margin-top:10px">deixa pra depois</button>`); },
  redeemOk: el => { if(redeemBusy)return; redeemBusy=true; const r = REWARDS.find(x => x.id === el.dataset.id), u = S.u; if (u.pts < r.c) return closeSheet(); u.pts -= r.c; const code = 'OCP-' + Math.random().toString(36).slice(2, 6).toUpperCase(); u.redeemed.push({n: r.n, v: r.v, code}); if(!save()){u.pts+=r.c;u.redeemed.pop();redeemBusy=false;return;} redeemBusy=false; sheet(`<div style="text-align:center"><div class="burst" style="font-size:2rem">${ic('gift', 54, 1.8)}</div><h2 class="h2" style="margin:8px 0 14px">voucher liberado!</h2></div><div class="voucher"><span class="sm">${esc(r.n)} · ${esc(r.v)}</span><b>${code}</b><span class="sm mute">mostra no balcão do parceiro. vale por 30 dias.</span></div><button class="btn" type="button" data-act="closeR" style="margin-top:14px">fechou</button>`); confetti(); },
  join: el => { const id = el.dataset.id, j = S.u.joined, i = j.indexOf(id); const gn = (allGroups().find(g => g.id === id) || {}).n || 'grupo'; if (i < 0) { j.push(id); toast('você colou na turma', 'users', gn); } else { j.splice(i, 1); toast('você saiu da turma', 'logout', gn); } save(); const sy = view.scrollTop; render(); view.scrollTop = sy; },
  newGroup: () => sheet(`<h2 class="h2" style="margin-bottom:12px">criar turma</h2><form class="stack" data-form="group"><label class="f">nome da turma<input class="inp" name="n" maxlength="40" required placeholder="ex.: rolê de quinta"></label><label class="f">tema<select class="inp" name="cat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}">${c.n}</option>`).join('')}</select></label><label class="f">descrição curta<input class="inp" name="d" maxlength="100" placeholder="qual é a da turma?"></label><p class="err" id="gErr"></p><button class="btn" type="submit">criar turma</button><button class="btn ghost" type="button" data-act="close">deixa pra depois</button></form>`),
  pfPhoto: el => { syncPD(); $(el.dataset.src === 'cam' ? '#avCam' : '#avGal').click(); },
  pfNoPhoto: () => { syncPD(); PD.photo = null; rerenderKeep(); },
  pfColor: el => { syncPD(); PD.color = el.dataset.v; rerenderKeep(); },
  pfCover: el => { syncPD(); PD.cover = el.dataset.v; rerenderKeep(); },
  pfRank: () => { syncPD(); PD.showRank = !PD.showRank; rerenderKeep(); },
  pfCancel: () => { PD = null; back(); },
  editInterests: () => go('quiz', {step: 1, edit: true}),
  fs: el => { S.st.fs = Number(el.dataset.v); save(); render(); toast('tamanho do texto salvo', 'check', el.getAttribute('aria-label')); },
  theme: el => { S.st.t = el.dataset.v; save(); render(); toast(S.st.t === 'light' ? 'tema claro ligado' : 'tema escuro ligado', 'check', 'preferência salva.'); },
  toggle: el => { const k = el.dataset.k; S.st[k] = !S.st[k]; save(); render(); toast(({hc: 'alto contraste', rm: 'reduzir animações'})[k] + (S.st[k] ? ' ligado' : ' desligado'), 'check', 'preferência salva.'); },
  reset: () => sheet(`<h2 class="h2">reiniciar protótipo?</h2><p class="mute">apaga contas, pontos, check-ins e rolês criados neste navegador.</p><button class="btn" type="button" data-act="resetOk">sim, zerar tudo</button><button class="btn ghost" type="button" data-act="close" style="margin-top:10px">deixa pra depois</button>`),
  resetOk: async () => { S = fresh(); NEW = null; PD = null; F = {q: '', when: 'all', free: false, near: false, acc: false, cat: null}; RK = {tab: 'rank', scope: 'all'}; CK = {ev: null, photo: null, code:''}; clearTimeout(window.__dt); if(!save())return; try { const db=await photoDB(); await new Promise((resolve,reject)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);}); } catch {} closeSheet(); stack = []; R = {r: 'welcome', p: {}}; render(true); confirmBox('tudo zerado', 'o protótipo voltou do começo.'); },
  logout: () => { S.role = null; save(); stack = []; R = {r: 'welcome', p: {}}; render(true); toast('você saiu da conta', 'logout', 'seus dados ficam salvos pra quando voltar.'); },
  switchOrg: () => { S.role = null; save(); stack = []; R = {r: 'login', p: {as: 'org'}}; render(true); },
  switchUser: () => { S.role = null; save(); stack = []; R = {r: 'login', p: {as: 'user'}}; render(true); },
  orgToggle: el => { const e = ev(el.dataset.id), was = e.active !== false; upd(e.id, {active: !was}); render(); !was ? confirmBox('rolê no ar', 'a galera já consegue ver seu evento de novo.') : confirmBox('rolê pausado', 'ninguém vê o evento até você ligar de novo.'); },
  orgBoost: el => { const e = ev(el.dataset.id), was = !!e.boost; upd(e.id, {boost: !was}); render(); was ? toast('destaque desligado', 'star', 'o rolê segue aparecendo na busca normal.') : confirmBox('destaque ligado', 'seu rolê vai pro topo e aparece na aba “pra você”. pagamento de r$ 9,90 simulado.'); },
  orgDel: el => sheet(`<h2 class="h2">excluir esse rolê?</h2><p class="mute">não dá pra desfazer.</p><button class="btn" type="button" data-act="orgDelOk" data-id="${el.dataset.id}">excluir</button><button class="btn ghost" type="button" data-act="close" style="margin-top:10px">deixa pra depois</button>`),
  orgDelOk: el => { clearTimeout(window.__dt); if(NEW?.editId===el.dataset.id){NEW=null;writeDraft(null);} S.mine = S.mine.filter(e => e.id !== el.dataset.id); save(); closeSheet(); tab('org-events'); confirmBox('rolê excluído', 'ele não aparece mais pra galera.'); },
  nchip: el => { syncNew(); writeDraft(NEW); const g = el.dataset.grp, v = el.dataset.v; if (g === 'cat') NEW.cat = v; else { const a = NEW[g], i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); } const sy = view.scrollTop; render(); view.scrollTop = sy; },
  nfree: () => { syncNew(); writeDraft(NEW); NEW.free = !NEW.free; const sy = view.scrollTop; render(); view.scrollTop = sy; },
  nplan: el => { syncNew(); writeDraft(NEW); NEW.plan = el.dataset.v; const sy = view.scrollTop; render(); view.scrollTop = sy; },
  nclear: () => { const id = NEW && NEW.editId; NEW = blankNew(); if (id) NEW.editId = id; writeDraft(NEW); save(); render(true); toast('formulário limpo', 'trash'); },
  orgEdit: el => { const e = ev(el.dataset.id); NEW = {editId: e.id, t: e.t, cat: e.cat, g: (e.g || []).slice(), date: e.date, h: e.h, v: e.v, r: e.r, free: !e.p, p: e.p ? String(e.p) : '', desc: e.desc, acc: (e.acc || []).slice(), plan: e.boost ? 'boost' : 'free'}; go('org-new', {edit: true}); },
  ncancel: () => { clearTimeout(window.__dt); NEW = null; writeDraft(null); save(); back(); toast('edição cancelada', 'x', 'nada mudou.'); }
};
let TK = {id: null, q: 1};
function drawTicket() { const e = ev(TK.id); sheet(`<h2 class="h2">garantir ingresso</h2><p class="mute" style="margin:6px 0 14px">${esc(e.t)} · ${dLabel(e.date)} ${esc(e.h)}</p><div class="row" style="justify-content:space-between" role="group" aria-label="Quantidade"><button class="ib" type="button" data-act="tq" data-v="-1" aria-label="Menos um">−</button><b style="font:800 1.6rem Unbounded" aria-live="polite">${TK.q}</b><button class="ib" type="button" data-act="tq" data-v="1" aria-label="Mais um">${ic('plus', 18)}</button></div><div class="row" style="justify-content:space-between;margin:16px 0"><span class="mute">total (inteira)</span><b style="font-size:1.2rem">${money(e.p * TK.q)}</b></div><p class="err" id="ticketErr" role="alert"></p><button class="btn" type="button" data-act="tkok">reservar</button><p class="note" style="padding:10px 0 0">reserva simulada: paga na bilheteria.</p>`); }
function rerenderKeep() { const sy = view.scrollTop; render(); view.scrollTop = sy; }
function syncPD() { const f = document.querySelector('[data-form=profile]'); if (!f || !PD) return; f.querySelectorAll('[data-pf]').forEach(i => { PD[i.dataset.pf] = i.value; }); }
function saveDraft() { if (NEW && S.role==='org') { syncNew(); writeDraft(NEW); save(); } }
function syncNew() {
  const f = document.querySelector('[data-form=newev]'); if (!f || !NEW) return;
  ['t', 'date', 'h', 'v', 'r', 'desc'].forEach(k => { if (f[k]) NEW[k] = f[k].value; });
  if (f.p) NEW.p = f.p.value;
}

const FORMS = {
  login: f => {
    const org = R.p.as === 'org', isNew = loginMode(R.p) === 'new', email = f.email.value.trim().toLowerCase(), pass = f.pass.value, err = $('#loginErr');
    const store = org ? S.orgs : S.users;
    if (org && isNew && !f.elements.namedItem('name').value.trim()) { err.textContent = 'fala o nome do pico, coletivo ou artista.'; f.name.focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'esse e-mail tá estranho. confere aí.'; f.email.focus(); return; }
    if (pass.length < 6) { err.textContent = 'a senha precisa de pelo menos 6 caracteres.'; f.pass.focus(); return; }
    if (isNew) {
      if (store[email]) { err.textContent = 'esse e-mail já tem conta. toca em “já tem conta? entra aqui”.'; return; }
      if (pass !== f.pass2.value) { err.textContent = 'as senhas não batem.'; f.pass2.focus(); return; }
      if (org) { S.o = {id:randomId(), name: f.elements.namedItem('name').value.trim(), email, about: '', insta: '', pass: hp(pass)}; S.orgs[email] = S.o; enterOrg(); confirmBox('conta criada!', 'agora é só botar seu primeiro rolê no ar.', 'bora'); }
      else { S.u = newUser(email, email.split('@')[0].replace(/[._\d]+/g, ' ').trim()); S.u.pass = hp(pass); S.users[email] = S.u; enterUser(); toast('conta criada!', 'user', 'agora conta pra gente qual é a sua vibe.'); }
      return;
    }
    const acc = store[email];
    if (!acc) { err.textContent = 'não achamos conta com esse e-mail. bora criar uma?'; return; }
    if (acc.pass && acc.pass !== hp(pass)) { err.textContent = 'senha errada. tenta de novo.'; f.pass.focus(); return; }
    if (!acc.pass) acc.pass = hp(pass);
    if (org) { clearTimeout(window.__dt); NEW=null; acc.id=acc.id||randomId(); S.o = acc; enterOrg(); } else { S.u = acc; migrateU(S.u); enterUser(); }
    toast('que bom te ver de volta', 'user', acc.name);
  },
  search: () => {},
  orgacc: f => { const name = f.name.value.trim(), email = f.email.value.trim(), err = $('#oaErr'); if (!name) { err.textContent = 'fala o nome.'; f.name.focus(); return; } if (!/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'esse e-mail tá estranho. confere aí.'; f.email.focus(); return; } if (email !== S.o.email && S.orgs[email] && S.orgs[email] !== S.o) { err.textContent = 'esse e-mail já é de outra conta.'; return; } const oldE = S.o.email; S.o.id=S.o.id||randomId(); Object.assign(S.o, {name, email, about: f.about.value.trim(), insta: f.insta.value.trim().replace(/^@/, '')}); if (oldE !== email) { delete S.orgs[oldE]; S.orgs[email] = S.o; } save(); back(); confirmBox('dados salvos', 'sua conta de organizador(a) tá atualizada.', 'fechou'); },
  profile: f => {
    syncPD(); const d = PD, err = $('#pfErr');
    d.name = d.name.trim(); d.handle = d.handle.trim().replace(/^@/, ''); d.insta = d.insta.trim().replace(/^@/, ''); d.bio = d.bio.trim(); d.bairro = d.bairro.trim(); d.email = d.email.trim() || S.u.email;
    if (!d.name) { err.textContent = 'o nome não pode ficar vazio.'; f.name.focus(); return; }
    if (!/^[a-z0-9_]{3,20}$/.test(d.handle)) { err.textContent = 'o nome de usuário precisa ter de 3 a 20 letras minúsculas, números ou _.'; f.handle.focus(); return; }
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) { err.textContent = 'esse e-mail tá estranho. confere aí.'; f.email.focus(); return; }
    const oldE = S.u.email; if (d.email && d.email !== oldE && S.users[d.email] && S.users[d.email] !== S.u) { err.textContent = 'esse e-mail já é de outra conta.'; f.email.focus(); return; }
    const user=S.u, previous=structuredClone(user), newEmail=d.email || oldE;
    Object.assign(user, d);
    if (newEmail !== oldE) { delete S.users[oldE]; S.users[newEmail]=user; }
    if (!save()) {
      if (newEmail !== oldE && S.users[newEmail] === user) delete S.users[newEmail];
      Object.assign(user, previous); S.u=user; S.users[oldE]=user; PD=d;
      err.textContent='Não foi possível salvar seu perfil. Suas alterações continuam no formulário; tente novamente.';
      return;
    }
    PD = null; back(); confirmBox('perfil salvo', 'ficou a sua cara. já aparece no ranking e nas turmas.', 'fechou');
  },
  post: f => { const t = f.querySelector('input').value.trim(); if (!t) return; const id = f.dataset.id; (S.posts[id] = S.posts[id] || []).push({a: S.u.name, t, me: true}); save(); const sy = view.scrollTop; render(); view.scrollTop = sy + 80; toast('mensagem no mural', 'send', 'a turma toda já pode ver.'); },
  group: f => { const n = f.n.value.trim(); if (!n) { $('#gErr').textContent = 'dá um nome pra turma.'; return; } const id = 'ug' + Date.now(); S.myGroups.push({id, n, tags: [f.cat.value], m: 0, cat: f.cat.value, desc: f.d.value.trim() || 'Grupo criado por ' + S.u.name}); S.u.joined.push(id); save(); closeSheet(); go('group', {id}); confirmBox('turma criada', `“${n}” tá no ar. chama a galera!`, 'bora'); },
  newev: f => {
    syncNew(); const n = NEW, err = $('#nErr'), price = parseFloat(String(n.p).replace(',', '.'));
    const miss = !n.t.trim() ? 'o nome' : !n.cat ? 'a categoria' : !n.date ? 'a data' : !n.h ? 'o horário' : !n.v.trim() ? 'o local' : (!n.free && !(price > 0)) ? 'o preço' : !n.desc.trim() ? 'a descrição' : '';
    if (miss) { err.textContent = `falta preencher ${miss}.`; return; }
    if (diffD(n.date) < 0) { err.textContent = 'essa data já passou.'; return; }
    const e = {id: 'm' + Date.now(), t: n.t.trim(), cat: n.cat, g: n.g.slice(), date: n.date, h: n.h, v: n.v.trim(), r: n.r, p: n.free ? 0 : price, acc: n.acc.slice(), go: 0, views: 0, checkins: 0, code: code4(), desc: n.desc.trim(), owner: (S.o?.id || S.o?.email || 'local-org'), boost: n.plan === 'boost', active: true};
    if (n.editId) {
      const id = n.editId, cur = ev(id);
      upd(id, {t: e.t, cat: e.cat, g: e.g, date: e.date, h: e.h, v: e.v, r: e.r, p: e.p, acc: e.acc, desc: e.desc, boost: e.boost});
      clearTimeout(window.__dt); NEW = null; writeDraft(null); save(); stack = [{r: 'org-events', p: {}}]; R = {r: 'org-event', p: {id}}; render(true);
      confirmBox('rolê atualizado', 'as mudanças já aparecem pra galera.', 'fechou'); return;
    }
    S.mine.push(e); clearTimeout(window.__dt); NEW = null; writeDraft(null); save(); stack = []; R = {r: 'org-event', p: {id: e.id}}; stack.push({r: 'org-events', p: {}}); render(true);
    confirmBox('rolê publicado!', e.boost ? 'tá no ar e com destaque. mostra o código de check-in no pico.' : 'tá no ar! mostra o código de check-in no pico.', 'fechou');
  }
};

/* ---------- eventos globais ---------- */
app.addEventListener('click', e => {
  const t = e.target.closest('[data-act],[data-go],[data-tab]'); if (!t || t.disabled) return;
  if (e.target === $('#sheet')) return;
  if (t.dataset.tab) { closeSheet(); if (t.dataset.tab === 'ranking') RK.tab = 'rank'; return tab(t.dataset.tab); }
  if (t.dataset.go) { closeSheet(); if (t.dataset.go === 'edit-profile') PD = null; const p = {}; if (t.dataset.id) p.id = t.dataset.id; if (t.dataset.as) p.as = t.dataset.as; if (t.dataset.go === 'event' && S.role === 'user') { const ex = ev(p.id); if (ex) upd(ex.id, {views: (ex.views || 0) + 1}); } return go(t.dataset.go, p); }
  const fn = ACT[t.dataset.act]; if (fn) fn(t);
});
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') closeSheet(); });
app.addEventListener('submit', e => { const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault(); (FORMS[f.dataset.form] || (() => {}))(f); });
function updateSearchResults() {
  const host=$('#eventResults'); if(!host)return;
  const template=document.createElement('template'); template.innerHTML=V.events();
  const next=template.content.querySelector('#eventResults'); if(next)host.replaceWith(next);
  const search=$('.search'); const clear=search?.querySelector('[data-act=clearq]');
  if(F.q && !clear){const button=document.createElement('button');button.type='button';button.className='ib';button.style.cssText='width:36px;height:36px;border:0';button.dataset.act='clearq';button.setAttribute('aria-label','Limpar busca');button.innerHTML=ic('x',18);search.append(button);}
  if(!F.q)clear?.remove();
}
app.addEventListener('input', e => {
  if (e.target.id === 'q') { F.q=e.target.value; updateSearchResults(); }
  if (e.target.closest && e.target.closest('[data-form=newev]')) { clearTimeout(window.__dt); window.__dt = setTimeout(saveDraft, 300); }
  if (e.target.name === 'desc' && $('#descCount')) $('#descCount').textContent = e.target.value.length + '/300';
  if (e.target.dataset && e.target.dataset.pf && PD) { if (e.target.name === 'handle') e.target.value = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''); PD[e.target.dataset.pf] = e.target.value; const w = $('#pfPrevWrap'); if (w) w.innerHTML = previewHTML(PD); if (e.target.name === 'bio') $('#bioCount').textContent = e.target.value.length + '/120'; }
  if (e.target.id === 'ckCode') { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); CK.code=e.target.value; $('#ckErr').textContent = ''; }
});
document.addEventListener('keydown', e => {
  const cfm=$('#cfm'), sheetDialog=$('#sheet'), dialog=cfm.classList.contains('open')?cfm:sheetDialog.classList.contains('open')?sheetDialog:null;
  if(e.key==='Escape'){if(cfm.classList.contains('open'))closeCfm();else if(sheetDialog.classList.contains('open'))closeSheet();return;}
  if(e.key==='Tab'&&dialog){const items=dialogFocusables(dialog);if(!items.length){e.preventDefault();dialog.focus();return;}const first=items[0],last=items[items.length-1];if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last.focus();}else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first.focus();}}
});
$('#cfm').addEventListener('click', e => { if (e.target.id === 'cfm') closeCfm(); });
['#photoIn', '#photoGal'].forEach(id => $(id).addEventListener('change', async e => { const f = e.target.files && e.target.files[0]; if (!f) return; try { CK.photo = await shrink(f); CK.code=$('#ckCode')?.value||CK.code||''; const sy = view.scrollTop; render(); view.scrollTop = sy; toast('foto na mão!', 'camera', 'agora é só digitar o código do pico.'); } catch (x) { toast('não rolou abrir essa imagem', 'x', 'tenta outra foto.'); } e.target.value = ''; }));
$('#resetSide').addEventListener('click', () => ACT.reset());
['#avGal', '#avCam'].forEach(id => $(id).addEventListener('change', async e => { const f = e.target.files && e.target.files[0]; if (!f) return; try { syncPD(); PD.photo = await squarePhoto(f); rerenderKeep(); toast('foto escolhida', 'camera', 'não esquece de salvar.'); } catch (x) { toast('Não consegui abrir essa imagem', 'x'); } e.target.value = ''; }));
$('#sideLogo').innerHTML = logo('intro');
function splash() {
  let ok = true; try { ok = !sessionStorage.getItem('ocupa-splash'); sessionStorage.setItem('ocupa-splash', '1'); } catch (x) {}
  if (!ok || reduced()) return;
  const d = document.createElement('div'); d.className = 'splash'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `${logo('intro')}<p>bora ocupar a cidade com arte.</p><div class="bar"><i></i></div>`; app.appendChild(d);
  setTimeout(() => d.classList.add('out'), 1900); setTimeout(() => d.remove(), 2400);
}

if (S.role === 'user' && !S.u) S.role = null;
if (S.role === 'org' && !S.o) S.role = null;
R = {r: home(), p: {}};
if (S.role === 'user' && S.u && !S.u.quiz) R = {r: 'quiz', p: {step: 0}};
if (S.u) migrateU(S.u);
S.users = S.users || {}; S.orgs = S.orgs || {};
if (S.u && S.u.email) S.users[S.u.email] = S.u;
S.users= S.users || {}; if (S.u && !S.u.id) S.u.id='user-'+slug(S.u.email||S.u.name); if (S.u?.email) S.users[S.u.email]=S.u;
if (S.o && S.o.email) { S.orgs[S.o.email] = S.o; if(S.role==='org') migrateOrganizerData(S.o); }
// migrar região antiga
const fixR = r => r === 'Matriz (Cent' + 'ro)' ? 'Centro' : r;
if (S.u) S.u.region = fixR(S.u.region); S.mine.forEach(e => e.r = fixR(e.r)); Object.values(S.ev).forEach(o => { if (o.r) o.r = fixR(o.r); });
S.draft=S.drafts?.[activeOrgId()] || S.draft || null; if (S.draft) { NEW = structuredClone(S.draft); NEW.r = fixR(NEW.r); }
// restaurar filtros, aba e tela
if (S.ui) {
  if (S.ui.F) F = Object.assign(F, S.ui.F); if (S.ui.RK) RK = Object.assign(RK, S.ui.RK);
  const r = S.ui.r, okUser = S.role === 'user' && !String(r).startsWith('org') && !['welcome', 'login', 'quiz'].includes(r), okOrg = S.role === 'org' && (String(r).startsWith('org') || ['access', 'event', 'group'].includes(r));
  if (V[r] && (okUser || okOrg) && !(S.role === 'user' && !S.u.quiz)) { R = {r, p: S.ui.p || {}}; if (r !== home()) stack = [{r: home(), p: {}}]; }
}
save();
migrateLegacyPhotos();
splash();
if (STORE === 'none') setTimeout(() => confirmBox('atenção: nada fica salvo aqui', 'este visualizador não deixa salvar. baixa o arquivo e abre no chrome ou edge pra tudo ficar guardado.', 'entendi'), 2500);
render(true);
}
