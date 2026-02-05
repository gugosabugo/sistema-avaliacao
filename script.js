// Login Form
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const matricula = document.getElementById('matricula').value;
            const prova = document.getElementById('prova').value;
            
            if (nome && matricula && prova) {
                // Simula salvamento e redireciona
                localStorage.setItem('dadosProva', JSON.stringify({
                    nome,
                    matricula,
                    prova,
                    questaoAtual: 1,
                    totalQuestoes: 20
                }));
                window.location.href = 'questao.html';
            }
        });
    }

    // Controles da questão
    const proximaBtn = document.getElementById('proxima');
    const voltarBtn = document.getElementById('voltar');
    
    if (proximaBtn) {
        proximaBtn.addEventListener('click', function() {
            // Simula salvamento da resposta
            const resposta = document.querySelector('input[name="resposta"]:checked');
            if (resposta) {
                alert('Resposta salva! Avançando para próxima questão...');
                // Aqui seria a chamada para próxima questão
            } else {
                alert('Selecione uma alternativa antes de continuar.');
            }
        });
    }
});
