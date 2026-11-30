
// ========================================
// ARMAZENAMENTO DO SAÚDE+
// ========================================

function buscarDados(chave) {
    return JSON.parse(localStorage.getItem(chave)) || [];
}

function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

// Pacientes
function buscarPacientes() {
    return buscarDados("pacientes");
}

function salvarPacientes(pacientes) {
    salvarDados("pacientes", pacientes);
}

// Agendamentos
function buscarAgendamentos() {
    return buscarDados("agendamentos");
}

function salvarAgendamentos(agendamentos) {
    salvarDados("agendamentos", agendamentos);
}

// Avaliações
function buscarAvaliacoes() {
    return buscarDados("avaliacoes");
}

function salvarAvaliacoes(avaliacoes) {
    salvarDados("avaliacoes", avaliacoes);
}

// Sessão do paciente
function buscarPacienteLogado() {
    return JSON.parse(localStorage.getItem("pacienteLogado"));
}

function salvarPacienteLogado(paciente) {
    localStorage.setItem("pacienteLogado", JSON.stringify(paciente));
}

function encerrarSessao() {
    localStorage.removeItem("pacienteLogado");
}
