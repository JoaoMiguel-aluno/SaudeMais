
/* ========================================
   SAÚDE+ - PAINEL DO PACIENTE
======================================== */

// ========================================
// 1. RECUPERAR PACIENTE LOGADO
// ========================================

const pacienteLogado = buscarPacienteLogado();

if (!pacienteLogado) {

    // Se não houver paciente logado, voltar ao login
    window.location.href = "login.html";

} else {

    iniciarPainelPaciente();

}


// ========================================
// 2. INICIAR PAINEL
// ========================================

function iniciarPainelPaciente() {

    // Elementos principais
    const painelDoPaciente = document.getElementById("painelDoPaciente");
    const telaAgendamento = document.getElementById("telaAgendamento");

    const boasVindas = document.getElementById("boasVindas");

    // Perfil
    const perfilNome = document.getElementById("perfilNome");
    const perfilCPF = document.getElementById("perfilCPF");
    const perfilNascimento = document.getElementById("perfilNascimento");
    const perfilTelefone = document.getElementById("perfilTelefone");

    // Menu
    const menuInicio = document.getElementById("menuInicio");
    const menuAgendamentos = document.getElementById("menuAgendamentos");
    const menuPerfil = document.getElementById("menuPerfil");
    const menuSuporte = document.getElementById("menuSuporte");
    const menuAvaliacao = document.getElementById("menuAvaliacao");

    const botaoAgendar = document.getElementById("agendarConsulta");
    const botaoSair = document.getElementById("sair");

    // Seções
    const secoes = [
        "secaoInicio",
        "secaoAgendamentos",
        "secaoPerfil",
        "secaoSuporte",
        "secaoAvaliacao"
    ];

    // Agendamento
    const especialidade = document.getElementById("especialidade");
    const unidadeSaude = document.getElementById("unidadeSaude");
    const dataAgendamento = document.getElementById("dataAgendamento");
    const horariosDisponiveis = document.getElementById("horariosDisponiveis");

    const botaoConfirmarAgendamento = document.getElementById("confirmarAgendamento");
    const botaoVoltarPainel = document.getElementById("voltarPainel");
    const mensagemAgendamento = document.getElementById("mensagemAgendamento");

    // Resumo da consulta
    const detalhesConsulta = document.getElementById("detalhesConsulta");
    const consultaEspecialidade = document.getElementById("consultaEspecialidade");
    const consultaUnidade = document.getElementById("consultaUnidade");
    const consultaData = document.getElementById("consultaData");
    const consultaHorario = document.getElementById("consultaHorario");
    const consultaSenha = document.getElementById("consultaSenha");

    // Listas do histórico de consultas
    const listaProximasConsultas = document.getElementById("listaProximasConsultas");
    const listaConsultasAnteriores = document.getElementById("listaConsultasAnteriores");

    const botaoNovoAgendamento = document.getElementById("botaoNovoAgendamento");
    const botaoVerAgendamentos = document.getElementById("botaoVerAgendamentos");
    const botaoNovoAgendamentoLista = document.getElementById("novoAgendamentoLista");

    // Avaliação
    const notaAvaliacao = document.getElementById("notaAvaliacao");
    const comentarioAvaliacao = document.getElementById("comentarioAvaliacao");
    const botaoEnviarAvaliacao = document.getElementById("enviarAvaliacao");
    const mensagemAvaliacao = document.getElementById("mensagemAvaliacao");


    // ========================================
    // 3. MOSTRAR DADOS DO PACIENTE
    // ========================================

    const primeiroNome = pacienteLogado.nome.split(" ")[0];

    boasVindas.textContent = "Olá, " + primeiroNome + "!";

    perfilNome.textContent = pacienteLogado.nome;
    perfilCPF.textContent = formatarCPF(pacienteLogado.cpf);
    perfilNascimento.textContent = formatarDataNascimento(pacienteLogado.nascimento);
    perfilTelefone.textContent = formatarTelefone(pacienteLogado.telefone);


    // ========================================
    // 4. FUNÇÃO PARA MOSTRAR SEÇÕES
    // ========================================

    function mostrarSecao(id) {

        // Esconder todas as seções
        secoes.forEach(function(secao) {

            document.getElementById(secao).classList.add("oculto");

        });

        // Mostrar a seção escolhida
        document.getElementById(id).classList.remove("oculto");

    }


    // ========================================
    // 5. ABRIR AS SEÇÕES DO MENU
    // ========================================

    menuInicio.addEventListener("click", function() {

        mostrarSecao("secaoInicio");

    });

    menuAgendamentos.addEventListener("click", function() {

        mostrarSecao("secaoAgendamentos");

        mostrarListaAgendamentos();

    });

    menuPerfil.addEventListener("click", function() {

        mostrarSecao("secaoPerfil");

    });

    menuSuporte.addEventListener("click", function() {

        mostrarSecao("secaoSuporte");

    });

    menuAvaliacao.addEventListener("click", function() {

        mostrarSecao("secaoAvaliacao");

    });


    // ========================================
    // 6. ABRIR FORMULÁRIO DE AGENDAMENTO
    // ========================================

    function abrirAgendamento() {

        painelDoPaciente.classList.add("oculto");
        telaAgendamento.classList.remove("oculto");

        mensagemAgendamento.textContent = "";

        especialidade.value = "";
        unidadeSaude.value = "";
        dataAgendamento.value = "";
        horariosDisponiveis.innerHTML =
            '<option value="">Selecione primeiro a unidade e a data</option>';

    }

    botaoAgendar.addEventListener("click", abrirAgendamento);

    botaoNovoAgendamento.addEventListener("click", abrirAgendamento);

    botaoNovoAgendamentoLista.addEventListener("click", abrirAgendamento);


    // ========================================
    // 7. VOLTAR AO PAINEL
    // ========================================

    function voltarPainel() {

        telaAgendamento.classList.add("oculto");
        painelDoPaciente.classList.remove("oculto");

        mostrarSecao("secaoInicio");

        mensagemAgendamento.textContent = "";

        mostrarDetalhesConsulta();
        mostrarListaAgendamentos();

    }

    botaoVoltarPainel.addEventListener("click", voltarPainel);


    botaoVerAgendamentos.addEventListener("click", function() {

        mostrarSecao("secaoAgendamentos");

        mostrarListaAgendamentos();

    });


    // ========================================
    // 8. ENCERRAR SESSÃO
    // ========================================

    botaoSair.addEventListener("click", function() {

        encerrarSessao();

        window.location.href = "login.html";

    });


    // ========================================
    // 9. BUSCAR AGENDAMENTOS DO PACIENTE
    // ========================================

    function buscarAgendamentosPaciente() {

        const agendamentos = buscarAgendamentos();

        return agendamentos.filter(function(consulta) {

            return consulta.cpfPaciente === pacienteLogado.cpf;

        });

    }


    // ========================================
    // 10. GERAR SENHA DO AGENDAMENTO
    // ========================================

    function gerarSenhaAgendamento() {

        let codigo;

        do {

            codigo = "SAU-" + Math.floor(100000 + Math.random() * 900000);

        } while (
            buscarAgendamentos().some(function(consulta) {
                return consulta.senha === codigo;
            })
        );

        return codigo;

    }


    // ========================================
    // 11. MOSTRAR RESUMO DA CONSULTA
    // ========================================

    function mostrarDetalhesConsulta() {

        const consultas = buscarAgendamentosPaciente();

        if (consultas.length === 0) {

            detalhesConsulta.classList.add("oculto");
            return;

        }

        // Mostrar o agendamento mais recente
        const consultaPaciente = consultas[consultas.length - 1];

        consultaEspecialidade.textContent = consultaPaciente.especialidade;
        consultaUnidade.textContent = consultaPaciente.unidade;
        consultaData.textContent = formatarDataNascimento(consultaPaciente.data);
        consultaHorario.textContent = consultaPaciente.horario;

        if (consultaSenha) {
            consultaSenha.textContent = consultaPaciente.senha || "Não informado";
        }

        detalhesConsulta.classList.remove("oculto");

    }


    // ========================================
    // 12. HISTÓRICO DE CONSULTAS
    // ========================================

    function criarCartaoConsulta(consulta, statusTexto, classeStatus) {

        const cartao = document.createElement("article");
        cartao.className = "cartao-agendamento";

        const cabecalho = document.createElement("div");
        cabecalho.className = "cabecalho-cartao-consulta";

        const titulo = document.createElement("h3");
        titulo.textContent = consulta.especialidade || "Consulta";

        const status = document.createElement("span");
        status.className = "status-consulta " + classeStatus;
        status.textContent = statusTexto;
        cabecalho.append(titulo, status);

        const unidade = document.createElement("p");
        unidade.textContent = "UBS: " + (consulta.unidade || "Não informada");

        const data = document.createElement("p");
        data.textContent = "Data: " + formatarDataNascimento(consulta.data);

        const horario = document.createElement("p");
        horario.textContent = "Horário: " + (consulta.horario || "Não informado");

        const senha = document.createElement("p");
        senha.textContent = "Senha: " + (consulta.senha || "Não informada");

        cartao.append(cabecalho, unidade, data, horario, senha);
        return cartao;

    }

    function mostrarEstadoVazio(container, titulo, descricao) {
        const estado = document.createElement("div");
        estado.className = "estado-vazio";

        const icone = document.createElement("span");
        icone.textContent = "▣";
        const tituloElemento = document.createElement("h3");
        tituloElemento.textContent = titulo;
        const texto = document.createElement("p");
        texto.textContent = descricao;

        estado.append(icone, tituloElemento, texto);
        container.appendChild(estado);
    }

    function mostrarListaAgendamentos() {

        listaProximasConsultas.innerHTML = "";
        listaConsultasAnteriores.innerHTML = "";

        const hoje = new Date();
        const hojeISO = hoje.getFullYear() + "-" +
            String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
            String(hoje.getDate()).padStart(2, "0");

        const consultas = buscarAgendamentosPaciente();
        const proximas = consultas
            .filter(function(consulta) { return consulta.data >= hojeISO; })
            .sort(function(a, b) {
                return (a.data + (a.horario || "00:00")).localeCompare(b.data + (b.horario || "00:00"));
            });
        const anteriores = consultas
            .filter(function(consulta) { return consulta.data < hojeISO; })
            .sort(function(a, b) {
                return (b.data + (b.horario || "00:00")).localeCompare(a.data + (a.horario || "00:00"));
            });

        if (proximas.length === 0) {
            mostrarEstadoVazio(listaProximasConsultas, "Nenhuma consulta próxima", "Você não possui consultas futuras agendadas.");
        } else {
            proximas.forEach(function(consulta) {
                listaProximasConsultas.appendChild(criarCartaoConsulta(consulta, "Agendada", "status-agendada"));
            });
        }

        if (anteriores.length === 0) {
            mostrarEstadoVazio(listaConsultasAnteriores, "Nenhuma consulta anterior", "Suas consultas anteriores aparecerão aqui automaticamente.");
        } else {
            anteriores.forEach(function(consulta) {
                // A data passada, sozinha, nunca confirma comparecimento.
                const statusRegistrado = String(consulta.status || "").trim().toLowerCase();
                const realizada = ["realizada", "compareceu", "concluida", "concluída"].includes(statusRegistrado);
                listaConsultasAnteriores.appendChild(
                    criarCartaoConsulta(consulta, realizada ? "Realizada" : "Não realizada", realizada ? "status-realizada" : "status-nao-realizada")
                );
            });
        }

    }


    // ========================================
    // 13. GERAR HORÁRIOS DISPONÍVEIS
    // ========================================

    function gerarHorariosDisponiveis() {

        const unidadeSelecionada = unidadeSaude.value;
        const dataSelecionada = dataAgendamento.value;

        horariosDisponiveis.innerHTML = "";

        if (!unidadeSelecionada || !dataSelecionada) {

            horariosDisponiveis.innerHTML =
                '<option value="">Selecione primeiro a unidade e a data</option>';

            return;

        }

        const dataEscolhida = new Date(dataSelecionada + "T00:00:00");

        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);

        if (dataEscolhida < hoje) {

            horariosDisponiveis.innerHTML =
                '<option value="">Escolha uma data futura</option>';

            return;

        }

        // Não permitir agendamento aos domingos
        if (dataEscolhida.getDay() === 0) {

            horariosDisponiveis.innerHTML =
                '<option value="">Não há agendamentos aos domingos</option>';

            return;

        }

        const agendamentos = buscarAgendamentos();

        // Criar horários de 08:00 até 17:00
        for (let hora = 8; hora <= 17; hora++) {

            for (let minuto of [0, 30]) {

                // Não criar 17:30
                if (hora === 17 && minuto === 30) {
                    continue;
                }

                let horario =
                    String(hora).padStart(2, "0") + ":" +
                    String(minuto).padStart(2, "0");

                // Verificar se o horário já está ocupado
                let ocupado = agendamentos.some(function(consulta) {

                    return consulta.data === dataSelecionada &&
                        consulta.horario === horario &&
                        consulta.unidade ===
                        unidadeSaude.options[unidadeSaude.selectedIndex].text;

                });

                // Verificar se o horário já passou, caso seja hoje
                let horarioPassado = false;

                const agora = new Date();

                if (dataSelecionada ===
                    agora.getFullYear() + "-" +
                    String(agora.getMonth() + 1).padStart(2, "0") + "-" +
                    String(agora.getDate()).padStart(2, "0")) {

                    const horaAtual =
                        agora.getHours() * 60 + agora.getMinutes();

                    const minutosHorario = hora * 60 + minuto;

                    if (minutosHorario <= horaAtual) {
                        horarioPassado = true;
                    }

                }

                const opcao = document.createElement("option");

                opcao.value = horario;

                if (ocupado) {

                    opcao.textContent = horario + " - Indisponível";
                    opcao.disabled = true;

                } else if (horarioPassado) {

                    opcao.textContent = horario + " - Horário passado";
                    opcao.disabled = true;

                } else {

                    opcao.textContent = horario + " - Disponível";

                }

                horariosDisponiveis.appendChild(opcao);

            }

        }

        // Selecionar a primeira opção
        horariosDisponiveis.selectedIndex = 0;

    }


    // Atualizar horários quando a unidade ou data mudar
    unidadeSaude.addEventListener("change", gerarHorariosDisponiveis);

    dataAgendamento.addEventListener("change", gerarHorariosDisponiveis);


    // ========================================
    // 14. CONFIRMAR AGENDAMENTO
    // ========================================

    botaoConfirmarAgendamento.addEventListener("click", function() {

        const especialidadeSelecionada = especialidade.value;
        const dataSelecionada = dataAgendamento.value;
        const horarioSelecionado = horariosDisponiveis.value;
        const unidadeSelecionada = unidadeSaude.value;

        if (!especialidadeSelecionada ||
            !dataSelecionada ||
            !horarioSelecionado ||
            !unidadeSelecionada) {

            mensagemAgendamento.textContent =
                "Por favor, preencha todos os campos.";

            return;

        }

        const agendamentos = buscarAgendamentos();

        const nomeUnidade =
            unidadeSaude.options[unidadeSaude.selectedIndex].text;

        // Conferir novamente se o horário está ocupado
        const horarioOcupado = agendamentos.some(function(consulta) {

            return consulta.data === dataSelecionada &&
                consulta.horario === horarioSelecionado &&
                consulta.unidade === nomeUnidade;

        });

        if (horarioOcupado) {

            mensagemAgendamento.textContent =
                "Esse horário já foi ocupado. Escolha outro.";

            gerarHorariosDisponiveis();

            return;

        }

        // Criar novo agendamento
        const novoAgendamento = {

            cpfPaciente: pacienteLogado.cpf,

            especialidade:
                especialidade.options[especialidade.selectedIndex].text,

            unidade: nomeUnidade,

            data: dataSelecionada,

            horario: horarioSelecionado,

            senha: gerarSenhaAgendamento(),

            status: "Confirmado"

        };

        // Salvar agendamento
        agendamentos.push(novoAgendamento);

        salvarAgendamentos(agendamentos);

        mensagemAgendamento.textContent =
            "Consulta agendada com sucesso! Sua senha é: " +
            novoAgendamento.senha;

        // Atualizar informações
        mostrarDetalhesConsulta();
        mostrarListaAgendamentos();

        // Atualizar horários disponíveis
        gerarHorariosDisponiveis();

    });


    // ========================================
    // 15. ENVIAR AVALIAÇÃO
    // ========================================

    botaoEnviarAvaliacao.addEventListener("click", function() {

        const nota = notaAvaliacao.value;
        const comentario = comentarioAvaliacao.value.trim();

        if (!nota) {

            mensagemAvaliacao.textContent =
                "Selecione uma nota para avaliar o aplicativo.";

            return;

        }

        const avaliacoes = buscarAvaliacoes();

        const novaAvaliacao = {

            cpfPaciente: pacienteLogado.cpf,

            nota: nota,

            comentario: comentario,

            data: new Date().toISOString()

        };

        avaliacoes.push(novaAvaliacao);

        salvarAvaliacoes(avaliacoes);

        mensagemAvaliacao.textContent =
            "Obrigado! Sua avaliação foi enviada.";

        notaAvaliacao.value = "";
        comentarioAvaliacao.value = "";

    });


    // ========================================
    // 16. CONFIGURAÇÕES INICIAIS
    // ========================================

    // Garantir que o painel seja exibido
    painelDoPaciente.classList.remove("oculto");
    telaAgendamento.classList.add("oculto");

    mostrarSecao("secaoInicio");

    mostrarDetalhesConsulta();
    mostrarListaAgendamentos();

    // Impedir escolha de datas anteriores a hoje
    const hoje = new Date();

    const dataMinima =
        hoje.getFullYear() + "-" +
        String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoje.getDate()).padStart(2, "0");

    dataAgendamento.min = dataMinima;

}
