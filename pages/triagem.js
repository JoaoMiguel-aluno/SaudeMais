/* Saúde+ | Triagem Virtual — triagem.js
   JavaScript puro. Nada é enviado nem salvo: tudo roda no navegador. */
(function () {
  'use strict';

  var raiz = document.getElementById('tv-modulo');
  if (!raiz) return;

  var $ = function (id) { return document.getElementById(id); };
  var TELAS = ['tv-tela-inicio', 'tv-tela-sintomas', 'tv-tela-perguntas', 'tv-tela-resultado'];

  /* ---------- Navegação entre telas ---------- */
  function irPara(id) {
    TELAS.forEach(function (t) { $(t).hidden = (t !== id); });
    var alvo = $(id).querySelector('.tv-subtitulo') || $('tv-titulo');
    alvo.focus({ preventScroll: true });
    raiz.scrollIntoView({ block: 'start' });
  }

  /* ---------- Resultados ---------- */
  var RESULTADOS = {
    emergencia: {
      classe: 'tv-resultado-emergencia',
      destino: 'Emergência Hospitalar',
      motivo: 'Foram identificados sinais de gravidade que precisam de atendimento imediato.'
    },
    upa: {
      classe: 'tv-resultado-upa',
      destino: 'UPA / Pronto Atendimento',
      motivo: 'Não foram identificados sinais de emergência, mas o que você informou indica que é melhor ser avaliado(a) com urgência.'
    },
    ubs: {
      classe: 'tv-resultado-ubs',
      destino: 'UBS (Unidade Básica de Saúde)',
      motivo: 'Pelo que você informou, não foram identificados sinais de urgência. Seu caso pode ser avaliado na atenção básica.'
    },
    insuficiente: {
      classe: 'tv-resultado-insuficiente',
      destino: 'Avaliação Presencial (UBS)',
      motivo: 'As informações foram insuficientes para classificar a gravidade. Por isso, recomendamos uma avaliação presencial em uma UBS, onde um profissional poderá avaliar você.'
    }
  };

  function juntar(lista) {
    return lista.length < 2 ? lista.join('') : lista.slice(0, -1).join(', ') + ' e ' + lista[lista.length - 1];
  }

  function mostrarResultado(analise) {
    var r = RESULTADOS[analise.destino];
    var emergencia = analise.destino === 'emergencia';
    var sinais = analise.sinais.slice(0, 4);

    $('tv-cartao-resultado').className = 'tv-cartao ' + r.classe;
    $('tv-resultado-destino').textContent = r.destino;
    $('tv-resultado-motivo').textContent = r.motivo;
    $('tv-resultado-sinais').textContent = sinais.length ? 'Pontos considerados: ' + juntar(sinais) + '.' : '';
    $('tv-resultado-sinais').hidden = !sinais.length;
    $('tv-caixa-emergencia').hidden = !emergencia;
    $('tv-aviso-piora').hidden = emergencia;
    irPara('tv-tela-resultado');
  }

  /* ---------- Opção 1: texto livre ---------- */
  function normalizar(texto) {
    return String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }

  // Cada item: [expressão (texto já normalizado), rótulo mostrado ao paciente].
  // Atenção: a busca é por palavras-chave e não entende negação ("sem falta de ar"
  // também dispara). Para segurança, aceitamos errar para o lado da urgência.
  var SINAIS_TEXTO = {
    emergencia: [
      [/falta de ar|\bsem ar\b(?! condicionado)|sufoc/, 'falta de ar'],
      [/dificuldade[^.,;!?]{0,12}respirar|nao (consigo|estou conseguindo) respirar/, 'dificuldade para respirar'],
      [/\b(dor|dores|aperto|pressao)\b[^.,;!?]{0,20}peito|peito apertad/, 'dor ou aperto no peito'],
      [/desmai|desacordad/, 'desmaio'],
      [/inconscien/, 'inconsciência'],
      [/sangramento[^.,;!?]{0,15}(intenso|forte|muito|grande)|sangrando muito|muito sangue|sangue[^.,;!?]{0,12}nao (para|estanca)/, 'sangramento intenso'],
      [/convuls/, 'convulsão']
    ],
    upa: [
      [/febre[^.,;!?]{0,12}(alta|39|40)/, 'febre alta'],
      [/\bdor(es)?\b[^.,;!?]{0,25}(forte|intensa|insuportavel)|forte dor|muita dor|muitas dores/, 'dor forte'],
      [/vomit/, 'vômito'],
      [/tontur|\bton(to|ta)\b/, 'tontura'],
      [/\bcort(e|ei|ou|ado|ada)\b/, 'corte']
    ],
    ubs: [
      [/dor de cabeca/, 'dor de cabeça'],
      [/dor leve/, 'dor leve'],
      [/coriza|nariz entupido/, 'coriza'],
      [/gripe|resfriad/, 'gripe ou resfriado'],
      [/dor no corpo/, 'dor no corpo'],
      [/mal[ -]?estar/, 'mal-estar'],
      [/febre/, 'febre'],
      [/tosse/, 'tosse']
    ]
  };

  function analisarTexto(bruto) {
    var t = normalizar(bruto);
    // Vazio ou curto demais: não dá para classificar, e isso não bloqueia o paciente.
    if (t.replace(/[^a-z0-9]/g, '').length < 5) return { destino: 'insuficiente', sinais: [] };

    var ordem = ['emergencia', 'upa', 'ubs']; // o mais grave tem prioridade
    for (var i = 0; i < ordem.length; i++) {
      var achados = SINAIS_TEXTO[ordem[i]]
        .filter(function (s) { return s[0].test(t); })
        .map(function (s) { return s[1]; });
      if (achados.length) return { destino: ordem[i], sinais: achados };
    }
    return { destino: 'insuficiente', sinais: [] };
  }

  /* ---------- Opção 2: "Não sei informar" ---------- */
  function lerRespostas() {
    var r = {};
    ['gravidade', 'respirar', 'sangramento', 'dor', 'inicio', 'imediato'].forEach(function (campo) {
      var marcada = raiz.querySelector('input[name="tv-' + campo + '"]:checked');
      r[campo] = marcada ? marcada.value : ''; // em branco = não soube responder
    });
    return r;
  }

  function analisarRespostas(r) {
    var graves = [];
    if (r.respirar === 'sim') graves.push('dificuldade para respirar');
    if (r.sangramento === 'sim') graves.push('sangramento intenso');
    if (r.gravidade === 'grave' && r.imediato === 'sim') graves.push('problema considerado grave com necessidade de atendimento imediato');
    if (graves.length) return { destino: 'emergencia', sinais: graves };

    var urgentes = [];
    if (r.dor === 'sim') urgentes.push('dor muito forte');
    if (r.gravidade === 'grave') urgentes.push('problema considerado grave');
    if (r.imediato === 'sim') urgentes.push('necessidade de atendimento imediato');
    if (r.gravidade === 'moderado' && r.inicio === 'agora') urgentes.push('problema moderado que começou agora');
    if (urgentes.length) return { destino: 'upa', sinais: urgentes };

    // Sem sinais de urgência: só indica UBS se houver respostas suficientes,
    // incluindo "Não" explícito para respiração, sangramento e dor.
    var respondidas = Object.keys(r).filter(function (k) { return r[k]; }).length;
    if (respondidas < 4 || !r.respirar || !r.sangramento || !r.dor) return { destino: 'insuficiente', sinais: [] };
    return { destino: 'ubs', sinais: [] };
  }

  /* ---------- Eventos ---------- */
  $('tv-btn-sintomas').addEventListener('click', function () { irPara('tv-tela-sintomas'); });
  $('tv-btn-naosei').addEventListener('click', function () { irPara('tv-tela-perguntas'); });
  $('tv-btn-voltar-sintomas').addEventListener('click', function () { irPara('tv-tela-inicio'); });
  $('tv-btn-voltar-perguntas').addEventListener('click', function () { irPara('tv-tela-inicio'); });

  // FUTURO (voz): a transcrição deve apenas preencher #tv-texto-sintomas; o resto não muda.
  $('tv-tela-sintomas').addEventListener('submit', function (e) {
    e.preventDefault();
    mostrarResultado(analisarTexto($('tv-texto-sintomas').value));
  });
  $('tv-tela-perguntas').addEventListener('submit', function (e) {
    e.preventDefault();
    mostrarResultado(analisarRespostas(lerRespostas()));
  });

  $('tv-btn-refazer').addEventListener('click', function () {
    $('tv-tela-sintomas').reset();
    $('tv-tela-perguntas').reset();
    irPara('tv-tela-inicio');
  });
})();