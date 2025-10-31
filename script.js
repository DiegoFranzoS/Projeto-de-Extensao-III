// Dados dos Eventos (Use os eventos reais de Sertãozinho que você coletou)
const eventosSertaozinho = [
    {
        titulo: "Canathon Challenge 2025",
        categoria: "tecnologia",
        data: "28, 29 e 30 de Novembro de 2025",
        local: "Local a ser confirmado em Sertãozinho/SP",
        descricao: "Maratona de programação focada em Inovação e Inteligência Artificial aplicada à Bioenergia. Aberto a estudantes e profissionais."
    },
    {
        titulo: "VIII Simpósio de Tecnologia da Fatec",
        categoria: "educacao",
        data: "1 a 3 de Outubro de 2025",
        local: "Fatec Sertãozinho",
        descricao: "Palestras e atividades para a comunidade acadêmica e interessados em tecnologia."
    },
    {
        titulo: "Feira do Livro de Sertãozinho",
        categoria: "cultura",
        data: "Próxima Edição: 21ª (Datas a confirmar)",
        local: "Praça 21 de Abril",
        descricao: "Evento tradicional que valoriza a cultura, diversidade e a arte brasileira, com diversas atividades gratuitas."
    },
    {
        titulo: "7ª Cooperativa em Dupla Sicoob Cocred",
        categoria: "saude",
        data: "5 de Outubro de 2025",
        local: "Sertãozinho (Diversos pontos)",
        descricao: "Corrida de rua para incentivar a prática de exercícios e a saúde na comunidade."
    },
    {
        titulo: "Visitas Educativas ao Museu da Cana",
        categoria: "educacao",
        data: "Terça a Domingo",
        local: "Museu da Cana",
        descricao: "Atividades educativas e exposições sobre a história da cana-de-açúcar e da cachaça no Brasil."
    },
{
        titulo: "Masterclass - Comunicação de Impacto",
        categoria: "educacao",
        data: "08 de Novembro de 2025, das 08:00 às 13:00",
        local: "Comfort Hotel Sertãozinho",
        descricao: "Masterclass presencial para líderes, RH, comercial e estudantes, focada em dominar estrutura, voz, corpo e storytelling. (Pagamento no ato da inscrição).",
    },
    {
        titulo: "Prazo Final de Inscrição do Vestibular Fatec",
        categoria: "educacao",
        data: "Prazo final: 07 de Novembro de 2025",
        local: "Fatec Sertãozinho (Inscrição online)",
        descricao: "Período final de inscrição para o vestibular, importante para alunos que buscam o ensino superior. ",
    },
    // Adicione mais eventos aqui!
];

// Função para listar os eventos na página
function listarEventos(filtro = 'todos') {
    const listaEventosDiv = document.getElementById('lista-eventos');
    listaEventosDiv.innerHTML = ''; // Limpa a lista atual

    const eventosFiltrados = eventosSertaozinho.filter(evento => {
        return filtro === 'todos' || evento.categoria === filtro;
    });

    if (eventosFiltrados.length === 0) {
        listaEventosDiv.innerHTML = '<p>Nenhum evento encontrado nesta categoria.</p>';
        return;
    }

    eventosFiltrados.forEach(evento => {
        const cartao = document.createElement('div');
        cartao.classList.add('cartao-evento');
        cartao.setAttribute('data-categoria', evento.categoria);

        cartao.innerHTML = `
            <h3>${evento.titulo}</h3>
            <p><strong>Categoria:</strong> ${evento.categoria.charAt(0).toUpperCase() + evento.categoria.slice(1)}</p>
            <p><strong>Quando:</strong> ${evento.data}</p>
            <p><strong>Onde:</strong> ${evento.local}</p>
            <p class="descricao">${evento.descricao}</p>
        `;
        listaEventosDiv.appendChild(cartao);
    });
}

// Função de filtro chamada pelo <select> no HTML
function filtrarEventos(filtro) {
    listarEventos(filtro);
}

// Inicializa a lista de eventos ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    listarEventos();
});