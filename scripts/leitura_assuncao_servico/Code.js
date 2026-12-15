const MODO_TESTE = true;
const ID_PLANILHA_CONTROLE = '18kLtJLfhy7jijao-VTz1t0lpkpYq00YyuPE_7yVefmA';
const ABA_EFETIVO = 'todo_efetivo';
const ABA_PLANTAO = MODO_TESTE ? 'Registro_Plantao_Teste' : 'Registro_Plantao';
const ABA_GUARNICAO = MODO_TESTE ? 'Guarnicao_Policial_Teste' : 'Guarnicao_Policial';
const ABA_RESUMO = MODO_TESTE ? 'Resumo_Diario_Teste' : 'Resumo Diario';
const ABA_OPERACOES = 'Config_Operacoes';
const EMAIL_ADMIN_AUTORIZADO = 'actiber@gmail.com';
const ID_PLANILHA_EVENTOS = '11dQ8aau9Wfqqg1z4iAYx98D-73AyqlLIWu66FBWD8fg';
const EMAIL_GOOGLE_GROUP_EVENTOS = '14cipm-geral@googlegroups.com';
const ABA_EVENTOS_OCORRENCIAS = 'Página1';
const ABA_EVENTOS_AUTORIZADOS = 'Autorizados';
const FUSO_HORARIO = 'America/Campo_Grande';
const POSTOS_SEM_VTR = ['CFP', 'Auxiliar do CFP', 'Rádio Operador'];

const CABECALHOS_PLANTAO = [
  'ID_Turno', 'Data_Servico', 'Hora_Assuncao', 'Fracao', 'Posto_Equipe', 'Regime',
  'VTR_Placa', 'VTR_Prefixo', 'KM_Inicial', 'Material_Carga', 'Obs_Assuncao',
  'CMT_ou_Titular', 'Motorista', 'Patrulheiro', 'Patrulheiro_2', 'Despachante', 'Telefone_Funcional',
  'KM_Final', 'KM_Rodado', 'Status_Turno', 'Carimbo_Registro'
];

const CABECALHOS_GUARNICAO = [
  'ID_Turno', 'Data_Servico', 'Fracao', 'VTR_Placa', 'Policial',
  'Funcao', 'Pontua_Equipe_VTR', 'Hora_Inicio', 'Hora_Fim'
];

const CABECALHOS_RESUMO = [
  'Data/Hora', 'Operações Vigentes', 'OPM', 'Viaturas', 'Efetivo',
  'Ocorrências Atendidas', 'Veículos Abordados', 'Pessoas Abordadas',
  'MPU Fiscalizadas', 'Rondas Escolares', 'Policiamento Indígena', 'Palestras e Cursos',
  'Sinistros de Trânsito', 'Veículos Removidos', 'Blitz Preventiva',
  'Bloqueio / Barreira', 'AITs', 'Veículos Recuperados', 'Veículos (Crime)',
  'Armas de Fogo', 'Pessoas à Delegacia', 'Menores Apreendidos',
  'Presos Flagrante/TCO', 'Mandados Cumpridos', 'Drogas Apreendidas',
  'Outras Apreensões', 'Quantidade de ROs', 'Descrição / Nº dos ROs', 'Observações',
  'ID_Resumo', 'ID_Turno', 'Data_Servico', 'Posto_Equipe', 'VTR_Placa',
  'Origem_Lancamento', 'STATUS_SISTEMA'
];

const CABECALHOS_OPERACOES = ['Nome', 'Data_Inicio', 'Data_Fim', 'Ativa'];
const OPERACOES_SEMENTE = [
  ['Op. Integrada Mulher Segura', '2026-09-01', '2027-01-01', true],
  ['Operação Boas Festas 2026', '2026-12-01', '2027-01-04', true]
];

const VERIF_CONFIG = {
  OPMS_PADRAO: ['Sede', '2° PEL Iguatemi', '3° PEL Japorã', '4° PEL Eldorado'],
  COR_FALTANTE: '#EA4335',
  COR_TEXTO_BRANCO: '#FFFFFF',
  COR_DIVERGENTE: '#FF9900',
  COR_TEXTO_PRETO: '#000000'
};

// Base oficial completa de contingência (77 Policiais)
const EFETIVO_OFICIAL_PADRAO = [
  {
    "nome": "1SGT ALEXANDER",
    "nomeGuerra": "ALEXANDER",
    "nomeCompleto": "ALEXANDER BATISTA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9294-8635"
  },
  {
    "nome": "1SGT DIAS",
    "nomeGuerra": "DIAS",
    "nomeCompleto": "CLAUDEMIR JOSE DIAS",
    "cidade": "JAPORA",
    "telefone": "(67) 8167-8237"
  },
  {
    "nome": "1SGT EDSON SILVA",
    "nomeGuerra": "EDSON SILVA",
    "nomeCompleto": "EDSON DA SILVA SANTOS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99281-4774"
  },
  {
    "nome": "1SGT LUCIANO",
    "nomeGuerra": "LUCIANO",
    "nomeCompleto": "LUCIANO DALCIR URBANSKI WAYHS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 9220-0738"
  },
  {
    "nome": "1SGT RAMALHO",
    "nomeGuerra": "RAMALHO",
    "nomeCompleto": "NATAL CESAR DE LIMA RAMALHO",
    "cidade": "JAPORA",
    "telefone": "(67) 9200-5312"
  },
  {
    "nome": "1TEN BENEDITO",
    "nomeGuerra": "BENEDITO",
    "nomeCompleto": "LUCAS BENEDITO DE OLIVEIRA DA SILVA",
    "cidade": "JAPORA",
    "telefone": "(67) 99112-2839"
  },
  {
    "nome": "2SGT APARECIDO",
    "nomeGuerra": "APARECIDO",
    "nomeCompleto": "APARECIDO FERREIRA DA SILVA",
    "cidade": "ELDORADO",
    "telefone": "(67) 99848-5300"
  },
  {
    "nome": "2SGT CARLOS",
    "nomeGuerra": "CARLOS",
    "nomeCompleto": "CARLOS DOS SANTOS",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99303-7229"
  },
  {
    "nome": "2SGT CARLOS SILVA",
    "nomeGuerra": "CARLOS SILVA",
    "nomeCompleto": "CARLOS DA SILVA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99687-4018"
  },
  {
    "nome": "2SGT LEAL",
    "nomeGuerra": "LEAL",
    "nomeCompleto": "MARCOS LEAL DA SILVA",
    "cidade": "PORTO MORUMBI",
    "telefone": "(67) 99601-5327"
  },
  {
    "nome": "2SGT MARCOS",
    "nomeGuerra": "MARCOS",
    "nomeCompleto": "MARCOS ROBERTO BIANCHINI",
    "cidade": "JAPORA",
    "telefone": "(67) 98218-1857"
  },
  {
    "nome": "2SGT OSVALDO",
    "nomeGuerra": "OSVALDO",
    "nomeCompleto": "OSVALDO COELHO NUNES",
    "cidade": "JAPORA",
    "telefone": "(67) 98128-5654"
  },
  {
    "nome": "2SGT PIETROBELLI",
    "nomeGuerra": "PIETROBELLI",
    "nomeCompleto": "GICYLAU PIETROBELLI",
    "cidade": "JAPORA",
    "telefone": "(67) 98140-1871"
  },
  {
    "nome": "2SGT VALE",
    "nomeGuerra": "VALE",
    "nomeCompleto": "ROBERTO CARLOS VALE",
    "cidade": "ELDORADO",
    "telefone": "(67) 99149-3063"
  },
  {
    "nome": "2TEN ALEX JHONNY",
    "nomeGuerra": "ALEX JHONNY",
    "nomeCompleto": "ALEX JHONNY DA SILVA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99137-4000"
  },
  {
    "nome": "3SGT AIRAN",
    "nomeGuerra": "AIRAN",
    "nomeCompleto": "AIRAN AMARAL RODRIGUES",
    "cidade": "ELDORADO",
    "telefone": "(67) 9219-0418"
  },
  {
    "nome": "3SGT EMERSON",
    "nomeGuerra": "EMERSON",
    "nomeCompleto": "ALESSANDRO EMERSON COELHO DOS SANTOS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99187-6896"
  },
  {
    "nome": "3SGT IVAN",
    "nomeGuerra": "IVAN",
    "nomeCompleto": "IVAN DOS SANTOS SOUZA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99213-0116"
  },
  {
    "nome": "3SGT MACIEL",
    "nomeGuerra": "MACIEL",
    "nomeCompleto": "WELVIS PEREIRA MACIEL",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99343-8786"
  },
  {
    "nome": "3SGT MAKOTO",
    "nomeGuerra": "MAKOTO",
    "nomeCompleto": "MARIO JUNIOR MAKOTO SATO",
    "cidade": "MUNDO NOVO",
    "telefone": "(44) 9143-4856"
  },
  {
    "nome": "3SGT PAULO MARCOS",
    "nomeGuerra": "PAULO MARCOS",
    "nomeCompleto": "PAULO MARCOS ROSA DOS SANTOS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 9627-5100"
  },
  {
    "nome": "3SGT SAMUEL",
    "nomeGuerra": "SAMUEL",
    "nomeCompleto": "SAMUEL PEREIRA",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99601-5327"
  },
  {
    "nome": "3SGT VALDECIR",
    "nomeGuerra": "VALDECIR",
    "nomeCompleto": "VALDECIR PINHEIRO ALVES",
    "cidade": "ELDORADO",
    "telefone": "(44) 9829-4535"
  },
  {
    "nome": "3SGT VIDIGAL",
    "nomeGuerra": "VIDIGAL",
    "nomeCompleto": "ALESSANDRO VIDIGAL DOS SANTOS",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9286-7933"
  },
  {
    "nome": "CAP FELIZOLA",
    "nomeGuerra": "FELIZOLA",
    "nomeCompleto": "WILSON BARBOSA FELIZOLA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99896-2540"
  },
  {
    "nome": "CAP NEURI",
    "nomeGuerra": "NEURI",
    "nomeCompleto": "NEURI LUIZ ROSENI",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99120-7582"
  },
  {
    "nome": "CB BELMIRO",
    "nomeGuerra": "BELMIRO",
    "nomeCompleto": "REGINALDO BELMIRO MENDES",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 8114-4715"
  },
  {
    "nome": "CB BORGES",
    "nomeGuerra": "BORGES",
    "nomeCompleto": "JHONATAN CARLOS CARNEIRO BORGES",
    "cidade": "IGUATEMI",
    "telefone": "(67) 9632-8188"
  },
  {
    "nome": "CB CANDIDO",
    "nomeGuerra": "CANDIDO",
    "nomeCompleto": "DENIS CANDIDO DE OLIVEIRA",
    "cidade": "ELDORADO",
    "telefone": "(67) 8403-4480"
  },
  {
    "nome": "CB CARINA",
    "nomeGuerra": "CARINA",
    "nomeCompleto": "CARINA MAYARA CESARE",
    "cidade": "ELDORADO",
    "telefone": "(67) 99281-6966"
  },
  {
    "nome": "CB CARVALHO",
    "nomeGuerra": "CARVALHO",
    "nomeCompleto": "GEBERSON BONIFACIO DE CARVALHO",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99625-4621"
  },
  {
    "nome": "CB CASSIO",
    "nomeGuerra": "CASSIO",
    "nomeCompleto": "BRUNO CASSIO PINHEIRO DOS SANTOS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99950-2181"
  },
  {
    "nome": "CB CASTILHO",
    "nomeGuerra": "CASTILHO",
    "nomeCompleto": "CARLOS HENRIQUE CASTILHO DE LIMA MEDEIROS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99335-9214"
  },
  {
    "nome": "CB CLAUDIO LOPES",
    "nomeGuerra": "CLAUDIO LOPES",
    "nomeCompleto": "CLAUDIO DE SOUZA LOPES",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9238-3799"
  },
  {
    "nome": "CB DAYANE",
    "nomeGuerra": "DAYANE",
    "nomeCompleto": "DAYANE MADEIRA FONTES",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9630-7747"
  },
  {
    "nome": "CB DE SOUZA",
    "nomeGuerra": "DE SOUZA",
    "nomeCompleto": "LEANDRO DE SOUZA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99121-4808"
  },
  {
    "nome": "CB DENYS",
    "nomeGuerra": "DENYS",
    "nomeCompleto": "DENYS RAFAEL FRANCISCO PHELIPPE HAVEROTH",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99196-3884"
  },
  {
    "nome": "CB E MARTINS",
    "nomeGuerra": "E MARTINS",
    "nomeCompleto": "EDUARDO BACHEGA MARTINS",
    "cidade": "MUNDO NOVO",
    "telefone": "(44) 99842-7083"
  },
  {
    "nome": "CB EDGAR",
    "nomeGuerra": "EDGAR",
    "nomeCompleto": "EDGAR BACHEGA MARTINS",
    "cidade": "ELDORADO",
    "telefone": "(44) 99828-6576"
  },
  {
    "nome": "CB EMERSON",
    "nomeGuerra": "EMERSON",
    "nomeCompleto": "EMERSON ROMARIO SENE PORTEIRO",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99257-1239"
  },
  {
    "nome": "CB FERNANDO",
    "nomeGuerra": "FERNANDO",
    "nomeCompleto": "NIJEUDO FERNANDO ACOSTA DA SILVA",
    "cidade": "IGUATEMI",
    "telefone": "(67) 97400-7458"
  },
  {
    "nome": "CB MAICON",
    "nomeGuerra": "MAICON",
    "nomeCompleto": "MAICON BATISTA SILVA",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99618-2125"
  },
  {
    "nome": "CB NATALICIO",
    "nomeGuerra": "NATALICIO",
    "nomeCompleto": "EDERSON NATALICIO MARSCHNER",
    "cidade": "MUNDO NOVO",
    "telefone": "(45) 93300-5837"
  },
  {
    "nome": "CB NOVAES",
    "nomeGuerra": "NOVAES",
    "nomeCompleto": "JEFFERSON NOVAES DA SILVA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99104-9582"
  },
  {
    "nome": "CB PEREIRA",
    "nomeGuerra": "PEREIRA",
    "nomeCompleto": "LEANDRO PAVAO PEREIRA DIAS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99155-0791"
  },
  {
    "nome": "CB UELTON",
    "nomeGuerra": "UELTON",
    "nomeCompleto": "UELTON FRANCA OLIVEIRA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99866-8343"
  },
  {
    "nome": "CB WILLIAN",
    "nomeGuerra": "WILLIAN",
    "nomeCompleto": "WILLIAN MORIS BACCIN",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99161-1688"
  },
  {
    "nome": "MAJ CAMARGO",
    "nomeGuerra": "CAMARGO",
    "nomeCompleto": "GESSÉ CAMARGO JÚNIOR",
    "cidade": "CPA 4",
    "telefone": "(67) 98473-2035"
  },
  {
    "nome": "MAJOR PECHEFIST",
    "nomeGuerra": "PECHEFIST",
    "nomeCompleto": "ADRIANO PECHEFIST",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99343-1853"
  },
  {
    "nome": "SD ADRIANO",
    "nomeGuerra": "ADRIANO",
    "nomeCompleto": "ADRIANO GONÇALVES LEITE",
    "cidade": "ELDORADO",
    "telefone": "(44) 8837-0729"
  },
  {
    "nome": "SD ALISSON",
    "nomeGuerra": "ALISSON",
    "nomeCompleto": "ALISSON FERNANDO DOS SANTOS",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99113-0188"
  },
  {
    "nome": "SD ALMEIDA",
    "nomeGuerra": "ALMEIDA",
    "nomeCompleto": "BRUNO DOS SANTOS ALMEIDA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99171-6666"
  },
  {
    "nome": "SD BRUNO",
    "nomeGuerra": "BRUNO",
    "nomeCompleto": "BRUNO DA SILVA MACHADO",
    "cidade": "ELDORADO",
    "telefone": "(67) 9824-8774"
  },
  {
    "nome": "SD D BRITO",
    "nomeGuerra": "D BRITO",
    "nomeCompleto": "DOUGLAS BRITO DE OLIVEIRA",
    "cidade": "ELDORADO",
    "telefone": "(67) 99921-3262"
  },
  {
    "nome": "SD DIAS",
    "nomeGuerra": "DIAS",
    "nomeCompleto": "WILLIAN COSTA DIAS",
    "cidade": "IGUATEMI",
    "telefone": "(67) 99636-7840"
  },
  {
    "nome": "SD EDLENE",
    "nomeGuerra": "EDLENE",
    "nomeCompleto": "EDLENE DE SOUZA HAVEROTH",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99234-6493"
  },
  {
    "nome": "SD EDUARDO",
    "nomeGuerra": "EDUARDO",
    "nomeCompleto": "EDUARDO DE SOUZA LOPES",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99943-5562"
  },
  {
    "nome": "SD FLAVIO",
    "nomeGuerra": "FLAVIO",
    "nomeCompleto": "FLAVIO ALVES RIBEIRO",
    "cidade": "IGUATEMI",
    "telefone": "(67) 98130-7971"
  },
  {
    "nome": "SD HELLEN",
    "nomeGuerra": "HELLEN",
    "nomeCompleto": "HELLEN LORRAINE ROCHA FRANÇA",
    "cidade": "ELDORADO",
    "telefone": "(67) 99618-0446"
  },
  {
    "nome": "SD JOAO REIS",
    "nomeGuerra": "JOAO REIS",
    "nomeCompleto": "JOAO VICTOR RAMALHO REIS",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9257-3425"
  },
  {
    "nome": "SD LEANDRO",
    "nomeGuerra": "LEANDRO",
    "nomeCompleto": "LEANDRO BRUNO DA SILVA DOS SANTOS",
    "cidade": "ELDORADO",
    "telefone": "(44) 8860-0642"
  },
  {
    "nome": "SD M.MEDEIROS",
    "nomeGuerra": "M.MEDEIROS",
    "nomeCompleto": "MURILO HENRIQUE MEDEIROS ROSA",
    "cidade": "PORTO MORUMBI",
    "telefone": "(67) 98475-1953"
  },
  {
    "nome": "SD MATTHEUS",
    "nomeGuerra": "MATTHEUS",
    "nomeCompleto": "MATTHEUS ROCHA LEITE",
    "cidade": "ELDORADO",
    "telefone": "(67) 8433-7747"
  },
  {
    "nome": "SD MONTANINI",
    "nomeGuerra": "MONTANINI",
    "nomeCompleto": "VINICIUS MUNIZ MONTANINI",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99862-2674"
  },
  {
    "nome": "SD MORAES NETO",
    "nomeGuerra": "MORAES NETO",
    "nomeCompleto": "ELISEO BRITES DE MORAES NETO",
    "cidade": "IGUATEMI",
    "telefone": "(45) 99851-5329"
  },
  {
    "nome": "SD SULIANO",
    "nomeGuerra": "SULIANO",
    "nomeCompleto": "VANDER LUIS SULIANO DOS SANTOS",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 98207-1380"
  },
  {
    "nome": "SD TALITA",
    "nomeGuerra": "TALITA",
    "nomeCompleto": "TALITA CARLA NORBERTO",
    "cidade": "ELDORADO",
    "telefone": "(44) 98803-8331"
  },
  {
    "nome": "SD TIBER",
    "nomeGuerra": "TIBER",
    "nomeCompleto": "ANTONIO CARLOS TIBER",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 98100-2902"
  },
  {
    "nome": "SD ZART",
    "nomeGuerra": "ZART",
    "nomeCompleto": "CRISTYANN ADRIANO ZART",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99941-0251"
  },
  {
    "nome": "ST ANDRE",
    "nomeGuerra": "ANDRE",
    "nomeCompleto": "LUCIMAR ALMEIDA ANDRE",
    "cidade": "JAPORA",
    "telefone": "(67) 9299-0266"
  },
  {
    "nome": "ST CLAUDIO",
    "nomeGuerra": "CLAUDIO",
    "nomeCompleto": "CLAUDIO JAIR GUCKERT",
    "cidade": "IGUATEMI",
    "telefone": "(67) 9878-4513"
  },
  {
    "nome": "ST CLAUDIO",
    "nomeGuerra": "CLAUDIO",
    "nomeCompleto": "CLAUDIO JODIVAN CAVALCANTE",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99228-0417"
  },
  {
    "nome": "ST DE SOUZA",
    "nomeGuerra": "DE SOUZA",
    "nomeCompleto": "REGINALDO PEREIRA DE SOUZA",
    "cidade": "ELDORADO",
    "telefone": "(67) 99846-5607"
  },
  {
    "nome": "ST GIMENES",
    "nomeGuerra": "GIMENES",
    "nomeCompleto": "EDSON GIMENES",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 99281-4774"
  },
  {
    "nome": "ST NILSON",
    "nomeGuerra": "NILSON",
    "nomeCompleto": "NILSON OTAVIANO DA SILVA",
    "cidade": "MUNDO NOVO",
    "telefone": "(67) 9278-6960"
  },
  {
    "nome": "ST OLIVEIRA",
    "nomeGuerra": "OLIVEIRA",
    "nomeCompleto": "ANTONIO DE OLIVEIRA",
    "cidade": "ELDORADO",
    "telefone": "(67) 99946-7840"
  }
];

function doGet(e) {
  if (e && e.parameter && e.parameter.acao === 'getDadosIniciais') {
    return jsonResponse_(getDadosIniciais());
  }

  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('14ª CIPM - Assunção e Resumo Diário')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  try {
    let body = {};
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    const acao = String((body && body.acao) || (e && e.parameter && e.parameter.acao) || '').trim();

    if (acao === 'getDadosIniciais') {
      return jsonResponse_(getDadosIniciais());
    }
    if (acao === 'salvarAssuncao') {
      return jsonResponse_(salvarAssuncao(body));
    }
    if (acao === 'salvarResumoDiario') {
      return jsonResponse_(salvarResumoDiario(body));
    }
    if (acao === 'getOcorrencias') {
      return jsonResponse_(handleGetOcorrenciasEventos_(body && body.idToken));
    }

    // Fallback legado estrito: apenas quando acao não foi informada e body.equipes é array
    if (!acao && body && Array.isArray(body.equipes)) {
      return jsonResponse_(salvarAssuncao(body));
    }

    const acoesAdmin = [
      'getAdminDados',
      'verificarEDeduplicarAdm',
      'editarResumo',
      'excluirResumo',
      'salvarEscalaRapidaAdm',
      'remanejarPolicial',
      'salvarOperacoes'
    ];

    if (acoesAdmin.indexOf(acao) !== -1) {
      const auth = validarAdminFirebaseToken_(body && body.idToken);
      if (!auth.autorizado) {
        return jsonResponse_({ sucesso: false, naoAutorizado: true, erro: auth.erro });
      }
      if (acao === 'getAdminDados') return jsonResponse_(getAdminDados_(body));
      if (acao === 'verificarEDeduplicarAdm') return jsonResponse_(verificarEDeduplicarAdm_(body));
      if (acao === 'editarResumo') return jsonResponse_(editarResumo_(body));
      if (acao === 'excluirResumo') return jsonResponse_(excluirResumo_(body));
      if (acao === 'salvarEscalaRapidaAdm') return jsonResponse_(salvarEscalaRapidaAdm_(body));
      if (acao === 'remanejarPolicial') return jsonResponse_(remanejarPolicial_(body));
      if (acao === 'salvarOperacoes') return jsonResponse_(salvarOperacoes_(body));
    }

    return jsonResponse_({ sucesso: false, erro: 'Ação não reconhecida: ' + (acao || '(vazia)') });
  } catch (err) {
    return jsonResponse_({ sucesso: false, erro: err && err.message ? err.message : String(err) });
  }
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Configura uma única vez a FIREBASE_WEB_API_KEY via ScriptProperties.
 */
function configurarFirebaseWebApiKey(apiKey) {
  const chave = String(apiKey || '').trim();
  if (!chave) throw new Error('Informe uma API Key válida.');
  PropertiesService.getScriptProperties().setProperty('FIREBASE_WEB_API_KEY', chave);
  return { sucesso: true };
}

/**
 * Função pública (sem underline) para executar uma única vez no Editor do Apps Script
 * logado na conta implantadora (14cipmms@gmail.com):
 * dispara os consentimentos de UrlFetchApp, Planilhas e Google Groups e grava FIREBASE_WEB_API_KEY.
 */
function autorizarConexaoFirebase() {
  if (typeof ScriptApp !== 'undefined' && typeof ScriptApp.requireAllScopes === 'function') {
    ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);
  }
  const cfg = obterFirebaseWebApiKey_();
  if (!cfg.apiKey) {
    throw new Error(cfg.erro || 'Não foi possível obter FIREBASE_WEB_API_KEY.');
  }
  const ping = UrlFetchApp.fetch('https://zerog.com.br/__/firebase/init.json', { muteHttpExceptions: true });
  if (ping.getResponseCode() !== 200) {
    throw new Error('Falha ao validar conexão externa com zerog.com.br (HTTP ' + ping.getResponseCode() + ').');
  }
  const nomeControle = SpreadsheetApp.openById(ID_PLANILHA_CONTROLE).getName();
  const nomeEventos = SpreadsheetApp.openById(ID_PLANILHA_EVENTOS).getName();
  let statusGrupo = 'não localizado';
  try {
    const grp = GroupsApp.getGroupByEmail(EMAIL_GOOGLE_GROUP_EVENTOS);
    statusGrupo = grp ? 'acessível' : 'retornou nulo';
  } catch (errGrp) {
    statusGrupo = 'erro: ' + (errGrp && errGrp.message ? errGrp.message : String(errGrp));
  }
  Logger.log('Autorização concluída! UrlFetchApp=OK | Controle="' + nomeControle + '" | Eventos="' + nomeEventos + '" | Grupo (' + EMAIL_GOOGLE_GROUP_EVENTOS + ')=' + statusGrupo);
  return { sucesso: true, controle: nomeControle, eventos: nomeEventos, grupo: statusGrupo };
}

/**
 * Obtém FIREBASE_WEB_API_KEY de ScriptProperties ou faz auto-bootstrap a partir de zerog.com.br/__/firebase/init.json (fail-closed).
 */
function obterFirebaseWebApiKey_() {
  const props = PropertiesService.getScriptProperties();
  const apiKey = String(props.getProperty('FIREBASE_WEB_API_KEY') || '').trim();
  if (apiKey) return { apiKey: apiKey, erro: '' };

  const urls = ['https://zerog.com.br/__/firebase/init.json', 'https://zerog-hub.web.app/__/firebase/init.json'];
  let ultimoErro = 'Configuração de autenticação (FIREBASE_WEB_API_KEY) ausente no servidor.';
  for (let i = 0; i < urls.length; i++) {
    try {
      const resp = UrlFetchApp.fetch(urls[i], { muteHttpExceptions: true });
      const code = resp.getResponseCode();
      if (code === 200) {
        const json = JSON.parse(resp.getContentText() || '{}');
        const key = String(json.apiKey || '').trim();
        if (json.projectId === 'portal-zerog' && key.indexOf('AIza') === 0) {
          props.setProperty('FIREBASE_WEB_API_KEY', key);
          return { apiKey: key, erro: '' };
        }
        ultimoErro = 'init.json inválido em ' + urls[i];
      } else {
        ultimoErro = 'HTTP ' + code + ' ao consultar init.json';
      }
    } catch (e) {
      const msg = e && e.message ? e.message : String(e);
      if (msg.indexOf('permissions') !== -1 || msg.indexOf('external_request') !== -1) {
        ultimoErro = 'Permissão UrlFetchApp (script.external_request) não autorizada no Apps Script.';
      } else {
        ultimoErro = 'Erro ao inicializar FIREBASE_WEB_API_KEY: ' + msg;
      }
    }
  }
  return { apiKey: '', erro: ultimoErro };
}

/**
 * Validação fail-closed de Firebase ID Token via Identity Toolkit accounts:lookup (compartilhada /adm e /eventos).
 */
function validarFirebaseTokenGeral_(idToken) {
  const cfg = obterFirebaseWebApiKey_();
  const apiKey = cfg.apiKey;
  if (!apiKey) {
    return { valido: false, erro: cfg.erro || 'Configuração de autenticação (FIREBASE_WEB_API_KEY) ausente no servidor.' };
  }

  const token = String(idToken || '').trim();
  if (!token) {
    return { valido: false, erro: 'Token de autenticação não enviado.' };
  }

  const partes = token.split('.');
  if (partes.length !== 3) {
    return { valido: false, erro: 'Token JWT inválido.' };
  }

  let exp = 0;
  try {
    const payloadBytes = Utilities.base64DecodeWebSafe(partes[1]);
    const payloadJson = Utilities.newBlob(payloadBytes).getDataAsString('UTF-8');
    const payload = JSON.parse(payloadJson);
    exp = Number(payload && payload.exp) || 0;
  } catch (e) {
    return { valido: false, erro: 'Token JWT malformado.' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (exp > 0 && exp <= nowSec) {
    return { valido: false, erro: 'Sessão expirada. Faça login novamente.' };
  }

  const ttlCache = exp > 0 ? Math.min(300, Math.max(0, exp - nowSec - 5)) : 60;
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token);
  const hashHex = digest.map(function (b) {
    const v = b < 0 ? b + 256 : b;
    return ('0' + v.toString(16)).slice(-2);
  }).join('');
  const cacheKey = 'FB_AUTH_' + hashHex;
  const cache = CacheService.getScriptCache();

  if (ttlCache > 0) {
    const emailCache = String(cache.get(cacheKey) || '').trim().toLowerCase();
    if (emailCache) {
      return { valido: true, email: emailCache };
    }
  }

  try {
    const url = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(apiKey);
    const resp = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify({ idToken: token }),
      muteHttpExceptions: true
    });

    if (resp.getResponseCode() !== 200) {
      return { valido: false, erro: 'Sessão Google inválida ou expirada.' };
    }

    const json = JSON.parse(resp.getContentText() || '{}');
    const user = (json.users && json.users[0]) ? json.users[0] : null;
    if (!user || user.emailVerified !== true || !user.email) {
      return { valido: false, erro: 'Conta Google não verificada.' };
    }

    const email = String(user.email).trim().toLowerCase();
    if (ttlCache > 0) {
      cache.put(cacheKey, email, ttlCache);
    }
    return { valido: true, email: email };
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    if (msg.indexOf('permissions') !== -1 || msg.indexOf('external_request') !== -1) {
      return { valido: false, erro: 'Permissão UrlFetchApp (script.external_request) não autorizada na conta implantadora do Apps Script (14cipmms@gmail.com).' };
    }
    return { valido: false, erro: 'Falha ao validar sessão Google no servidor.' };
  }
}

/**
 * Validação fail-closed do Firebase ID Token restrita ao administrador autorizado (/adm).
 */
function validarAdminFirebaseToken_(idToken) {
  const res = validarFirebaseTokenGeral_(idToken);
  if (!res.valido) {
    return { autorizado: false, erro: res.erro };
  }
  if (res.email !== EMAIL_ADMIN_AUTORIZADO) {
    return { autorizado: false, erro: 'Acesso negado ao painel administrativo.' };
  }
  return { autorizado: true, email: res.email };
}

/**
 * Verifica permissão de leitura para /eventos no Google Group da 14ª CIPM ou na aba Autorizados da planilha Registros Cartão Programa.
 */
function verificarAutorizacaoEventos_(email) {
  const emailNorm = String(email || '').trim().toLowerCase();
  if (!emailNorm) return { autorizado: false, motivo: 'E-mail não fornecido.' };

  let erroPermissaoGrupo = '';
  try {
    if (EMAIL_GOOGLE_GROUP_EVENTOS) {
      const grupo = GroupsApp.getGroupByEmail(EMAIL_GOOGLE_GROUP_EVENTOS);
      if (grupo && grupo.hasUser(emailNorm)) {
        return { autorizado: true, origem: 'Google Group (' + EMAIL_GOOGLE_GROUP_EVENTOS + ')' };
      }
    }
  } catch (err) {
    const msg = err && err.message ? err.message : String(err);
    if (msg.indexOf('permissions') !== -1 || msg.indexOf('groups') !== -1) {
      erroPermissaoGrupo = 'Permissão Google Groups não autorizada na conta implantadora do Apps Script (14cipmms@gmail.com).';
    }
  }

  try {
    const ss = SpreadsheetApp.openById(ID_PLANILHA_EVENTOS);
    const aba = ss.getSheetByName(ABA_EVENTOS_AUTORIZADOS);
    if (aba) {
      const ultimaLinha = aba.getLastRow();
      const ultimaColuna = aba.getLastColumn();
      if (ultimaLinha >= 1 && ultimaColuna >= 1) {
        const matriz = aba.getRange(1, 1, ultimaLinha, ultimaColuna).getValues();
        for (let r = 0; r < matriz.length; r++) {
          for (let c = 0; c < matriz[r].length; c++) {
            const celula = matriz[r][c] ? matriz[r][c].toString().trim().toLowerCase() : '';
            if (celula === emailNorm || (celula.indexOf(emailNorm) !== -1 && emailNorm.indexOf('@') !== -1)) {
              return { autorizado: true, origem: 'Aba Autorizados da Planilha' };
            }
          }
        }
      }
    }
  } catch (errSheet) {}

  if (erroPermissaoGrupo) {
    return { autorizado: false, erroConfiguracao: erroPermissaoGrupo };
  }
  return { autorizado: false, motivo: 'E-mail não encontrado no Google Group nem na aba Autorizados.' };
}

/**
 * Lê ocorrências / SS da aba Página1 da planilha Registros Cartão Programa (somente leitura).
 */
function obterOcorrenciasEventos_() {
  try {
    const ss = SpreadsheetApp.openById(ID_PLANILHA_EVENTOS);
    const aba = ss.getSheetByName(ABA_EVENTOS_OCORRENCIAS);
    if (!aba) {
      return { erro: "Aba '" + ABA_EVENTOS_OCORRENCIAS + "' não encontrada." };
    }
    const ultimaLinha = aba.getLastRow();
    if (ultimaLinha < 2) {
      return { ocorrencias: [] };
    }
    const dados = aba.getRange(2, 1, ultimaLinha - 1, 5).getDisplayValues();
    const lista = [];
    for (let i = 0; i < dados.length; i++) {
      const dataStr = dados[i][0] ? dados[i][0].trim() : '';
      const horaStr = dados[i][1] ? dados[i][1].trim() : '';
      const mensagemStr = dados[i][2] ? dados[i][2].trim() : '';
      const arquivoStr = dados[i][3] ? dados[i][3].trim() : '';
      const atividadeStr = dados[i][4] ? dados[i][4].trim() : '';
      if (!dataStr && !horaStr && !mensagemStr && !atividadeStr) continue;
      lista.push({
        data: dataStr,
        hora: horaStr,
        mensagem: mensagemStr,
        arquivo: arquivoStr,
        atividade: atividadeStr
      });
    }
    return { ocorrencias: lista };
  } catch (e) {
    return { erro: 'Erro ao ler planilha de Eventos: ' + (e && e.message ? e.message : String(e)) };
  }
}

/**
 * Endpoint fail-closed acao=getOcorrencias para zerog.com.br/eventos.
 */
function handleGetOcorrenciasEventos_(idToken) {
  const auth = validarFirebaseTokenGeral_(idToken);
  if (!auth.valido) {
    return {
      erro: auth.erro || 'Acesso restrito. Faça login com sua conta Google autorizada.',
      requerLogin: true
    };
  }
  const checagem = verificarAutorizacaoEventos_(auth.email);
  if (checagem.erroConfiguracao) {
    return { erro: checagem.erroConfiguracao };
  }
  if (!checagem.autorizado) {
    return {
      erro: 'Acesso não autorizado para o e-mail: ' + auth.email + '. Seu e-mail não consta no grupo da 14ª CIPM nem na aba Autorizados da planilha.',
      naoAutorizado: true,
      email: auth.email,
      detalhes: checagem.motivo
    };
  }
  const dados = obterOcorrenciasEventos_();
  if (!dados.erro) {
    dados.usuario = auth.email;
    dados.origemAuth = checagem.origem;
  }
  return dados;
}

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('14ª CIPM')
      .addItem('🔍 Verificar Seleção (Resumos Diários)', 'processarLancamentosSelecionados')
      .addItem('🔄 Padronizar Frações (Sede, 2° PEL...)', 'padronizarFracoesMenu')
      .addToUi();
  } catch (e) {}
}

function padronizarFracoesMenu() {
  const res = padronizarFracoesPlanilha();
  SpreadsheetApp.getUi().alert(
    'Padronização de Frações Concluída!\n\n' +
    'Plantões atualizados: ' + res.plantaoAlterados + '\n' +
    'Guarnições atualizadas: ' + res.guarnicaoAlterados + '\n\n' +
    'Padrão: Sede, 2° PEL Iguatemi, 3° PEL Japorã, 4° PEL Eldorado, Morumbi.'
  );
}

function padronizarFracoesPlanilha() {
  const ss = obterPlanilha_();
  const mapa = {
    'SEDE / MUNDO NOVO': 'Sede',
    'SEDE – MUNDO NOVO': 'Sede',
    'SEDE - MUNDO NOVO': 'Sede',
    'SEDE': 'Sede',
    '2º PEL / IGUATEMI': '2° PEL Iguatemi',
    '2º PEL – IGUATEMI': '2° PEL Iguatemi',
    '2º PEL - IGUATEMI': '2° PEL Iguatemi',
    '2° PEL / IGUATEMI': '2° PEL Iguatemi',
    '3º PEL / JAPORÃ': '3° PEL Japorã',
    '3º PEL – JAPORÃ': '3° PEL Japorã',
    '3º PEL - JAPORÃ': '3° PEL Japorã',
    '3° PEL / JAPORÃ': '3° PEL Japorã',
    '4º PEL / ELDORADO': '4° PEL Eldorado',
    '4º PEL – ELDORADO': '4° PEL Eldorado',
    '4º PEL - ELDORADO': '4° PEL Eldorado',
    '4° PEL / ELDORADO': '4° PEL Eldorado',
    'GPM / PORTO MORUMBI': 'Morumbi',
    'GPM – PORTO MORUMBI': 'Morumbi',
    'PORTO MORUMBI': 'Morumbi'
  };

  function padronizarAba(nomeAba, nomesColunaFracao) {
    const sheet = ss.getSheetByName(nomeAba);
    if (!sheet || sheet.getLastRow() < 2) return 0;
    const hMap = mapearCabecalhos_(sheet);
    const colIdx = resolverIndiceColuna_(hMap, nomesColunaFracao);
    if (colIdx < 0) return 0;

    const range = sheet.getRange(2, colIdx + 1, sheet.getLastRow() - 1, 1);
    const valores = range.getValues();
    let alterados = 0;
    for (let i = 0; i < valores.length; i++) {
      const v = String(valores[i][0] || '').trim();
      if (mapa[v]) {
        valores[i][0] = mapa[v];
        alterados++;
      }
    }
    if (alterados > 0) range.setValues(valores);
    return alterados;
  }

  const alteradosP = padronizarAba(ABA_PLANTAO, ['Fracao']);
  const alteradosG = padronizarAba(ABA_GUARNICAO, ['Fracao']);

  return { sucesso: true, plantaoAlterados: alteradosP, guarnicaoAlterados: alteradosG };
}

function obterPlanilha_() {
  try {
    const ativa = SpreadsheetApp.getActiveSpreadsheet();
    if (ativa && ativa.getId() === ID_PLANILHA_CONTROLE) return ativa;
  } catch (e) {}
  return SpreadsheetApp.openById(ID_PLANILHA_CONTROLE);
}

function normalizarPlaca_(placa) {
  return String(placa || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function normalizarChaveHeader_(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function mapearCabecalhos_(sheetOrRow) {
  let row = [];
  if (Array.isArray(sheetOrRow)) {
    row = sheetOrRow;
  } else if (sheetOrRow && sheetOrRow.getLastColumn) {
    const lastCol = sheetOrRow.getLastColumn();
    if (lastCol > 0 && sheetOrRow.getLastRow() > 0) {
      row = sheetOrRow.getRange(1, 1, 1, lastCol).getValues()[0];
    }
  }
  const byExact = {};
  const byNorm = {};
  for (let c = 0; c < row.length; c++) {
    const raw = String(row[c] || '').trim();
    if (!raw) continue;
    if (byExact[raw] === undefined) byExact[raw] = c;
    const norm = normalizarChaveHeader_(raw);
    if (norm && byNorm[norm] === undefined) byNorm[norm] = c;
  }
  return { byExact: byExact, byNorm: byNorm, length: row.length };
}

function resolverIndiceColuna_(headerMap, nomesPossiveis) {
  const lista = Array.isArray(nomesPossiveis) ? nomesPossiveis : [nomesPossiveis];
  for (let i = 0; i < lista.length; i++) {
    const nome = lista[i];
    if (headerMap.byExact[nome] !== undefined) return headerMap.byExact[nome];
    const norm = normalizarChaveHeader_(nome);
    if (norm && headerMap.byNorm[norm] !== undefined) return headerMap.byNorm[norm];
  }
  return -1;
}

function obterValorCol_(row, headerMap, nomesPossiveis) {
  const idx = resolverIndiceColuna_(headerMap, nomesPossiveis);
  if (idx < 0 || idx >= row.length) return '';
  return row[idx];
}

function garantirCabecalhos_(sheet, cabecalhosEsperados) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(cabecalhosEsperados);
    return mapearCabecalhos_(cabecalhosEsperados);
  }
  const atualMap = mapearCabecalhos_(sheet);
  const faltantes = [];
  cabecalhosEsperados.forEach(function (colName) {
    if (resolverIndiceColuna_(atualMap, colName) < 0) {
      faltantes.push(colName);
    }
  });
  if (faltantes.length > 0) {
    const startCol = Math.max(sheet.getLastColumn(), atualMap.length) + 1;
    sheet.getRange(1, startCol, 1, faltantes.length).setValues([faltantes]);
  }
  return mapearCabecalhos_(sheet);
}

function construirLinhaPorCabecalho_(headerMap, mapaValores) {
  const width = Math.max(headerMap.length, 1);
  const arr = new Array(width).fill('');
  Object.keys(mapaValores).forEach(function (chave) {
    const idx = resolverIndiceColuna_(headerMap, chave);
    if (idx >= 0) {
      arr[idx] = mapaValores[chave];
    }
  });
  return arr;
}

function atualizarCamposNaLinha_(sheet, rowNum, headerMap, mapaValores) {
  const chaves = Object.keys(mapaValores);
  chaves.forEach(function (chave) {
    const idx = resolverIndiceColuna_(headerMap, chave);
    if (idx >= 0) {
      sheet.getRange(rowNum, idx + 1).setValue(mapaValores[chave]);
    }
  });
}

function getDadosIniciais() {
  try {
    const ss = obterPlanilha_();
    const efetivo = listarEfetivo_(ss);
    const dadosPlantao = obterDadosPlantao_(ss);
    const operacoesLista = obterOperacoesVigentes_(ss);
    return {
      sucesso: true,
      modoTeste: MODO_TESTE,
      efetivo: (efetivo && efetivo.length >= 10) ? efetivo : EFETIVO_OFICIAL_PADRAO,
      turnosAbertos: dadosPlantao.turnosAbertos || [],
      kmPorVtr: dadosPlantao.kmPorVtr || {},
      equipesPorCmt: dadosPlantao.equipesPorCmt || {},
      operacoesLista: operacoesLista
    };
  } catch (err) {
    Logger.log('Erro em getDadosIniciais: ' + err.toString());
    return {
      sucesso: false,
      modoTeste: MODO_TESTE,
      erro: err.toString(),
      efetivo: EFETIVO_OFICIAL_PADRAO,
      turnosAbertos: [],
      kmPorVtr: {},
      equipesPorCmt: {},
      operacoesLista: []
    };
  }
}

function formatarTelefone_(tel) {
  if (tel === null || tel === undefined || tel === '') return '';
  const str = (typeof tel === 'number') ? tel.toFixed(0) : String(tel).trim();
  const limpo = str.replace(/\D/g, '');
  if (limpo.length === 11) {
    return '(' + limpo.slice(0, 2) + ') ' + limpo.slice(2, 7) + '-' + limpo.slice(7);
  } else if (limpo.length === 10) {
    return '(' + limpo.slice(0, 2) + ') ' + limpo.slice(2, 6) + '-' + limpo.slice(6);
  }
  return str;
}

function normalizarPrefixoVtr_(val, displayVal) {
  const disp = String(displayVal || '').trim();
  if (/^\d{2}\.\d{3,5}$/.test(disp)) return disp;
  if (val instanceof Date && !isNaN(val.getTime())) {
    const strBr = (typeof Utilities !== 'undefined' && Utilities.formatDate)
      ? Utilities.formatDate(val, FUSO_HORARIO, 'dd/MM/yyyy')
      : (String(val.getDate()).padStart(2, '0') + '/' + String(val.getMonth() + 1).padStart(2, '0') + '/' + String(val.getFullYear()));
    const md = strBr.match(/^01\/(\d{2})\/(\d{4})$/);
    if (md && (Number(md[2]) >= 2100 || Number(md[2]) < 1950)) {
      return md[1] + '.' + md[2];
    }
    if (disp) return disp;
    return strBr;
  }
  const s = String(val || '').trim();
  const m = s.match(/^01\/(\d{2})\/(\d{4})(?:\s+\d{2}:\d{2}:\d{2})?$/);
  if (m && (Number(m[2]) >= 2100 || Number(m[2]) < 1950)) {
    return m[1] + '.' + m[2];
  }
  return s || disp;
}

function normalizarHoraTexto_(val, displayVal) {
  const disp = String(displayVal || '').trim();
  const mdDisp = disp.match(/^(\d{1,2}):(\d{2})/);
  if (mdDisp) {
    return mdDisp[1].padStart(2, '0') + ':' + mdDisp[2];
  }
  if (val instanceof Date && !isNaN(val.getTime())) {
    if (typeof Utilities !== 'undefined' && Utilities.formatDate) {
      return Utilities.formatDate(val, FUSO_HORARIO, 'HH:mm');
    }
    return String(val.getHours()).padStart(2, '0') + ':' + String(val.getMinutes()).padStart(2, '0');
  }
  const s = String(val || '').trim();
  const m = s.match(/(\d{1,2}):(\d{2})/);
  if (m) return m[1].padStart(2, '0') + ':' + m[2];
  return disp || s;
}

function listarEfetivo_(ss) {
  const sheet = ss.getSheetByName(ABA_EFETIVO);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const dados = sheet.getDataRange().getValues();
  const hMap = mapearCabecalhos_(dados[0]);
  const lista = [];

  for (let i = 1; i < dados.length; i++) {
    const row = dados[i];
    const grad = String(obterValorCol_(row, hMap, ['Grad', 'Graduacao', 'Posto_Graduacao', 'Patente']) || row[2] || '').trim();
    const cidade = String(obterValorCol_(row, hMap, ['Cidade', 'Lotacao', 'Municipio', 'Fracao']) || row[3] || '').trim().toUpperCase();
    const nomeGuerra = String(obterValorCol_(row, hMap, ['Nome_Guerra', 'Nome de Guerra', 'Guerra']) || row[4] || '').trim();
    const nomeCompleto = String(obterValorCol_(row, hMap, ['Nome_Completo', 'Nome Completo', 'Nome']) || row[5] || '').trim();
    const telefone = obterValorCol_(row, hMap, ['Telefone', 'Celular', 'Contato', 'Fone']) || row[8];

    if (!nomeGuerra && !nomeCompleto) continue;

    const gradCurta = grad ? grad.split(' ')[0] : '';
    const exibicao = (gradCurta ? gradCurta + ' ' : '') + (nomeGuerra || nomeCompleto);

    lista.push({
      nome: exibicao,
      nomeGuerra: nomeGuerra,
      nomeCompleto: nomeCompleto,
      cidade: cidade,
      telefone: formatarTelefone_(telefone)
    });
  }

  lista.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); });
  return lista;
}

function obterOuCriarAbaOperacoes_(ss) {
  let sheet = ss.getSheetByName(ABA_OPERACOES);
  if (!sheet) {
    sheet = ss.insertSheet(ABA_OPERACOES);
    sheet.appendRow(CABECALHOS_OPERACOES);
    if (OPERACOES_SEMENTE.length > 0) {
      sheet.getRange(2, 2, OPERACOES_SEMENTE.length, 2).setNumberFormat('@');
      sheet.getRange(2, 1, OPERACOES_SEMENTE.length, 4).setValues(OPERACOES_SEMENTE);
    }
  } else {
    garantirCabecalhos_(sheet, CABECALHOS_OPERACOES);
    if (sheet.getLastRow() < 2 && OPERACOES_SEMENTE.length > 0) {
      sheet.getRange(2, 2, OPERACOES_SEMENTE.length, 2).setNumberFormat('@');
      sheet.getRange(2, 1, OPERACOES_SEMENTE.length, 4).setValues(OPERACOES_SEMENTE);
    }
  }
  return sheet;
}

function formatarDataIsoCelula_(valor) {
  if (valor === null || valor === undefined || valor === '') return '';
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return Utilities.formatDate(valor, FUSO_HORARIO, 'yyyy-MM-dd');
  }
  const str = String(valor).trim();
  const isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (isoMatch) {
    return isoMatch[1] + '-' + ('0' + isoMatch[2]).slice(-2) + '-' + ('0' + isoMatch[3]).slice(-2);
  }
  const brMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/);
  if (brMatch) {
    const ano = brMatch[3].length === 2 ? ('20' + brMatch[3]) : brMatch[3];
    return ano + '-' + ('0' + brMatch[2]).slice(-2) + '-' + ('0' + brMatch[1]).slice(-2);
  }
  return str;
}

function normalizarPrefixoVtr_(val, displayVal) {
  const disp = String(displayVal || '').trim();
  if (/^\d{2}\.\d{3,5}$/.test(disp)) return disp;
  if (val instanceof Date && !isNaN(val.getTime())) {
    const strBr = (typeof Utilities !== 'undefined' && Utilities.formatDate)
      ? Utilities.formatDate(val, FUSO_HORARIO, 'dd/MM/yyyy')
      : (String(val.getDate()).padStart(2, '0') + '/' + String(val.getMonth() + 1).padStart(2, '0') + '/' + String(val.getFullYear()));
    const md = strBr.match(/^01\/(\d{2})\/(\d{4})$/);
    if (md && (Number(md[2]) >= 2100 || Number(md[2]) < 1950)) {
      return md[1] + '.' + md[2];
    }
    if (disp) return disp;
    return strBr;
  }
  const s = String(val || '').trim();
  const m = s.match(/^01\/(\d{2})\/(\d{4})(?:\s+\d{2}:\d{2}:\d{2})?$/);
  if (m && (Number(m[2]) >= 2100 || Number(m[2]) < 1950)) {
    return m[1] + '.' + m[2];
  }
  return s || disp;
}

function normalizarHoraTexto_(val, displayVal) {
  const disp = String(displayVal || '').trim();
  const mdDisp = disp.match(/^(\d{1,2}):(\d{2})/);
  if (mdDisp) {
    return mdDisp[1].padStart(2, '0') + ':' + mdDisp[2];
  }
  if (val instanceof Date && !isNaN(val.getTime())) {
    if (typeof Utilities !== 'undefined' && Utilities.formatDate) {
      return Utilities.formatDate(val, FUSO_HORARIO, 'HH:mm');
    }
    return String(val.getHours()).padStart(2, '0') + ':' + String(val.getMinutes()).padStart(2, '0');
  }
  const s = String(val || '').trim();
  const m = s.match(/(\d{1,2}):(\d{2})/);
  if (m) return m[1].padStart(2, '0') + ':' + m[2];
  return disp || s;
}

function parseBooleano_(val) {
  if (val === true || val === 1) return true;
  if (val === false || val === 0 || val === null || val === undefined) return false;
  const s = String(val).trim().toUpperCase();
  return s === 'TRUE' || s === 'SIM' || s === '1' || s === 'VERDADEIRO';
}

function obterOperacoesVigentes_(ss) {
  const sheet = obterOuCriarAbaOperacoes_(ss);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const dados = sheet.getDataRange().getValues();
  const hMap = mapearCabecalhos_(dados[0]);
  const lista = [];

  for (let i = 1; i < dados.length; i++) {
    const nome = String(obterValorCol_(dados[i], hMap, 'Nome') || '').trim();
    if (!nome) continue;
    const dataInicio = formatarDataIsoCelula_(obterValorCol_(dados[i], hMap, 'Data_Inicio'));
    const dataFim = formatarDataIsoCelula_(obterValorCol_(dados[i], hMap, 'Data_Fim'));
    const ativa = parseBooleano_(obterValorCol_(dados[i], hMap, 'Ativa'));
    lista.push({
      nome: nome,
      dataInicio: dataInicio,
      dataFim: dataFim,
      ativa: ativa
    });
  }
  return lista;
}

function contarIntegrantesEquipe_(cmt, mot, ptr, ptr2, desp) {
  let count = 0;
  [cmt, mot, ptr, ptr2, desp].forEach(function (v) {
    if (v && String(v).trim() !== '') count++;
  });
  return count;
}

function coletarTurnosComResumo_(ss) {
  const setTurnos = {};
  const sheetResumo = ss.getSheetByName(ABA_RESUMO);
  if (!sheetResumo || sheetResumo.getLastRow() < 2) return setTurnos;

  const dadosR = sheetResumo.getDataRange().getValues();
  const hMapR = mapearCabecalhos_(dadosR[0]);
  for (let i = 1; i < dadosR.length; i++) {
    const idTurnoR = String(obterValorCol_(dadosR[i], hMapR, 'ID_Turno') || '').trim();
    const statusSist = String(obterValorCol_(dadosR[i], hMapR, 'STATUS_SISTEMA') || '').trim().toUpperCase();
    if (idTurnoR && statusSist !== 'FALTANTE_AUDITORIA') {
      setTurnos[idTurnoR] = true;
    }
  }
  return setTurnos;
}

function obterDadosPlantao_(ss) {
  const sheet = ss.getSheetByName(ABA_PLANTAO);
  const turnosAbertos = [];
  const kmPorVtr = {};
  const equipesPorCmt = {};

  if (!sheet || sheet.getLastRow() < 2) {
    return { turnosAbertos: turnosAbertos, kmPorVtr: kmPorVtr, equipesPorCmt: equipesPorCmt };
  }

  const rangePlantao = sheet.getDataRange();
  const dados = rangePlantao.getValues();
  const dadosDisp = rangePlantao.getDisplayValues();
  const hMap = mapearCabecalhos_(dados[0]);
  const turnosJaComResumo = coletarTurnosComResumo_(ss);

  for (let i = 1; i < dados.length; i++) {
    const row = dados[i];
    const rowDisp = dadosDisp[i] || [];
    const idTurno = String(obterValorCol_(row, hMap, 'ID_Turno') || '').trim();
    if (!idTurno) continue;

    const status = String(obterValorCol_(row, hMap, 'Status_Turno') || '').trim();
    if (status === 'Em andamento' && !turnosJaComResumo[idTurno]) {
      const cmt = String(obterValorCol_(row, hMap, 'CMT_ou_Titular') || '').trim();
      const motorista = String(obterValorCol_(row, hMap, 'Motorista') || '').trim();
      const patrulheiro = String(obterValorCol_(row, hMap, 'Patrulheiro') || '').trim();
      const patrulheiro2 = String(obterValorCol_(row, hMap, 'Patrulheiro_2') || '').trim();
      const despachante = String(obterValorCol_(row, hMap, 'Despachante') || '').trim();
      const kmIniRaw = obterValorCol_(row, hMap, 'KM_Inicial');
      const kmInicialVal = (kmIniRaw === '' || kmIniRaw === null || kmIniRaw === undefined)
        ? ''
        : (isNaN(Number(kmIniRaw)) ? '' : Number(kmIniRaw));

      turnosAbertos.push({
        idTurno: idTurno,
        data: formatarDataCelula_(obterValorCol_(row, hMap, 'Data_Servico')),
        horaAssuncao: normalizarHoraTexto_(obterValorCol_(row, hMap, 'Hora_Assuncao'), obterValorCol_(rowDisp, hMap, 'Hora_Assuncao')) || '08:00',
        fracao: String(obterValorCol_(row, hMap, 'Fracao') || '').trim(),
        posto: String(obterValorCol_(row, hMap, 'Posto_Equipe') || '').trim(),
        regime: String(obterValorCol_(row, hMap, 'Regime') || '24h').trim(),
        vtr: String(obterValorCol_(row, hMap, 'VTR_Placa') || '').trim(),
        vtrPrefixo: normalizarPrefixoVtr_(obterValorCol_(row, hMap, 'VTR_Prefixo'), obterValorCol_(rowDisp, hMap, 'VTR_Prefixo')),
        kmInicial: kmInicialVal,
        materialCarga: String(obterValorCol_(row, hMap, 'Material_Carga') || 'S/A').trim(),
        cmt: cmt,
        motorista: motorista,
        patrulheiro: patrulheiro,
        patrulheiro2: patrulheiro2,
        despachante: despachante,
        telefoneFuncional: String(obterValorCol_(row, hMap, 'Telefone_Funcional') || '').trim(),
        efetivoCount: contarIntegrantesEquipe_(cmt, motorista, patrulheiro, patrulheiro2, despachante)
      });
    }
  }
  turnosAbertos.reverse();

  for (let i = dados.length - 1; i >= 1; i--) {
    const row = dados[i];
    const placaRaw = String(obterValorCol_(row, hMap, 'VTR_Placa') || '').trim().toUpperCase();
    const placaNorm = normalizarPlaca_(placaRaw);
    const kmFinal = Number(obterValorCol_(row, hMap, 'KM_Final')) || 0;
    const kmInicial = Number(obterValorCol_(row, hMap, 'KM_Inicial')) || 0;
    const kmReferencia = kmFinal > 0 ? kmFinal : kmInicial;

    if (placaNorm && kmReferencia > 0 && !kmPorVtr[placaNorm]) {
      kmPorVtr[placaNorm] = kmReferencia;
    }
    if (placaRaw && kmReferencia > 0 && !kmPorVtr[placaRaw]) {
      kmPorVtr[placaRaw] = kmReferencia;
    }

    const cmt = String(obterValorCol_(row, hMap, 'CMT_ou_Titular') || '').trim();
    if (cmt && !equipesPorCmt[cmt]) {
      equipesPorCmt[cmt] = {
        motorista: String(obterValorCol_(row, hMap, 'Motorista') || '').trim(),
        patrulheiro: String(obterValorCol_(row, hMap, 'Patrulheiro') || '').trim(),
        patrulheiro2: String(obterValorCol_(row, hMap, 'Patrulheiro_2') || '').trim(),
        despachante: String(obterValorCol_(row, hMap, 'Despachante') || '').trim()
      };
    }
  }

  return { turnosAbertos: turnosAbertos, kmPorVtr: kmPorVtr, equipesPorCmt: equipesPorCmt };
}

function listarTurnosAbertos_(ss) {
  return obterDadosPlantao_(ss).turnosAbertos;
}

function obterHistoricoPlantao_(ss) {
  const dados = obterDadosPlantao_(ss);
  return { kmPorVtr: dados.kmPorVtr, equipesPorCmt: dados.equipesPorCmt };
}

function calcularPontuaVtr_(posto, vtrPlaca, funcao) {
  const placaLimpa = String(vtrPlaca || '').trim();
  if (!placaLimpa) return 'Não';
  if (POSTOS_SEM_VTR.indexOf(String(posto || '').trim()) !== -1) return 'Não';
  const f = String(funcao || '').trim().toLowerCase();
  if (f === 'despachante') return 'Não';
  return 'Sim';
}

function salvarAssuncao(dados) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetPlantao = obterOuCriarAba_(ss, ABA_PLANTAO, CABECALHOS_PLANTAO);
    const sheetGuarnicao = obterOuCriarAba_(ss, ABA_GUARNICAO, CABECALHOS_GUARNICAO);
    const hMapPlantao = garantirCabecalhos_(sheetPlantao, CABECALHOS_PLANTAO);
    const hMapGuarnicao = garantirCabecalhos_(sheetGuarnicao, CABECALHOS_GUARNICAO);

    const lista = (dados.equipes && Array.isArray(dados.equipes) && dados.equipes.length > 0)
      ? dados.equipes
      : [dados];

    const resultados = [];
    lista.forEach(function (eq) {
      const item = {
        data:             dados.data || eq.data,
        hora:             dados.hora || eq.hora,
        fracao:           dados.fracao || eq.fracao,
        regime:           dados.regime || eq.regime,
        telefone:         dados.telefone || eq.telefone,
        idTurnoAtualizar: eq.idTurnoAtualizar || null,
        posto:            eq.posto,
        vtrPlaca:         eq.vtrPlaca,
        vtrPrefixo:       eq.vtrPrefixo,
        kmInicial:        eq.kmInicial,
        materialCarga:    eq.materialCarga,
        obs:              eq.obs,
        cmt:              eq.cmt,
        motorista:        eq.motorista,
        patrulheiro:      eq.patrulheiro,
        patrulheiro2:     eq.patrulheiro2,
        despachante:      eq.despachante
      };
      resultados.push(salvarUmaEquipeAssuncao_(sheetPlantao, hMapPlantao, sheetGuarnicao, hMapGuarnicao, item));
    });

    SpreadsheetApp.flush();

    return {
      sucesso: true,
      modoTeste: MODO_TESTE,
      totalEquipes: resultados.length,
      resultados: resultados,
      idTurnos: resultados.map(function (r) { return r.idTurno; }),
      idTurno: resultados[0] ? resultados[0].idTurno : null,
      atualizado: resultados.some(function (r) { return r.atualizado; })
    };
  } finally {
    lock.releaseLock();
  }
}

function normalizarDataEntradaBr_(valorData) {
  const bruto = String(valorData || '').trim();
  if (!bruto) {
    const hojeIso = Utilities.formatDate(new Date(), FUSO_HORARIO, 'yyyy-MM-dd');
    const p = hojeIso.split('-');
    return { iso: hojeIso, br: p[2] + '/' + p[1] + '/' + p[0] };
  }
  const matchIso = bruto.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (matchIso) {
    return { iso: bruto, br: matchIso[3] + '/' + matchIso[2] + '/' + matchIso[1] };
  }
  const matchBr = bruto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (matchBr) {
    const d = ('0' + matchBr[1]).slice(-2);
    const m = ('0' + matchBr[2]).slice(-2);
    const y = matchBr[3];
    return { iso: y + '-' + m + '-' + d, br: d + '/' + m + '/' + y };
  }
  return { iso: bruto, br: bruto };
}

function salvarUmaEquipeAssuncao_(sheetPlantao, hMapPlantao, sheetGuarnicao, hMapGuarnicao, dados) {
  const dt = normalizarDataEntradaBr_(dados.data);
  const dataIso = dt.iso;
  const dataBr = dt.br;
  const carimbo = Utilities.formatDate(new Date(), FUSO_HORARIO, 'dd/MM/yyyy HH:mm:ss');

  const posto = String(dados.posto || '').trim();
  const isPostoSemVtr = POSTOS_SEM_VTR.indexOf(posto) !== -1;
  const vtrPlacaLimpa = String(dados.vtrPlaca || '').trim().toUpperCase();
  const vtrPrefixoLimpo = String(dados.vtrPrefixo || '').trim();
  const kmRawStr = (dados.kmInicial === null || dados.kmInicial === undefined) ? '' : String(dados.kmInicial).trim();
  const kmNum = kmRawStr !== '' ? Number(kmRawStr) : NaN;
  const kmInicialGravar = (isPostoSemVtr && !vtrPlacaLimpa && kmRawStr === '')
    ? ''
    : ((!isNaN(kmNum) && kmRawStr !== '') ? kmNum : '');

  let idTurno = dados.idTurnoAtualizar;
  let linhaPlantaoAlvo = -1;

  if (idTurno && sheetPlantao.getLastRow() > 1) {
    const valoresPlantao = sheetPlantao.getDataRange().getValues();
    for (let i = 1; i < valoresPlantao.length; i++) {
      if (String(obterValorCol_(valoresPlantao[i], hMapPlantao, 'ID_Turno')) === String(idTurno)) {
        linhaPlantaoAlvo = i + 1;
        break;
      }
    }
  }

  const camposPlantao = {
    Data_Servico: dataBr,
    Hora_Assuncao: dados.hora || '08:00',
    Fracao: dados.fracao || '',
    Posto_Equipe: posto,
    Regime: dados.regime || '24h',
    VTR_Placa: vtrPlacaLimpa,
    VTR_Prefixo: vtrPrefixoLimpo,
    KM_Inicial: kmInicialGravar,
    Material_Carga: String(dados.materialCarga || '').trim() || 'S/A',
    Obs_Assuncao: String(dados.obs || '').trim(),
    CMT_ou_Titular: String(dados.cmt || '').trim(),
    Motorista: String(dados.motorista || '').trim(),
    Patrulheiro: String(dados.patrulheiro || '').trim(),
    Patrulheiro_2: String(dados.patrulheiro2 || '').trim(),
    Despachante: String(dados.despachante || '').trim(),
    Telefone_Funcional: String(dados.telefone || '').trim()
  };

  if (linhaPlantaoAlvo > -1) {
    camposPlantao.Carimbo_Registro = carimbo + ' (Atualizado)';
    atualizarCamposNaLinha_(sheetPlantao, linhaPlantaoAlvo, hMapPlantao, camposPlantao);

    if (sheetGuarnicao.getLastRow() > 1) {
      const valoresG = sheetGuarnicao.getDataRange().getValues();
      for (let i = valoresG.length - 1; i >= 1; i--) {
        if (String(obterValorCol_(valoresG[i], hMapGuarnicao, 'ID_Turno')) === String(idTurno)) {
          sheetGuarnicao.deleteRow(i + 1);
        }
      }
    }
  } else {
    const dataLimpa = dataIso.replace(/-/g, '');
    const siglaFracao = (dados.fracao || 'SEDE').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    const siglaPosto = (posto || 'EQ').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    const sufixo = Utilities.formatDate(new Date(), FUSO_HORARIO, 'HHmmss') + '-' + Math.floor(Math.random() * 900 + 100);
    idTurno = dataLimpa + '-' + siglaFracao + '-' + siglaPosto + '-' + sufixo;

    camposPlantao.ID_Turno = idTurno;
    camposPlantao.KM_Final = '';
    camposPlantao.KM_Rodado = '';
    camposPlantao.Status_Turno = 'Em andamento';
    camposPlantao.Carimbo_Registro = carimbo;

    const novaLinhaP = construirLinhaPorCabecalho_(hMapPlantao, camposPlantao);
    sheetPlantao.appendRow(novaLinhaP);
  }

  const linhaGravada = linhaPlantaoAlvo > -1 ? linhaPlantaoAlvo : sheetPlantao.getLastRow();
  ['Data_Servico', 'Hora_Assuncao', 'VTR_Prefixo', 'Telefone_Funcional'].forEach(function (colTexto) {
    const cIdx = resolverIndiceColuna_(hMapPlantao, colTexto);
    if (cIdx >= 0) {
      sheetPlantao.getRange(linhaGravada, cIdx + 1).setNumberFormat('@').setValue(String(camposPlantao[colTexto] || ''));
    }
  });

  const equipe = [
    { nome: dados.cmt, funcao: 'Comandante' },
    { nome: dados.motorista, funcao: 'Motorista' },
    { nome: dados.patrulheiro, funcao: 'Patrulheiro' },
    { nome: dados.patrulheiro2, funcao: 'Patrulheiro' },
    { nome: dados.despachante, funcao: 'Despachante' }
  ];

  const linhasGuarnicao = [];
  equipe.forEach(function (membro) {
    if (membro.nome && String(membro.nome).trim() !== '') {
      const linhaG = construirLinhaPorCabecalho_(hMapGuarnicao, {
        ID_Turno: idTurno,
        Data_Servico: dataBr,
        Fracao: dados.fracao || '',
        VTR_Placa: vtrPlacaLimpa,
        Policial: String(membro.nome).trim(),
        Funcao: membro.funcao,
        Pontua_Equipe_VTR: calcularPontuaVtr_(posto, vtrPlacaLimpa, membro.funcao),
        Hora_Inicio: '',
        Hora_Fim: ''
      });
      linhasGuarnicao.push(linhaG);
    }
  });

  if (linhasGuarnicao.length > 0) {
    sheetGuarnicao
      .getRange(sheetGuarnicao.getLastRow() + 1, 1, linhasGuarnicao.length, hMapGuarnicao.length)
      .setValues(linhasGuarnicao);
  }

  return { idTurno: idTurno, dataBr: dataBr, atualizado: (linhaPlantaoAlvo > -1) };
}

function valorNumericoPlanilha_(v) {
  if (v === null || v === undefined || v === '') return '';
  const n = Number(v);
  if (isNaN(n) || n <= 0) return '';
  return n;
}

function valorViaturasPlanilha_(v) {
  if (v === null || v === undefined || v === '') return '';
  const n = parseInt(v, 10);
  if (isNaN(n) || n <= 0) return '';
  return n < 10 ? ('0' + n) : String(n);
}

function valorTextoPlanilha_(v) {
  const s = (v === null || v === undefined) ? '' : String(v).trim();
  return s || 'Nada a constar';
}

function montarMapaLinhaResumo_(r, dataHoraFmt, idResumo) {
  return {
    'Data/Hora': dataHoraFmt,
    'Operações Vigentes': String(r.opVigentes !== undefined && r.opVigentes !== null && r.opVigentes !== '' ? r.opVigentes : '0'),
    'OPM': String(r.opm || '').trim(),
    'Viaturas': valorViaturasPlanilha_(r.viaturas),
    'Efetivo': valorNumericoPlanilha_(r.efetivo),
    'Ocorrências Atendidas': valorNumericoPlanilha_(r.ocorrencias),
    'Veículos Abordados': valorNumericoPlanilha_(r.veiculosAbordados),
    'Pessoas Abordadas': valorNumericoPlanilha_(r.pessoasAbordadas),
    'MPU Fiscalizadas': valorNumericoPlanilha_(r.mpu),
    'Rondas Escolares': valorNumericoPlanilha_(r.rondas),
    'Policiamento Indígena': valorNumericoPlanilha_(r.indigena),
    'Palestras e Cursos': valorNumericoPlanilha_(r.palestras),
    'Sinistros de Trânsito': valorNumericoPlanilha_(r.sinistros),
    'Veículos Removidos': valorNumericoPlanilha_(r.veicRemov),
    'Blitz Preventiva': valorNumericoPlanilha_(r.blitz),
    'Bloqueio / Barreira': valorNumericoPlanilha_(r.bloqueio),
    'AITs': valorNumericoPlanilha_(r.aits),
    'Veículos Recuperados': valorNumericoPlanilha_(r.veicRecup),
    'Veículos (Crime)': valorNumericoPlanilha_(r.veicCrime),
    'Armas de Fogo': valorNumericoPlanilha_(r.armas),
    'Pessoas à Delegacia': valorNumericoPlanilha_(r.pEncam),
    'Menores Apreendidos': valorNumericoPlanilha_(r.pMenor),
    'Presos Flagrante/TCO': valorNumericoPlanilha_(r.pPreso),
    'Mandados Cumpridos': valorNumericoPlanilha_(r.pMandado),
    'Drogas Apreendidas': valorTextoPlanilha_(r.drogas),
    'Outras Apreensões': valorTextoPlanilha_(r.outras),
    'Quantidade de ROs': valorNumericoPlanilha_(r.qtdRos),
    'Descrição / Nº dos ROs': valorTextoPlanilha_(r.descRos),
    'Observações': valorTextoPlanilha_(r.obs),
    'ID_Resumo': idResumo,
    'ID_Turno': String(r.idTurno || '').trim(),
    'Data_Servico': String(r.dataServico || '').trim(),
    'Posto_Equipe': String(r.postoEquipe || '').trim(),
    'VTR_Placa': String(r.vtrPlaca || '').trim().toUpperCase(),
    'Origem_Lancamento': String(r.origemLancamento || 'Com Assunção').trim(),
    'STATUS_SISTEMA': String(r.statusSistema || '').trim()
  };
}

function salvarResumoDiario(dados) {
  const resumo = (dados && dados.resumo) ? dados.resumo : (dados || {});
  const encerramento = (dados && dados.encerramento) ? dados.encerramento : {};

  if (String(resumo.origemLancamento || '').trim() === 'Manual ADM') {
    const auth = validarAdminFirebaseToken_(dados && dados.idToken);
    if (!auth.autorizado) {
      return { sucesso: false, naoAutorizado: true, erro: auth.erro };
    }
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetPlantao = obterOuCriarAba_(ss, ABA_PLANTAO, CABECALHOS_PLANTAO);
    const hMapPlantao = garantirCabecalhos_(sheetPlantao, CABECALHOS_PLANTAO);
    const sheetResumo = obterOuCriarAba_(ss, ABA_RESUMO, CABECALHOS_RESUMO);
    const hMapResumo = garantirCabecalhos_(sheetResumo, CABECALHOS_RESUMO);

    const idTurno = String(encerramento.idTurno || resumo.idTurno || '').trim();
    const forcarReenvio = Boolean(encerramento.forcarReenvio);
    const kmFinalRaw = encerramento.kmFinal;
    const kmFinalNum = (kmFinalRaw !== undefined && kmFinalRaw !== null && String(kmFinalRaw).trim() !== '')
      ? Number(kmFinalRaw)
      : NaN;

    let linhaPlantaoAlvo = -1;
    let kmInicialPlantao = NaN;
    let statusTurnoAtual = '';

    if (idTurno && sheetPlantao.getLastRow() > 1) {
      const valoresP = sheetPlantao.getDataRange().getValues();
      for (let i = 1; i < valoresP.length; i++) {
        if (String(obterValorCol_(valoresP[i], hMapPlantao, 'ID_Turno')).trim() === idTurno) {
          linhaPlantaoAlvo = i + 1;
          const kmIniCell = obterValorCol_(valoresP[i], hMapPlantao, 'KM_Inicial');
          if (kmIniCell !== '' && kmIniCell !== null && kmIniCell !== undefined && !isNaN(Number(kmIniCell))) {
            kmInicialPlantao = Number(kmIniCell);
          }
          statusTurnoAtual = String(obterValorCol_(valoresP[i], hMapPlantao, 'Status_Turno')).trim();
          break;
        }
      }

      if (linhaPlantaoAlvo === -1) {
        return { sucesso: false, erro: 'Turno informado não foi encontrado na planilha.' };
      }

      if (statusTurnoAtual === 'Encerrado' && !forcarReenvio) {
        return {
          sucesso: false,
          turnoJaEncerrado: true,
          erro: 'Este turno já foi encerrado anteriormente. Confirme para atualizar o envio.'
        };
      }

      if (!isNaN(kmFinalNum) && kmFinalNum > 0 && !isNaN(kmInicialPlantao) && kmFinalNum < kmInicialPlantao) {
        return {
          sucesso: false,
          erro: 'KM Final (' + kmFinalNum + ') não pode ser menor que o KM Inicial (' + kmInicialPlantao + ').'
        };
      }
    }

    // 1. Grava ou atualiza PRIMEIRO em Resumo_Diario_Teste (operação principal)
    const dataHoraFmt = Utilities.formatDate(new Date(), FUSO_HORARIO, 'dd/MM/yyyy, HH:mm:ss');
    let linhaResumoExistente = -1;
    let idResumoExistente = '';

    if (idTurno && forcarReenvio && sheetResumo.getLastRow() > 1) {
      const valoresR = sheetResumo.getDataRange().getValues();
      for (let i = 1; i < valoresR.length; i++) {
        const rIdTurno = String(obterValorCol_(valoresR[i], hMapResumo, 'ID_Turno')).trim();
        const rStatus = String(obterValorCol_(valoresR[i], hMapResumo, 'STATUS_SISTEMA')).trim().toUpperCase();
        if (rIdTurno === idTurno && rStatus !== 'FALTANTE_AUDITORIA') {
          linhaResumoExistente = i + 1;
          idResumoExistente = String(obterValorCol_(valoresR[i], hMapResumo, 'ID_Resumo')).trim();
          break;
        }
      }
    }

    const idResumo = idResumoExistente || Utilities.getUuid();
    const resumoNorm = Object.assign({}, resumo, {
      idTurno: idTurno,
      origemLancamento: resumo.origemLancamento || (idTurno ? 'Com Assunção' : 'Sem Assunção')
    });
    const mapaResumo = montarMapaLinhaResumo_(resumoNorm, dataHoraFmt, idResumo);
    const linhaArray = construirLinhaPorCabecalho_(hMapResumo, mapaResumo);

    const colViaturasIdx = resolverIndiceColuna_(hMapResumo, 'Viaturas');
    const colDataHoraIdx = resolverIndiceColuna_(hMapResumo, 'Data/Hora');
    const colDataServIdx = resolverIndiceColuna_(hMapResumo, 'Data_Servico');

    if (linhaResumoExistente > -1) {
      if (colViaturasIdx >= 0) sheetResumo.getRange(linhaResumoExistente, colViaturasIdx + 1).setNumberFormat('@');
      if (colDataHoraIdx >= 0) sheetResumo.getRange(linhaResumoExistente, colDataHoraIdx + 1).setNumberFormat('@');
      if (colDataServIdx >= 0) sheetResumo.getRange(linhaResumoExistente, colDataServIdx + 1).setNumberFormat('@');
      sheetResumo.getRange(linhaResumoExistente, 1, 1, hMapResumo.length).setValues([linhaArray]);
    } else {
      const novaLinhaNum = sheetResumo.getLastRow() + 1;
      if (colViaturasIdx >= 0) sheetResumo.getRange(novaLinhaNum, colViaturasIdx + 1).setNumberFormat('@');
      if (colDataHoraIdx >= 0) sheetResumo.getRange(novaLinhaNum, colDataHoraIdx + 1).setNumberFormat('@');
      if (colDataServIdx >= 0) sheetResumo.getRange(novaLinhaNum, colDataServIdx + 1).setNumberFormat('@');
      sheetResumo.getRange(novaLinhaNum, 1, 1, hMapResumo.length).setValues([linhaArray]);
    }

    // 2. Somente após gravar o resumo, atualiza KM e Status_Turno em Registro_Plantao_Teste
    let kmRodado = '';
    if (linhaPlantaoAlvo > -1) {
      let kmFinalGravar = '';
      if (!isNaN(kmFinalNum) && kmFinalNum > 0) {
        kmFinalGravar = kmFinalNum;
        kmRodado = !isNaN(kmInicialPlantao) ? Math.max(0, kmFinalNum - kmInicialPlantao) : '';
      }
      atualizarCamposNaLinha_(sheetPlantao, linhaPlantaoAlvo, hMapPlantao, {
        KM_Final: kmFinalGravar,
        KM_Rodado: kmRodado,
        Status_Turno: 'Encerrado'
      });
    }

    SpreadsheetApp.flush();
    return {
      sucesso: true,
      modoTeste: MODO_TESTE,
      idResumo: idResumo,
      idTurno: idTurno || '',
      kmRodado: kmRodado
    };
  } finally {
    lock.releaseLock();
  }
}

// ================= FUNÇÕES ADMINISTRATIVAS (/adm) =================

function normalizarOPM_(opmStr) {
  if (!opmStr) return '';
  const s = String(opmStr).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (s.includes('sede') || s === 'mn' || s.includes('mundo novo')) return 'Sede';
  if (s.includes('iguatemi') || s.includes('2 pel') || s.includes('2° pel') || s === 'ig') return '2° PEL Iguatemi';
  if (s.includes('japora') || s.includes('3 pel') || s.includes('3° pel') || s === 'jp') return '3° PEL Japorã';
  if (s.includes('eldorado') || s.includes('4 pel') || s.includes('4° pel') || s === 'eld') return '4° PEL Eldorado';
  if (s.includes('morumbi')) return 'Morumbi';
  return String(opmStr).trim();
}

function extrairDataBrTexto_(valor) {
  if (!valor) return '';
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return Utilities.formatDate(valor, FUSO_HORARIO, 'dd/MM/yyyy');
  }
  const str = String(valor).trim();
  const match = str.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (match) {
    const dia = ('0' + match[1]).slice(-2);
    const mes = ('0' + match[2]).slice(-2);
    const ano = match[3].length === 2 ? ('20' + match[3]) : match[3];
    return dia + '/' + mes + '/' + ano;
  }
  const iso = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    return iso[3] + '/' + iso[2] + '/' + iso[1];
  }
  return str.split(' ')[0].split(',')[0];
}

function extrairAssinaturaConteudo_(row, hMap) {
  const colsConteudo = [
    'Operações Vigentes', 'Viaturas', 'Efetivo',
    'Ocorrências Atendidas', 'Veículos Abordados', 'Pessoas Abordadas',
    'MPU Fiscalizadas', 'Rondas Escolares', 'Policiamento Indígena', 'Palestras e Cursos',
    'Sinistros de Trânsito', 'Veículos Removidos', 'Blitz Preventiva',
    'Bloqueio / Barreira', 'AITs', 'Veículos Recuperados', 'Veículos (Crime)',
    'Armas de Fogo', 'Pessoas à Delegacia', 'Menores Apreendidos',
    'Presos Flagrante/TCO', 'Mandados Cumpridos', 'Drogas Apreendidas',
    'Outras Apreensões', 'Quantidade de ROs', 'Descrição / Nº dos ROs', 'Observações'
  ];
  const campos = [];
  colsConteudo.forEach(function (colNome) {
    let v = obterValorCol_(row, hMap, colNome);
    if (v instanceof Date && !isNaN(v.getTime())) {
      v = Utilities.formatDate(v, FUSO_HORARIO, 'yyyy-MM-dd HH:mm:ss');
    } else if (v !== null && v !== undefined) {
      v = String(v).trim().toLowerCase();
    } else {
      v = '';
    }
    campos.push(v);
  });
  return campos.join('|#|');
}

function construirChaveAuditoria_(row, hMap) {
  const idTurno = String(obterValorCol_(row, hMap, 'ID_Turno') || '').trim();
  const dataServ = extrairDataBrTexto_(obterValorCol_(row, hMap, 'Data_Servico'));
  const dataHora = extrairDataBrTexto_(obterValorCol_(row, hMap, 'Data/Hora'));
  const dataKey = dataServ || dataHora;
  const opmRaw = String(obterValorCol_(row, hMap, 'OPM') || '').trim();
  const opmNorm = normalizarOPM_(opmRaw);
  const posto = String(obterValorCol_(row, hMap, 'Posto_Equipe') || '').trim().toUpperCase();

  if (idTurno) {
    return { chave: 'TURNO__' + idTurno, data: dataKey, opm: opmNorm, opmRaw: opmRaw, posto: posto, idTurno: idTurno };
  }
  return {
    chave: dataKey + '__' + opmNorm + '__' + posto,
    data: dataKey,
    opm: opmNorm,
    opmRaw: opmRaw,
    posto: posto,
    idTurno: ''
  };
}

function analisarResumosSheet_(sheetResumo, dataFiltroBr) {
  if (!sheetResumo || sheetResumo.getLastRow() < 2) {
    return { resumos: [], hMap: mapearCabecalhos_(CABECALHOS_RESUMO), identicosIds: [], divergentesIds: {}, faltantes: [] };
  }
  const hMap = garantirCabecalhos_(sheetResumo, CABECALHOS_RESUMO);
  const dados = sheetResumo.getDataRange().getValues();
  const lista = [];
  const grupos = {};

  for (let i = 1; i < dados.length; i++) {
    const row = dados[i];
    const obj = {};
    CABECALHOS_RESUMO.forEach(function (col) {
      const val = obterValorCol_(row, hMap, col);
      obj[col] = (val instanceof Date && !isNaN(val.getTime()))
        ? Utilities.formatDate(val, FUSO_HORARIO, col === 'Data_Servico' ? 'dd/MM/yyyy' : 'dd/MM/yyyy, HH:mm:ss')
        : val;
    });
    obj._linhaPlanilha = i + 1;

    const statusSist = String(obj['STATUS_SISTEMA'] || '').trim().toUpperCase();
    const infoChave = construirChaveAuditoria_(row, hMap);
    obj._dataAuditoria = infoChave.data;
    obj._opmNormalizada = infoChave.opm;

    if (dataFiltroBr && infoChave.data !== dataFiltroBr) continue;
    lista.push(obj);

    if (statusSist === 'FALTANTE_AUDITORIA') continue;
    if (!grupos[infoChave.chave]) {
      grupos[infoChave.chave] = { itens: [] };
    }
    grupos[infoChave.chave].itens.push({
      idResumo: String(obj['ID_Resumo'] || '').trim(),
      linha: i + 1,
      signature: extrairAssinaturaConteudo_(row, hMap)
    });
  }

  const identicosIds = [];
  const divergentesMap = {};

  Object.keys(grupos).forEach(function (k) {
    const itens = grupos[k].itens;
    if (itens.length <= 1) return;
    const porSig = {};
    itens.forEach(function (it) {
      if (!porSig[it.signature]) porSig[it.signature] = [];
      porSig[it.signature].push(it);
    });
    const sigs = Object.keys(porSig);
    if (sigs.length === 1) {
      porSig[sigs[0]].slice(1).forEach(function (dup) {
        if (dup.idResumo) identicosIds.push(dup.idResumo);
      });
    } else {
      itens.forEach(function (it) {
        if (it.idResumo) divergentesMap[it.idResumo] = true;
      });
    }
  });

  return {
    resumos: lista,
    hMap: hMap,
    identicosIds: identicosIds,
    divergentesMap: divergentesMap
  };
}

function getAdminDados_(body) {
  const ss = obterPlanilha_();
  const dataFiltro = body && body.dataFiltro ? extrairDataBrTexto_(body.dataFiltro) : '';
  const sheetResumo = obterOuCriarAba_(ss, ABA_RESUMO, CABECALHOS_RESUMO);
  const sheetPlantao = obterOuCriarAba_(ss, ABA_PLANTAO, CABECALHOS_PLANTAO);
  const sheetGuarnicao = obterOuCriarAba_(ss, ABA_GUARNICAO, CABECALHOS_GUARNICAO);

  const analise = analisarResumosSheet_(sheetResumo, dataFiltro);
  const efetivo = listarEfetivo_(ss);
  const operacoesLista = obterOperacoesVigentes_(ss);

  const plantoes = [];
  if (sheetPlantao.getLastRow() > 1) {
    const rangeP = sheetPlantao.getDataRange();
    const dadosP = rangeP.getValues();
    const dadosPDisp = rangeP.getDisplayValues();
    const hMapP = garantirCabecalhos_(sheetPlantao, CABECALHOS_PLANTAO);
    for (let i = 1; i < dadosP.length; i++) {
      const dataBr = formatarDataCelula_(obterValorCol_(dadosP[i], hMapP, 'Data_Servico'));
      if (dataFiltro && dataBr !== dataFiltro) continue;
      const dispRowP = dadosPDisp[i] || [];
      const objP = {};
      CABECALHOS_PLANTAO.forEach(function (col) {
        const val = obterValorCol_(dadosP[i], hMapP, col);
        const dispVal = obterValorCol_(dispRowP, hMapP, col);
        if (col === 'VTR_Prefixo') {
          objP[col] = normalizarPrefixoVtr_(val, dispVal);
        } else if (col === 'Hora_Assuncao') {
          objP[col] = normalizarHoraTexto_(val, dispVal) || '08:00';
        } else if (col === 'Data_Servico') {
          objP[col] = formatarDataCelula_(val);
        } else {
          objP[col] = (val instanceof Date && !isNaN(val.getTime()))
            ? Utilities.formatDate(val, FUSO_HORARIO, 'dd/MM/yyyy HH:mm:ss')
            : val;
        }
      });
      plantoes.push(objP);
    }
  }

  const guarnicoes = [];
  if (sheetGuarnicao.getLastRow() > 1) {
    const rangeG = sheetGuarnicao.getDataRange();
    const dadosG = rangeG.getValues();
    const dadosGDisp = rangeG.getDisplayValues();
    const hMapG = garantirCabecalhos_(sheetGuarnicao, CABECALHOS_GUARNICAO);
    for (let i = 1; i < dadosG.length; i++) {
      const dataBrG = formatarDataCelula_(obterValorCol_(dadosG[i], hMapG, 'Data_Servico'));
      if (dataFiltro && dataBrG !== dataFiltro) continue;
      const dispRowG = dadosGDisp[i] || [];
      const objG = {};
      CABECALHOS_GUARNICAO.forEach(function (col) {
        const val = obterValorCol_(dadosG[i], hMapG, col);
        const dispVal = obterValorCol_(dispRowG, hMapG, col);
        if (col === 'Hora_Inicio' || col === 'Hora_Fim') {
          objG[col] = normalizarHoraTexto_(val, dispVal);
        } else {
          objG[col] = (val instanceof Date && !isNaN(val.getTime()))
            ? Utilities.formatDate(val, FUSO_HORARIO, 'dd/MM/yyyy')
            : val;
        }
      });
      guarnicoes.push(objG);
    }
  }

  return {
    sucesso: true,
    modoTeste: MODO_TESTE,
    dataFiltro: dataFiltro,
    resumos: analise.resumos,
    identicosIds: analise.identicosIds,
    divergentesIds: Object.keys(analise.divergentesMap),
    plantoes: plantoes,
    guarnicoes: guarnicoes,
    efetivo: (efetivo && efetivo.length >= 10) ? efetivo : EFETIVO_OFICIAL_PADRAO,
    operacoesLista: operacoesLista
  };
}

function verificarEDeduplicarAdm_(body) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetResumo = obterOuCriarAba_(ss, ABA_RESUMO, CABECALHOS_RESUMO);
    const dataFiltro = body && body.dataFiltro ? extrairDataBrTexto_(body.dataFiltro) : '';
    const analise = analisarResumosSheet_(sheetResumo, dataFiltro);
    const idsExcluir = {};
    analise.identicosIds.forEach(function (id) { idsExcluir[id] = true; });

    let removidas = 0;
    if (analise.identicosIds.length > 0 && sheetResumo.getLastRow() > 1) {
      const dados = sheetResumo.getDataRange().getValues();
      const hMap = garantirCabecalhos_(sheetResumo, CABECALHOS_RESUMO);
      for (let i = dados.length - 1; i >= 1; i--) {
        const idR = String(obterValorCol_(dados[i], hMap, 'ID_Resumo') || '').trim();
        if (idR && idsExcluir[idR]) {
          sheetResumo.deleteRow(i + 1);
          removidas++;
        }
      }
      SpreadsheetApp.flush();
    }

    const atualizado = getAdminDados_({ dataFiltro: dataFiltro });
    atualizado.removidas = removidas;
    return atualizado;
  } finally {
    lock.releaseLock();
  }
}

function localizarLinhaResumoPorUuid_(sheetResumo, hMap, idResumo) {
  if (!idResumo || sheetResumo.getLastRow() < 2) return -1;
  const dados = sheetResumo.getDataRange().getValues();
  for (let i = 1; i < dados.length; i++) {
    if (String(obterValorCol_(dados[i], hMap, 'ID_Resumo')).trim() === String(idResumo).trim()) {
      return i + 1;
    }
  }
  return -1;
}

function editarResumo_(body) {
  const idResumo = String((body && body.idResumo) || '').trim();
  const campos = (body && body.campos && typeof body.campos === 'object') ? body.campos : null;
  if (!idResumo || !campos) {
    return { sucesso: false, erro: 'Informe idResumo e campos válidos para edição.' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetResumo = ss.getSheetByName(ABA_RESUMO);
    if (!sheetResumo) return { sucesso: false, erro: 'Aba de resumo não encontrada.' };
    const hMap = garantirCabecalhos_(sheetResumo, CABECALHOS_RESUMO);
    const rowNum = localizarLinhaResumoPorUuid_(sheetResumo, hMap, idResumo);
    if (rowNum === -1) return { sucesso: false, erro: 'Registro com ID_Resumo informado não encontrado.' };

    const bloqueados = {
      'ID_Resumo': true, 'ID_Turno': true, 'Data/Hora': true,
      'Origem_Lancamento': true, 'STATUS_SISTEMA': true
    };
    const filtrados = {};
    Object.keys(campos).forEach(function (k) {
      if (!bloqueados[k]) filtrados[k] = campos[k];
    });
    atualizarCamposNaLinha_(sheetResumo, rowNum, hMap, filtrados);
    SpreadsheetApp.flush();
    return { sucesso: true, idResumo: idResumo };
  } finally {
    lock.releaseLock();
  }
}

function excluirResumo_(body) {
  const idResumo = String((body && body.idResumo) || '').trim();
  if (!idResumo) {
    return { sucesso: false, erro: 'Informe idResumo para exclusão.' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetResumo = ss.getSheetByName(ABA_RESUMO);
    if (!sheetResumo) return { sucesso: false, erro: 'Aba de resumo não encontrada.' };
    const hMap = garantirCabecalhos_(sheetResumo, CABECALHOS_RESUMO);
    const rowNum = localizarLinhaResumoPorUuid_(sheetResumo, hMap, idResumo);
    if (rowNum === -1) return { sucesso: false, erro: 'Registro com ID_Resumo informado não encontrado.' };
    sheetResumo.deleteRow(rowNum);
    SpreadsheetApp.flush();
    return { sucesso: true, idResumo: idResumo };
  } finally {
    lock.releaseLock();
  }
}

function salvarEscalaRapidaAdm_(body) {
  const modo = String((body && body.modo) || 'criar').trim();
  const eq = (body && body.equipe) ? body.equipe : {};
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetPlantao = obterOuCriarAba_(ss, ABA_PLANTAO, CABECALHOS_PLANTAO);
    const hMapPlantao = garantirCabecalhos_(sheetPlantao, CABECALHOS_PLANTAO);
    const sheetGuarnicao = obterOuCriarAba_(ss, ABA_GUARNICAO, CABECALHOS_GUARNICAO);
    const hMapGuarnicao = garantirCabecalhos_(sheetGuarnicao, CABECALHOS_GUARNICAO);

    const payloadEq = Object.assign({}, eq, {
      idTurnoAtualizar: (modo === 'editar') ? (body.idTurno || eq.idTurnoAtualizar || null) : null
    });
    const res = salvarUmaEquipeAssuncao_(sheetPlantao, hMapPlantao, sheetGuarnicao, hMapGuarnicao, payloadEq);
    SpreadsheetApp.flush();
    return { sucesso: true, idTurno: res.idTurno, atualizado: res.atualizado };
  } finally {
    lock.releaseLock();
  }
}

function remanejarPolicial_(body) {
  const p = (body && body.payload) ? body.payload : (body || {});
  const policial = String(p.policial || '').trim();
  const idTurnoOrigem = String(p.idTurnoOrigem || '').trim();
  const horarioCorte = String(p.horarioCorte || '').trim();
  const novaFuncao = String(p.novaFuncao || 'Patrulheiro').trim();

  if (!policial || !idTurnoOrigem || !horarioCorte) {
    return { sucesso: false, erro: 'Informe policial, turno de origem e horário do corte.' };
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheetPlantao = obterOuCriarAba_(ss, ABA_PLANTAO, CABECALHOS_PLANTAO);
    const hMapP = garantirCabecalhos_(sheetPlantao, CABECALHOS_PLANTAO);
    const sheetGuarnicao = obterOuCriarAba_(ss, ABA_GUARNICAO, CABECALHOS_GUARNICAO);
    const hMapG = garantirCabecalhos_(sheetGuarnicao, CABECALHOS_GUARNICAO);

    const dadosG = sheetGuarnicao.getLastRow() > 1 ? sheetGuarnicao.getDataRange().getValues() : [];

    // 1. Localiza linha ativa na guarnição de origem antes de qualquer escrita (idempotência)
    let linhaOrigemEncontrada = -1;
    for (let i = 1; i < dadosG.length; i++) {
      const gId = String(obterValorCol_(dadosG[i], hMapG, 'ID_Turno')).trim();
      const gPol = String(obterValorCol_(dadosG[i], hMapG, 'Policial')).trim();
      const gFim = String(obterValorCol_(dadosG[i], hMapG, 'Hora_Fim')).trim();
      if (gId === idTurnoOrigem && gPol.toLowerCase() === policial.toLowerCase() && !gFim) {
        linhaOrigemEncontrada = i + 1;
        break;
      }
    }
    if (linhaOrigemEncontrada === -1) {
      return { sucesso: false, erro: 'Policial já remanejado ou não encontrado ativo no turno de origem.' };
    }

    // 2. Valida destino existente (existência e ausência de duplicidade) antes de gravar
    let idTurnoDestino = String(p.idTurnoDestino || '').trim();
    let dataDestino = '';
    let fracaoDestino = '';
    let postoDestino = '';
    let placaDestino = '';

    if (!p.criarNovoTurnoDestino && idTurnoDestino) {
      for (let i = 1; i < dadosG.length; i++) {
        const gId = String(obterValorCol_(dadosG[i], hMapG, 'ID_Turno')).trim();
        const gPol = String(obterValorCol_(dadosG[i], hMapG, 'Policial')).trim();
        const gFim = String(obterValorCol_(dadosG[i], hMapG, 'Hora_Fim')).trim();
        if (gId === idTurnoDestino && gPol.toLowerCase() === policial.toLowerCase() && !gFim) {
          return { sucesso: false, erro: 'Este policial já está ativo no turno de destino.' };
        }
      }

      const dadosP = sheetPlantao.getDataRange().getValues();
      for (let i = 1; i < dadosP.length; i++) {
        if (String(obterValorCol_(dadosP[i], hMapP, 'ID_Turno')).trim() === idTurnoDestino) {
          dataDestino = formatarDataCelula_(obterValorCol_(dadosP[i], hMapP, 'Data_Servico'));
          fracaoDestino = String(obterValorCol_(dadosP[i], hMapP, 'Fracao') || '').trim();
          postoDestino = String(obterValorCol_(dadosP[i], hMapP, 'Posto_Equipe') || '').trim();
          placaDestino = String(obterValorCol_(dadosP[i], hMapP, 'VTR_Placa') || '').trim().toUpperCase();
          break;
        }
      }
      if (!dataDestino) {
        return { sucesso: false, erro: 'Turno de destino não encontrado.' };
      }
    }

    // 3. Define Hora_Fim como texto puro na guarnição de origem
    const colHoraFimIdx = resolverIndiceColuna_(hMapG, 'Hora_Fim');
    if (colHoraFimIdx >= 0) {
      sheetGuarnicao.getRange(linhaOrigemEncontrada, colHoraFimIdx + 1).setNumberFormat('@').setValue(horarioCorte);
    } else {
      atualizarCamposNaLinha_(sheetGuarnicao, linhaOrigemEncontrada, hMapG, { Hora_Fim: horarioCorte });
    }

    // 4. Insere no destino (novo turno ou turno existente)
    if (p.criarNovoTurnoDestino && p.novaEquipe) {
      const nova = p.novaEquipe;
      const criado = salvarUmaEquipeAssuncao_(sheetPlantao, hMapP, sheetGuarnicao, hMapG, {
        data: nova.data,
        hora: horarioCorte,
        fracao: nova.fracao,
        posto: nova.posto,
        regime: nova.regime || 'Extra',
        vtrPlaca: nova.vtrPlaca || '',
        vtrPrefixo: nova.vtrPrefixo || '',
        kmInicial: nova.kmInicial || '',
        materialCarga: nova.materialCarga || 'S/A',
        obs: nova.obs || ('Criado por remanejamento ADM às ' + horarioCorte),
        cmt: novaFuncao === 'Comandante' ? policial : (nova.cmt || ''),
        motorista: novaFuncao === 'Motorista' ? policial : (nova.motorista || ''),
        patrulheiro: novaFuncao === 'Patrulheiro' ? policial : (nova.patrulheiro || ''),
        patrulheiro2: nova.patrulheiro2 || '',
        despachante: novaFuncao === 'Despachante' ? policial : (nova.despachante || ''),
        telefone: nova.telefone || ''
      });
      idTurnoDestino = criado.idTurno;
      // Atualiza Hora_Inicio do policial recém-inserido como texto puro
      const dadosG2 = sheetGuarnicao.getDataRange().getValues();
      const colHoraIniIdx = resolverIndiceColuna_(hMapG, 'Hora_Inicio');
      for (let i = dadosG2.length - 1; i >= 1; i--) {
        if (
          String(obterValorCol_(dadosG2[i], hMapG, 'ID_Turno')).trim() === idTurnoDestino &&
          String(obterValorCol_(dadosG2[i], hMapG, 'Policial')).trim().toLowerCase() === policial.toLowerCase()
        ) {
          if (colHoraIniIdx >= 0) {
            sheetGuarnicao.getRange(i + 1, colHoraIniIdx + 1).setNumberFormat('@').setValue(horarioCorte);
          } else {
            atualizarCamposNaLinha_(sheetGuarnicao, i + 1, hMapG, { Hora_Inicio: horarioCorte });
          }
          break;
        }
      }
    } else if (idTurnoDestino) {
      const novaLinhaG = construirLinhaPorCabecalho_(hMapG, {
        ID_Turno: idTurnoDestino,
        Data_Servico: dataDestino,
        Fracao: fracaoDestino,
        VTR_Placa: placaDestino,
        Policial: policial,
        Funcao: novaFuncao,
        Pontua_Equipe_VTR: calcularPontuaVtr_(postoDestino, placaDestino, novaFuncao),
        Hora_Inicio: horarioCorte,
        Hora_Fim: ''
      });
      sheetGuarnicao.appendRow(novaLinhaG);
      const linhaInseridaG = sheetGuarnicao.getLastRow();
      ['Data_Servico', 'Hora_Inicio', 'Hora_Fim'].forEach(function (colTxt) {
        const cIdx = resolverIndiceColuna_(hMapG, colTxt);
        if (cIdx >= 0) {
          const valCel = colTxt === 'Data_Servico' ? dataDestino : (colTxt === 'Hora_Inicio' ? horarioCorte : '');
          sheetGuarnicao.getRange(linhaInseridaG, cIdx + 1).setNumberFormat('@').setValue(valCel);
        }
      });
    }

    SpreadsheetApp.flush();
    return { sucesso: true, idTurnoDestino: idTurnoDestino };
  } finally {
    lock.releaseLock();
  }
}

function salvarOperacoes_(body) {
  const ops = (body && Array.isArray(body.operacoes)) ? body.operacoes : [];
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = obterPlanilha_();
    const sheet = obterOuCriarAbaOperacoes_(ss);
    if (sheet.getLastRow() > 1) {
      sheet.getRange(2, 1, sheet.getLastRow() - 1, Math.max(4, sheet.getLastColumn())).clearContent();
    }
    const linhas = [];
    ops.forEach(function (op) {
      const nome = String(op && op.nome ? op.nome : '').trim();
      if (!nome) return;
      linhas.push([
        nome,
        formatarDataIsoCelula_(op.dataInicio),
        formatarDataIsoCelula_(op.dataFim),
        Boolean(op.ativa)
      ]);
    });
    if (linhas.length > 0) {
      sheet.getRange(2, 2, linhas.length, 2).setNumberFormat('@');
      sheet.getRange(2, 1, linhas.length, 4).setValues(linhas);
    }
    SpreadsheetApp.flush();
    return { sucesso: true, operacoesLista: obterOperacoesVigentes_(ss) };
  } finally {
    lock.releaseLock();
  }
}

// ================= MACRO VERIFICAR SELEÇÃO (PLANILHA) =================

function processarLancamentosSelecionados() {
  const ui = SpreadsheetApp.getUi();
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const range = sheet.getActiveRange();

  if (!range) {
    ui.alert('Aviso', 'Selecione o intervalo de linhas que deseja verificar.', ui.ButtonSet.OK);
    return;
  }

  const startRow = Math.max(2, range.getRow());
  const endRow = range.getLastRow();
  if (startRow > endRow) {
    ui.alert('Aviso', 'Seleção inválida ou apenas o cabeçalho foi selecionado.', ui.ButtonSet.OK);
    return;
  }

  const hMap = mapearCabecalhos_(sheet);
  const colDataHoraIdx = resolverIndiceColuna_(hMap, 'Data/Hora');
  const colDataServIdx = resolverIndiceColuna_(hMap, 'Data_Servico');
  const colOpmIdx = resolverIndiceColuna_(hMap, 'OPM');
  const colStatusSistIdx = resolverIndiceColuna_(hMap, 'STATUS_SISTEMA');
  const colOrigemIdx = resolverIndiceColuna_(hMap, 'Origem_Lancamento');

  if (colOpmIdx < 0 || (colDataHoraIdx < 0 && colDataServIdx < 0)) {
    ui.alert('Aviso', 'A aba ativa não possui cabeçalhos compatíveis com Resumo Diário.', ui.ButtonSet.OK);
    return;
  }

  const numRows = endRow - startRow + 1;
  const numCols = Math.max(sheet.getLastColumn(), CABECALHOS_RESUMO.length);
  const dados = sheet.getRange(startRow, 1, numRows, numCols).getValues();

  const grupos = {};
  for (let i = 0; i < numRows; i++) {
    const row = dados[i];
    const statusSist = colStatusSistIdx >= 0 ? String(row[colStatusSistIdx] || '').trim().toUpperCase() : '';
    if (statusSist === 'FALTANTE_AUDITORIA') continue;

    const infoChave = construirChaveAuditoria_(row, hMap);
    if (!infoChave.data || !infoChave.opm) continue;

    if (!grupos[infoChave.chave]) {
      grupos[infoChave.chave] = { data: infoChave.data, opm: infoChave.opm, posto: infoChave.posto, itens: [] };
    }
    grupos[infoChave.chave].itens.push({
      linhaReal: startRow + i,
      signature: extrairAssinaturaConteudo_(row, hMap)
    });
  }

  const linhasParaExcluir = [];
  const linhasLaranja = [];
  const divergenciasRelatorio = [];

  Object.keys(grupos).forEach(function (chave) {
    const grupo = grupos[chave];
    if (grupo.itens.length <= 1) return;

    const porAssinatura = {};
    grupo.itens.forEach(function (it) {
      if (!porAssinatura[it.signature]) porAssinatura[it.signature] = [];
      porAssinatura[it.signature].push(it);
    });
    const assinaturas = Object.keys(porAssinatura);

    if (assinaturas.length === 1) {
      // Cópias 100% idênticas: mantém a primeira e exclui as excedentes
      porAssinatura[assinaturas[0]].slice(1).forEach(function (dup) {
        linhasParaExcluir.push({
          linha: dup.linhaReal,
          data: grupo.data,
          opm: grupo.opm,
          motivo: 'Cópia 100% idêntica'
        });
      });
    } else {
      // Divergência detectada: mantém TODAS as versões em laranja para decisão do gestor
      grupo.itens.forEach(function (m) {
        linhasLaranja.push({ linha: m.linhaReal, data: grupo.data, opm: grupo.opm });
      });
      divergenciasRelatorio.push({
        data: grupo.data,
        opm: grupo.opm + (grupo.posto ? (' - ' + grupo.posto) : ''),
        qtd: grupo.itens.length
      });
    }
  });

  linhasLaranja.forEach(function (item) {
    const rangeLinha = sheet.getRange(item.linha, 1, 1, numCols);
    rangeLinha.setBackground(VERIF_CONFIG.COR_DIVERGENTE);
    rangeLinha.setFontColor(VERIF_CONFIG.COR_TEXTO_PRETO);
  });

  linhasParaExcluir.sort(function (a, b) { return b.linha - a.linha; });
  linhasParaExcluir.forEach(function (item) {
    sheet.deleteRow(item.linha);
  });

  // Inserir OPMs faltantes em vermelho marcadas com STATUS_SISTEMA = FALTANTE_AUDITORIA
  const novoEndRow = endRow - linhasParaExcluir.length;
  const novoNumRows = novoEndRow - startRow + 1;
  const inseridasInfo = [];

  if (novoNumRows > 0) {
    const novosDados = sheet.getRange(startRow, 1, novoNumRows, numCols).getValues();
    const gruposPorData = {};

    for (let i = 0; i < novoNumRows; i++) {
      const linhaReal = startRow + i;
      const row = novosDados[i];
      const info = construirChaveAuditoria_(row, hMap);
      if (!info.data) continue;

      if (!gruposPorData[info.data]) {
        gruposPorData[info.data] = { dataStr: info.data, opms: {}, linhas: [] };
      }
      if (info.opm) {
        const opmBase = info.opm === 'Morumbi' ? '4° PEL Eldorado' : info.opm;
        gruposPorData[info.data].opms[opmBase] = true;
      }
      gruposPorData[info.data].linhas.push(linhaReal);
    }

    const datasOrdenadas = Object.keys(gruposPorData).sort(function (a, b) {
      return Math.max.apply(null, gruposPorData[b].linhas) - Math.max.apply(null, gruposPorData[a].linhas);
    });

    datasOrdenadas.forEach(function (dataKey) {
      const grupo = gruposPorData[dataKey];
      const opmsFaltantes = VERIF_CONFIG.OPMS_PADRAO.filter(function (padrao) {
        return !grupo.opms[padrao];
      });

      if (opmsFaltantes.length > 0 && Object.keys(grupo.opms).length >= 1) {
        let linhaInsercao = Math.max.apply(null, grupo.linhas);
        opmsFaltantes.forEach(function (opmFaltante) {
          sheet.insertRowAfter(linhaInsercao);
          linhaInsercao++;

          if (colDataHoraIdx >= 0) {
            sheet.getRange(linhaInsercao, colDataHoraIdx + 1).setNumberFormat('@').setValue(grupo.dataStr);
          }
          if (colDataServIdx >= 0) {
            sheet.getRange(linhaInsercao, colDataServIdx + 1).setNumberFormat('@').setValue(grupo.dataStr);
          }
          if (colOpmIdx >= 0) {
            sheet.getRange(linhaInsercao, colOpmIdx + 1).setValue(opmFaltante);
          }
          if (colOrigemIdx >= 0) {
            sheet.getRange(linhaInsercao, colOrigemIdx + 1).setValue('Faltante (Verificar Seleção)');
          }
          if (colStatusSistIdx >= 0) {
            sheet.getRange(linhaInsercao, colStatusSistIdx + 1).setValue('FALTANTE_AUDITORIA');
          }

          const rangeLinha = sheet.getRange(linhaInsercao, 1, 1, numCols);
          rangeLinha.setBackground(VERIF_CONFIG.COR_FALTANTE);
          rangeLinha.setFontColor(VERIF_CONFIG.COR_TEXTO_BRANCO);
          inseridasInfo.push({ data: grupo.dataStr, opm: opmFaltante });
        });
      }
    });
  }

  let relatorio = '';
  if (linhasParaExcluir.length === 0 && divergenciasRelatorio.length === 0 && inseridasInfo.length === 0) {
    relatorio = 'Nenhuma alteração necessária.\n\nTodos os lançamentos selecionados estão regulares, sem divergências e com as 4 OPMs presentes.';
  } else {
    relatorio = '📋 RELATÓRIO DE PROCESSAMENTO\n\n';
    if (divergenciasRelatorio.length > 0) {
      relatorio += '🟠 DIVERGÊNCIAS PINTADAS DE LARANJA (' + divergenciasRelatorio.length + ' caso(s)):\n';
      divergenciasRelatorio.forEach(function (d) {
        relatorio += ' • ' + d.data + ' — ' + d.opm + ': ' + d.qtd + ' versões mantidas em laranja\n';
      });
      relatorio += '\n';
    }
    if (linhasParaExcluir.length > 0) {
      relatorio += '🗑️ CÓPIAS 100% IDÊNTICAS EXCLUÍDAS (' + linhasParaExcluir.length + '):\n';
      linhasParaExcluir.forEach(function (dup) {
        relatorio += ' • Linha original ' + dup.linha + ': ' + dup.opm + ' (' + dup.data + ')\n';
      });
      relatorio += '\n';
    }
    if (inseridasInfo.length > 0) {
      relatorio += '🔴 OPMs FALTANTES INSERIDAS EM VERMELHO (' + inseridasInfo.length + '):\n';
      inseridasInfo.forEach(function (ins) {
        relatorio += ' • ' + ins.data + ' — Criada linha para: ' + ins.opm + '\n';
      });
    }
  }

  ui.alert('Resumo das Alterações', relatorio, ui.ButtonSet.OK);
}

function obterOuCriarAba_(ss, nome, cabecalhos) {
  let sheet = ss.getSheetByName(nome);
  if (!sheet) {
    sheet = ss.insertSheet(nome);
    sheet.appendRow(cabecalhos);
  }
  return sheet;
}

function formatarDataCelula_(valor) {
  if (valor instanceof Date && !isNaN(valor.getTime())) {
    return Utilities.formatDate(valor, FUSO_HORARIO, 'dd/MM/yyyy');
  }
  return String(valor || '');
}
