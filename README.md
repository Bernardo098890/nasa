# NASA - Astronomia no Seu Aniversário

Este projeto permite que você descubra qual imagem a NASA (APOD - Astronomy Picture of the Day) capturou no céu no exato dia em que você nasceu.

## 🚀 Como Iniciar

Siga os passos abaixo para configurar e rodar o projeto em sua máquina.

### 1. Ambiente Virtual (Python)

Primeiro, navegue até a pasta `backend` e ative o ambiente virtual para gerenciar as dependências.

**No Windows:**
```powershell
cd backend
.\venv\Scripts\activate
```

**No Linux/macOS:**
```bash
cd backend
source venv/bin/activate
```

### 2. Iniciar o Backend (FastAPI)

Com o ambiente virtual ativado, instale as dependências (se ainda não instalou) e inicie o servidor.

```powershell
pip install fastapi uvicorn httpx python-dotenv certifi
python main.py
```
*O servidor estará rodando em: `http://localhost:8000`*

### 3. Iniciar o Frontend

O frontend é composto por arquivos estáticos simples. Você pode:

1. Abrir o arquivo `frontend/index.html` diretamente em seu navegador.
2. Ou usar uma extensão como "Live Server" no VS Code.

## 🛠️ Tecnologias Utilizadas

- **Backend**: FastAPI (Python)
- **Frontend**: HTML5, CSS3, JavaScript Vanilla
- **API**: NASA APOD API

---
> [!TIP]
> Certifique-se de adicionar sua `NASA_API_KEY` no arquivo `.env` dentro da pasta `backend` para evitar limites de taxa da chave de demonstração.
