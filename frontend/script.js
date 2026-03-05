document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('birth-date');
    const searchBtn = document.getElementById('search-btn');
    const resultSection = document.getElementById('result-section');
    const apodImage = document.getElementById('apod-image');
    const apodTitle = document.getElementById('apod-title');
    const apodDate = document.getElementById('apod-date');
    const apodExplanation = document.getElementById('apod-explanation');
    const loading = document.getElementById('loading');
    const errorMsg = document.getElementById('error-msg');

    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.max = today;

    searchBtn.addEventListener('click', async () => {
        const date = dateInput.value;
        if (!date) {
            showError('Por favor, selecione uma data.');
            return;
        }

        resetView();
        showLoading(true);

        try {
            const response = await fetch(`http://localhost:8000/api/image?date=${date}`);
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Erro ao buscar imagem da NASA.');
            }

            const data = await response.json();
            displayResult(data);
        } catch (err) {
            showError(err.message);
        } finally {
            showLoading(false);
        }
    });

    function displayResult(data) {
        apodImage.src = data.url;
        apodImage.alt = data.title;
        apodTitle.textContent = data.title;
        apodDate.textContent = formatDate(data.date);
        apodExplanation.textContent = data.explanation;
        resultSection.classList.remove('hidden');
    }

    function showError(msg) {
        errorMsg.textContent = msg;
        errorMsg.classList.remove('hidden');
    }

    function resetView() {
        resultSection.classList.add('hidden');
        errorMsg.classList.add('hidden');
    }

    function showLoading(isLoading) {
        if (isLoading) {
            loading.classList.remove('hidden');
            searchBtn.disabled = true;
            searchBtn.textContent = 'Explorando...';
        } else {
            loading.classList.add('hidden');
            searchBtn.disabled = false;
            searchBtn.textContent = 'Explorar o Cosmos';
        }
    }

    function formatDate(dateStr) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString('pt-BR', options);
    }
});
