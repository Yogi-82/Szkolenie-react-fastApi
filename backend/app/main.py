# Importuje klasę FastAPI służącą do utworzenia głównej aplikacji REST API.
from fastapi import FastAPI

# Importuje router powitania obsługujący główną ścieżkę GET /.
from app.views.greeting_view import router as greeting_router

# Importuje router NASA obsługujący wyszukiwarkę zdjęć GET /search.
from app.views.nasa_view import router as nasa_router

# Tworzy instancję aplikacji FastAPI obsługującą przychodzące żądania HTTP.
app = FastAPI()
# Rejestruje router powitania w głównej instancji aplikacji FastAPI.
app.include_router(greeting_router)
# Rejestruje router wyszukiwarki NASA w głównej instancji aplikacji FastAPI.
app.include_router(nasa_router)
