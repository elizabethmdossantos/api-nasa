document.addEventListener('DOMContentLoaded', () => {

    const dataInput = document.getElementById('data-input');
    const dataBtn = document.getElementById('data-btn');
    const dataResultado = document.getElementById('data-resultado');
    const btnHoje = document.getElementById('btn-hoje');
    const btnAnterior = document.getElementById('btn-anterior');
    const btnProximo = document.getElementById('btn-proximo');

    const formatDate = (date) => date.toISOString().split('T')[0];

    const buscarData = async () => {
        const dataValue = dataInput.value.trim();

        if (!dataValue) {
            dataResultado.innerHTML = `<p style="color: red;">Escolha uma data.</p>`;
            return;
        }

        dataResultado.innerHTML = `<p>Buscando...</p>`;

        try {
            const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=smWiBRVedqHSIwJuNoItlQMdev4Ze1DaJ1M9LeJY&date=${dataValue}`);

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Não encontrado');
                }
                throw new Error('Erro na comunicação com a API.');
            }

            const data = await response.json();

            if (data.media_type === "image") {
                dataResultado.innerHTML = `
                    <p><strong>Imagem:</strong></p>
                    <img src="${data.hdurl || data.url}" alt="${data.title}">
                    <p><strong>Título:</strong> ${data.title}</p>
                    <p><strong>Data:</strong> ${data.date}</p>
                    <p><strong>URL:</strong> <a href="${data.hdurl || data.url}" target="_blank">${data.hdurl || data.url}</a></p>
                    <p><strong>Explicação:</strong> ${data.explanation}</p>
                    <p><strong>Copyright:</strong> ${data.copyright || 'Não informado'}</p>
                `;
            } else if (data.media_type === "video") {
                dataResultado.innerHTML = `
                    <p><strong>Vídeo:</strong></p>
                    <iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>
                    <p><strong>Título:</strong> ${data.title}</p>
                    <p><strong>Data:</strong> ${data.date}</p>
                    <p><strong>URL do vídeo:</strong> <a href="${data.url}" target="_blank">${data.url}</a></p>
                    <p><strong>Explicação:</strong> ${data.explanation}</p>
                    <p><strong>Copyright:</strong> ${data.copyright || 'Não informado'}</p>
                `;
            } else {
                dataResultado.innerHTML = `<p style="color: orange;">Tipo de mídia não suportado: ${data.media_type}</p>`;
            }

        } catch (error) {
            dataResultado.innerHTML = `<p style="color:red;">Erro ao buscar data: ${error.message}</p>`;
        }
    };

    dataBtn.addEventListener('click', buscarData);


    btnHoje.addEventListener('click', () => {
        const hoje = new Date();
        dataInput.value = formatDate(hoje);
        buscarData();
    });

    // Botão dia anterior
    btnAnterior.addEventListener('click', () => {
        if (!dataInput.value) return;
        const dataAtual = new Date(dataInput.value);
        dataAtual.setDate(dataAtual.getDate() - 1);
        dataInput.value = formatDate(dataAtual);
        buscarData();
    });

    // Botão próximo dia
    btnProximo.addEventListener('click', () => {
        if (!dataInput.value) return;
        const dataAtual = new Date(dataInput.value);
        const hoje = new Date();
        dataAtual.setDate(dataAtual.getDate() + 1);

        if (dataAtual > hoje) {
            alert("Não é possível consultar uma data no futuro!");
            return;
        }

        dataInput.value = formatDate(dataAtual);
        buscarData();
    });

});