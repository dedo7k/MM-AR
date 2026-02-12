// Atualizar valor automaticamente ao escolher serviço
document.getElementById('servico').addEventListener('change', function() {
    const servico = this.value;
    let valor = 'R$ 0,00';
    if (servico.includes('Manutenção Básica')) valor = 'R$ 50,00';
    else if (servico.includes('Reparo Completo')) valor = 'R$ 150,00';
    else if (servico.includes('Instalação')) valor = 'R$ 300,00';
    document.getElementById('valor').textContent = 'Valor: ' + valor;
});

// Enviar agendamento via WhatsApp (link formatado)
document.getElementById('form-agendamento').addEventListener('submit', function(e) {
    e.preventDefault();
    const servico = document.getElementById('servico').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    
    // Formatar mensagem
    const mensagem = `Olá! Quero agendar: ${servico}. Data: ${data}, Horário: ${horario}. Nome: ${nome}, Telefone: ${telefone}.`;
    
    // Link para WhatsApp (substitua pelo seu número)
    const link = `https://wa.me/5511999999999?text=${encodeURIComponent(mensagem)}`;
    
    // Abrir WhatsApp
    window.open(link, '_blank');
    
    // Resetar formulário
    this.reset();
    document.getElementById('valor').textContent = 'Valor: R$ 0,00';
});