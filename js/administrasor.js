
// ========================================
// PAINEL ADMINISTRATIVO - SAÚDE+
// ========================================

// Buscar dados armazenados
function carregarDadosAdministrador() {
    const pacientes = buscarPacientes();
    const agendamentos = buscarAgendamentos();
    const avaliacoes = buscarAvaliacoes();

    atualizarEstatisticas(pacientes, agendamentos, avaliacoes);
    mostrarAgendamentos(agendamentos, pacientes);
}

// ========================================
// ATUALIZAR ESTATÍSTICAS
// ========================================

function atualizarEstatisticas(pacientes, agendamentos, avaliacoes) {

    document.getElementById("totalPacientes").textContent =
        pacientes.length;

    document.getElementById("totalAgendamentos").textContent =
        agendamentos.length;

    document.getElementById("totalAvaliacoes").textContent =
        avaliacoes.length;
}

// ========================================
// MOSTRAR AGENDAMENTOS
// ========================================

function mostrarAgendamentos(agendamentos, pacientes) {

    const tabela = document.getElementById("tabelaAgendamentos");

    if (agendamentos.length === 0) {
        tabela.innerHTML = "<p>Nenhum agendamento encontrado.</p>";
        return;
    }

    // Organizar pela data mais próxima
    const listaOrdenada = [...agendamentos].sort((a, b) => {
        return new Date(a.data + "T00:00:00") -
               new Date(b.data + "T00:00:00");
    });

    let conteudo = `
        <table class="tabela-administrativa">
            <thead>
                <tr>
                    <th>Paciente</th>
                    <th>Especialidade</th>
                    <th>UBS</th>
                    <th>Data</th>
                    <th>Horário</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    `;

    listaOrdenada.forEach(consulta => {

        const paciente = pacientes.find(p =>
            p.cpf === consulta.cpfPaciente
        );

        const nomePaciente = paciente
            ? paciente.nome
            : "Paciente não encontrado";

        const dataFormatada = consulta.data
            ? consulta.data.split("-").reverse().join("/")
            : "Não informada";

        conteudo += `
            <tr>
                <td>${escaparHTML(nomePaciente)}</td>
                <td>${escaparHTML(consulta.especialidade)}</td>
                <td>${escaparHTML(consulta.unidade)}</td>
                <td>${escaparHTML(dataFormatada)}</td>
                <td>${escaparHTML(consulta.horario)}</td>
                <td>${escaparHTML(consulta.status)}</td>
            </tr>
        `;
    });

    conteudo += `
            </tbody>
        </table>
    `;

    tabela.innerHTML = conteudo;
}

// ========================================
// PROTEGER CONTEÚDO EXIBIDO NA TABELA
// ========================================

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caractere];
    });
}

// ========================================
// INICIAR PAINEL
// ========================================
// ========================================
// VERIFICAR ACESSO ADMINISTRATIVO
// ========================================

if (sessionStorage.getItem("administradorLogado") !== "true") {

    window.location.href = "login.html";

} else {

    carregarDadosAdministrador();

}
