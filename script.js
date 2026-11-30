

 // ========================================
 // ELEMENTOS DO HTML
 // ========================================

const botaoEntrar = document.getElementById("entrar");
const botaoCadastro = document.getElementById("irCadastro");
const botaoVoltar = document.getElementById("voltarLogin");

const cpfLogin = document.getElementById("cpfLogin");
const senhaLogin = document.getElementById("senhaLogin");
const mensagem = document.getElementById("mensagem");

const telaLogin = document.getElementById("telaLogin");
const telaCadastro = document.getElementById("telaCadastro");
const painelDoPaciente = document.getElementById("painelDoPaciente");

const boasVindas = document.getElementById("boasVindas");

const perfilNome = document.getElementById("perfilNome");
const perfilCPF = document.getElementById("perfilCPF");
const perfilNascimento = document.getElementById("perfilNascimento");
const perfilTelefone = document.getElementById("perfilTelefone");

const botaoSair = document.getElementById("sair");
const botaoAgendar = document.getElementById("agendarConsulta");

const telaAgendamento = document.getElementById("telaAgendamento");

const botaoConfirmarAgendamento = document.getElementById("confirmarAgendamento");
const mensagemAgendamento = document.getElementById("mensagemAgendamento");
const especialidade = document.getElementById("especialidade");
const dataAgendamento = document.getElementById("dataAgendamento");
const horariosDisponiveis = document.getElementById("horariosDisponiveis");
const unidadeSaude = document.getElementById("unidadeSaude");
const botaoVoltarPainel = document.getElementById("voltarPainel");

const detalhesConsulta = document.getElementById("detalhesConsulta");
const consultaEspecialidade = document.getElementById("consultaEspecialidade");
const consultaUnidade = document.getElementById("consultaUnidade");
const consultaData = document.getElementById("consultaData");
const consultaHorario = document.getElementById("consultaHorario");

/*CLIENTES CADASTRADOS */
let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];
/* AGENDAMENTOS REALIZADOS */
let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
/* PACIENTE ATUALMENTE LOGADO */
let pacienteLogado = null;
// ========================================
// ELEMENTOS DO CADASTRO
// ========================================

const nomeCadastro = document.getElementById("nomeCadastro");
const cpfCadastro = document.getElementById("cpfCadastro");
const dataNascimentoCadastro = document.getElementById("dataNascimentoCadastro");
const cnsCadastro = document.getElementById("cnsCadastro");
const telefoneCadastro = document.getElementById("telefoneCadastro");
const senhaCadastro = document.getElementById("senhaCadastro");

const botaoCadastrar = document.getElementById("cadastrar");


// ========================================
// FUNÇÃO PARA MOSTRAR TELAS
// ========================================

function mostrarTela(id) {

    telaLogin.classList.add("oculto");
    telaCadastro.classList.add("oculto");
    painelDoPaciente.classList.add("oculto");
    telaAgendamento.classList.add("oculto");

    document.getElementById(id).classList.remove("oculto");

    mensagem.textContent = "";

}


// ========================================
// BOTÃO ENTRAR
// ========================================

botaoEntrar.addEventListener("click", function() {

    let cpf = cpfLogin.value.replace(/\D/g, "");
    let senha = senhaLogin.value;

    if (!cpf || !senha) {

        mensagem.textContent = "Digite seu CPF e senha para continuar.";
        return;

    }

    /*Procurar paciente cadastrado */
let pacienteEncontrado = pacientes.find(function(paciente) {
        return paciente.cpf === cpf && paciente.senha === senha;
    });

    if (!pacienteEncontrado) {
        mensagem.textContent = "CPF ou senha incorretos.";
        return;
    }
pacienteLogado = pacienteEncontrado;
mostrarDetalhesConsulta();
    // ENTRAR NO PAINEL
    mostrarTela("painelDoPaciente");
    let primeiroNome = pacienteEncontrado.nome.split(" ")[0];
    boasVindas.textContent = "Olá, " + primeiroNome + "!";
    perfilNome.textContent = pacienteEncontrado.nome;
    perfilCPF.textContent = formatarCPF(pacienteEncontrado.cpf);
    perfilNascimento.textContent = formatarDataNascimento(pacienteEncontrado.nascimento);
    perfilTelefone.textContent = formatarTelefone(pacienteEncontrado.telefone);

    cpfLogin.value = "";
    senhaLogin.value = "";

});

// ========================================
// ABRIR CADASTRO
// ========================================

botaoCadastro.addEventListener("click", function() {

    mostrarTela("telaCadastro");

});


// ========================================
// VOLTAR PARA LOGIN
// ========================================

botaoVoltar.addEventListener("click", function() {

    mostrarTela("telaLogin");

});


// ========================================
// FUNÇÃO PARA VALIDAR CPF
// ========================================

function validarCPF(cpf) {

    cpf = cpf.replace(/\D/g, "");

    if (cpf.length !== 11) return false;

    // Impede CPFs com números repetidos
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;

    // Primeiro dígito verificador
    for (let i = 0; i < 9; i++) {

        soma += Number(cpf[i]) * (10 - i);

    }

    let resto = (soma * 10) % 11;

    if (resto === 10) resto = 0;

    if (resto !== Number(cpf[9])) return false;

    soma = 0;

    // Segundo dígito verificador
    for (let i = 0; i < 10; i++) {

        soma += Number(cpf[i]) * (11 - i);

    }

    resto = (soma * 10) % 11;

    if (resto === 10) resto = 0;

    return resto === Number(cpf[10]);

}


// ========================================
// BOTÃO CADASTRAR
// ========================================

botaoCadastrar.addEventListener("click", function() {

    // Capturar dados
    let nome = nomeCadastro.value.trim();
    let cpf = cpfCadastro.value.trim();
    let nascimento = dataNascimentoCadastro.value;
    let cns = cnsCadastro.value.trim();
    let telefone = telefoneCadastro.value.trim();
    let senha = senhaCadastro.value;

    // Verificar nome
    if (!nome) {

        mensagem.textContent = "Por favor, informe seu nome.";
        return;

    }

    // Verificar CPF
    if (!validarCPF(cpf)) {

        mensagem.textContent = "CPF inválido.";
        return;

    }

    // Verificar nascimento
    if (!nascimento) {

        mensagem.textContent = "Informe sua data de nascimento.";
        return;

    }

    // Verificar se a data não é futura
    const hoje = new Date();

    const dataAtual =
        hoje.getFullYear() + "-" +
        String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoje.getDate()).padStart(2, "0");

    if (nascimento > dataAtual) {

        mensagem.textContent = "A data de nascimento não pode ser futura.";
        return;

    }

    // Verificar CNS
    if (cns.replace(/\D/g, "").length !== 15) {

        mensagem.textContent = "O CNS deve conter 15 números.";
        return;

    }

    // Verificar telefone
    let telefoneNumeros = telefone.replace(/\D/g, "");

    if (telefoneNumeros.length < 10 ||
        telefoneNumeros.length > 11) {

        mensagem.textContent = "Telefone inválido.";
        return;

    }

    // Verificar senha
    if (senha.length < 8) {

        mensagem.textContent = "A senha deve conter pelo menos 8 caracteres.";
        return;

    }
    // Verificar se o CPF já está cadastrado
   let cpfNumeros = cpf.replace(/\D/g, "");


    let cpfExistente = pacientes.some(function(paciente) {
        return paciente.cpf === cpfNumeros;
    });

    if (cpfExistente) {
        mensagem.textContent = "Este CPF já está cadastrado.";
        return;
    }

    /*CRIAR OBJETO DE PACIENTE */
    let paciente = {
        nome: nome,
        cpf: cpfNumeros,
        nascimento: nascimento,
        cns: cns.replace(/\D/g, ""),
        telefone: telefone,
        senha: senha
    };
/*ADICIONAR PACIENTE A LISTA */
    pacientes.push(paciente);
/* SALVAR NO NAVEGADOR */
    localStorage.setItem("pacientes", JSON.stringify(pacientes));

    mensagem.textContent = "Cadastro realizado com sucesso!";
});
console.log("Pacientes cadastrados:", pacientes);
console.log("Elemento mensagem:", mensagem);

// SAIR DA CONTA
botaoSair.addEventListener("click", function() {

    mostrarTela("telaLogin");

    cpfLogin.value = "";
    senhaLogin.value = "";

    mensagem.textContent = "";

});
/*BOTAO AGENDAR CONSULTA */
botaoAgendar.addEventListener("click", function() {

    mostrarTela("telaAgendamento");
});
function formatarTelefone(telefone) {
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
}
function formatarCPF(cpf) {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
}
function formatarDataNascimento(dataNascimento) {
    let partes = dataNascimento.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}
/*BOTAO VOLTAR PARA O PAINEL */
botaoVoltarPainel.addEventListener("click", function() {

    mostrarTela("painelDoPaciente");
});
/* BOTÃO CONFIRMAR AGENDAMENTO */

botaoConfirmarAgendamento.addEventListener("click", function() {

    let especialidadeSelecionada = especialidade.value;
    let dataSelecionada = dataAgendamento.value;
    let horaSelecionada = horariosDisponiveis.value;
    let unidadeSelecionada = unidadeSaude.value;

    if (!especialidadeSelecionada || !dataSelecionada || !horaSelecionada || !unidadeSelecionada) {
        mensagemAgendamento.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    // Verificar se o horário já está ocupado
    let horarioOcupado = agendamentos.some(function(consulta) {
        return consulta.data === dataSelecionada &&
               consulta.horario === horaSelecionada &&
               consulta.unidade === unidadeSelecionada;
    });

    if (horarioOcupado) {
        mensagemAgendamento.textContent = "Esse horário já foi ocupado. Escolha outro.";
        return;
    }

    // Criar o agendamento
    let novoAgendamento = {
        cpfPaciente: pacienteLogado.cpf,
        especialidade: especialidade.options[especialidade.selectedIndex].text,
        unidade: unidadeSaude.options[unidadeSaude.selectedIndex].text,
        data: dataSelecionada,
        horario: horaSelecionada
    };

    // Salvar o agendamento
    agendamentos.push(novoAgendamento);

    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

    mensagemAgendamento.textContent = "Consulta agendada com sucesso!";

    mostrarDetalhesConsulta();

});
/* MOSTRAR DETALHES DA CONSULTA */

function mostrarDetalhesConsulta() {

    let consultaPaciente = agendamentos.find(function(consulta) {
        return consulta.cpfPaciente === pacienteLogado.cpf;
    });

    if (!consultaPaciente) {
        detalhesConsulta.classList.add("oculto");
        return;
    }

    consultaEspecialidade.textContent = consultaPaciente.especialidade;
    consultaUnidade.textContent = consultaPaciente.unidade;
    consultaData.textContent = formatarDataNascimento(consultaPaciente.data);
    consultaHorario.textContent = consultaPaciente.horario;

    detalhesConsulta.classList.remove("oculto");
}