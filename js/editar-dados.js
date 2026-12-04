(function () {

    if (!buscarPacienteLogado()) {
        return;
    }

    const cartaoDados = document.querySelector("#secaoPerfil .dadosPaciente");
    const acoesPerfil = document.getElementById("acoesPerfil");
    const botaoEditar = document.getElementById("botaoEditarDados");

    const formularioEdicao = document.getElementById("formularioEdicao");
    const campoNome = document.getElementById("editarNome");
    const campoTelefone = document.getElementById("editarTelefone");
    const campoNascimento = document.getElementById("editarNascimento");

    const botaoSalvar = document.getElementById("salvarEdicao");
    const botaoCancelar = document.getElementById("cancelarEdicao");
    const mensagem = document.getElementById("mensagemEdicao");

    const perfilNome = document.getElementById("perfilNome");
    const perfilNascimento = document.getElementById("perfilNascimento");
    const perfilTelefone = document.getElementById("perfilTelefone");
    const boasVindas = document.getElementById("boasVindas");

    function dataDeHoje() {

        const hoje = new Date();

        return hoje.getFullYear() + "-" +
            String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
            String(hoje.getDate()).padStart(2, "0");

    }

    function mostrarMensagem(texto, tipo) {

        mensagem.textContent = texto;

        mensagem.className = "mensagem-edicao " +
            (tipo === "erro" ? "mensagem-erro" : "mensagem-sucesso");

    }

    function limparMensagem() {

        mensagem.textContent = "";
        mensagem.className = "mensagem-edicao";

    }

    function atualizarTela(paciente) {

        perfilNome.textContent = paciente.nome;
        perfilNascimento.textContent = formatarDataNascimento(paciente.nascimento);
        perfilTelefone.textContent = formatarTelefone(paciente.telefone);

        boasVindas.textContent = "Olá, " + paciente.nome.split(" ")[0] + "!";

    }

    function abrirEdicao() {

        const paciente = buscarPacienteLogado();

        campoNome.value = paciente.nome;
        campoTelefone.value = paciente.telefone;
        campoNascimento.value = paciente.nascimento;
        campoNascimento.max = dataDeHoje();

        limparMensagem();

        cartaoDados.classList.add("oculto");
        acoesPerfil.classList.add("oculto");
        formularioEdicao.classList.remove("oculto");

        campoNome.focus();

    }

    function fecharEdicao() {

        formularioEdicao.classList.add("oculto");
        cartaoDados.classList.remove("oculto");
        acoesPerfil.classList.remove("oculto");

    }

    function salvarEdicao() {

        const nome = campoNome.value.trim().replace(/\s+/g, " ");
        const telefone = campoTelefone.value.replace(/\D/g, "");
        const nascimento = campoNascimento.value;

        if (!nome) {
            mostrarMensagem("Por favor, informe seu nome.", "erro");
            return;
        }

        if (!telefone) {
            mostrarMensagem("Por favor, informe seu telefone.", "erro");
            return;
        }

        if (telefone.length < 10 || telefone.length > 11) {
            mostrarMensagem("Telefone inválido. Informe o DDD e o número.", "erro");
            return;
        }

        if (!nascimento) {
            mostrarMensagem("Informe sua data de nascimento.", "erro");
            return;
        }

        if (nascimento > dataDeHoje()) {
            mostrarMensagem("A data de nascimento não pode ser futura.", "erro");
            return;
        }

        const logado = buscarPacienteLogado();
        const pacientes = buscarPacientes();

        const posicao = pacientes.findIndex(function (paciente) {
            return paciente.cpf === logado.cpf;
        });

        if (posicao === -1) {
            mostrarMensagem("Não foi possível localizar seu cadastro. Entre novamente.", "erro");
            return;
        }

        pacientes[posicao].nome = nome;
        pacientes[posicao].telefone = telefone;
        pacientes[posicao].nascimento = nascimento;

        salvarPacientes(pacientes);

        const atualizado = Object.assign({}, logado, {
            nome: nome,
            telefone: telefone,
            nascimento: nascimento
        });

        salvarPacienteLogado(atualizado);

        if (typeof pacienteLogado !== "undefined" && pacienteLogado) {
            Object.assign(pacienteLogado, {
                nome: nome,
                telefone: telefone,
                nascimento: nascimento
            });
        }

        atualizarTela(atualizado);
        fecharEdicao();

        mostrarMensagem("Dados atualizados com sucesso!", "sucesso");

    }

    botaoEditar.addEventListener("click", abrirEdicao);

    botaoSalvar.addEventListener("click", salvarEdicao);

    botaoCancelar.addEventListener("click", function () {

        limparMensagem();
        fecharEdicao();

    });

})();