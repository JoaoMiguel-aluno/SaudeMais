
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

// Cadastro
const nomeCadastro = document.getElementById("nomeCadastro");
const cpfCadastro = document.getElementById("cpfCadastro");
const dataNascimentoCadastro = document.getElementById("dataNascimentoCadastro");
const cnsCadastro = document.getElementById("cnsCadastro");
const telefoneCadastro = document.getElementById("telefoneCadastro");
const senhaCadastro = document.getElementById("senhaCadastro");

const botaoCadastrar = document.getElementById("cadastrar");


// ========================================
// MOSTRAR LOGIN OU CADASTRO
// ========================================

function mostrarTela(id) {

    telaLogin.classList.add("oculto");
    telaCadastro.classList.add("oculto");

    document.getElementById(id).classList.remove("oculto");

    mensagem.textContent = "";
}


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
// ENTRAR NA CONTA
// ========================================


// ========================================
// ENTRAR NA CONTA
// ========================================

botaoEntrar.addEventListener("click", function() {

    const identificador = cpfLogin.value.trim();
    const senha = senhaLogin.value;

    if (!identificador || !senha) {

        mensagem.textContent = "Digite seu usuário/CPF e senha para continuar.";
        return;

    }

    // ========================================
    // VERIFICAR ACESSO ADMINISTRATIVO
    // ========================================

    const usuarioAdmin = "admin";
    const senhaAdmin = "saude123";

    if (
        identificador === usuarioAdmin &&
        senha === senhaAdmin
    ) {

        // Encerrar eventual sessão de paciente
        encerrarSessao();

        // Criar sessão administrativa
        sessionStorage.setItem("administradorLogado", "true");

        // Abrir painel administrativo
        window.location.href = "administrador.html";

        return;

    }

    // ========================================
    // VERIFICAR ACESSO DO PACIENTE
    // ========================================

    const cpf = identificador.replace(/\D/g, "");

    let pacientes = buscarPacientes();

    let pacienteEncontrado = pacientes.find(function(paciente) {

        return paciente.cpf === cpf && paciente.senha === senha;

    });

    if (!pacienteEncontrado) {

        mensagem.textContent = "Usuário/CPF ou senha incorretos.";
        return;

    }

    // Remover eventual sessão administrativa
    sessionStorage.removeItem("administradorLogado");

    // Salvar sessão do paciente
    salvarPacienteLogado(pacienteEncontrado);

    // Ir para o painel do paciente
    window.location.href = "agendamento.html";

});

// ========================================
// CADASTRAR PACIENTE
// ========================================

botaoCadastrar.addEventListener("click", function() {

    let nome = nomeCadastro.value.trim();
    let cpf = cpfCadastro.value.replace(/\D/g, "");
    let nascimento = dataNascimentoCadastro.value;
    let cns = cnsCadastro.value.replace(/\D/g, "");
    let telefone = telefoneCadastro.value.replace(/\D/g, "");
    let senha = senhaCadastro.value;

    let pacientes = buscarPacientes();


    // Nome
    if (!nome) {

        mensagem.textContent = "Por favor, informe seu nome.";
        return;

    }


    // CPF
    if (!validarCPF(cpf)) {

        mensagem.textContent = "CPF inválido.";
        return;

    }


    // Nascimento
    if (!nascimento) {

        mensagem.textContent = "Informe sua data de nascimento.";
        return;

    }

    const hoje = new Date();

    const dataAtual =
        hoje.getFullYear() + "-" +
        String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoje.getDate()).padStart(2, "0");

    if (nascimento > dataAtual) {

        mensagem.textContent = "A data de nascimento não pode ser futura.";
        return;

    }


    // CNS
    if (cns.length !== 15) {

        mensagem.textContent = "O CNS deve conter 15 números.";
        return;

    }


    // Telefone
    if (telefone.length < 10 || telefone.length > 11) {

        mensagem.textContent = "Telefone inválido.";
        return;

    }


    // Senha
    if (senha.length < 8) {

        mensagem.textContent = "A senha deve conter pelo menos 8 caracteres.";
        return;

    }


    // CPF duplicado
    let cpfExistente = pacientes.some(function(paciente) {

        return paciente.cpf === cpf;

    });

    if (cpfExistente) {

        mensagem.textContent = "Este CPF já está cadastrado.";
        return;

    }


    // Criar paciente
    let paciente = {

        nome: nome,
        cpf: cpf,
        nascimento: nascimento,
        cns: cns,
        telefone: telefone,
        senha: senha

    };


    // Salvar paciente
    pacientes.push(paciente);

    salvarPacientes(pacientes);


    mensagem.textContent = "Cadastro realizado com sucesso!";


    // Limpar campos
    nomeCadastro.value = "";
    cpfCadastro.value = "";
    dataNascimentoCadastro.value = "";
    cnsCadastro.value = "";
    telefoneCadastro.value = "";
    senhaCadastro.value = "";

});
