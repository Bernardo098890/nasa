import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
import certifi
import truststore
import ssl



load_dotenv()

app = FastAPI(title="NASA Birth Image API")

# Enable CORS for frontend - Restringir em produção
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

NASA_API_KEY = os.getenv("NASA_API_KEY")
if not NASA_API_KEY:
    # Aviso se a chave não for encontrada, mas permite rodar com a demo_key limitada
    NASA_API_KEY = "DEMO_KEY"

NASA_URL = "https://api.nasa.gov/planetary/apod"

@app.get("/api/image")
async def get_nasa_image(date: str = Query(..., description="Date in YYYY-MM-DD format")):
    # Usando truststore para utilizar o repositório de certificados do Windows, resolvendo problemas de SSL.
    ssl_context = truststore.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
    async with httpx.AsyncClient(verify=ssl_context) as client:


        try:
            params = {
                "api_key": NASA_API_KEY,
                "date": date
            }
            response = await client.get(NASA_URL, params=params)
            
            if response.status_code == 400:
                raise HTTPException(status_code=400, detail="Formato de data inválido ou data no futuro.")
            if response.status_code == 404:
                raise HTTPException(status_code=404, detail="Nenhuma imagem encontrada para esta data.")
            if response.status_code == 403:
                raise HTTPException(status_code=403, detail="Chave da API inválida ou limite excedido.")
            
            response.raise_for_status()
            return response.json()
            
        except HTTPException:
            raise
        except httpx.HTTPStatusError as e:
            raise HTTPException(status_code=response.status_code, detail=f"Erro na API da NASA: {str(e)}")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Erro interno no servidor: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
