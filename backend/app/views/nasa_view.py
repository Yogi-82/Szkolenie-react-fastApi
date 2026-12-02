# Importuje Annotated z typing do łączenia typów z walidacją FastAPI.
from typing import Annotated

# Importuje APIRouter oraz Query z FastAPI do routingu i walidacji hasła.
from fastapi import APIRouter, Query

# Importuje kontroler NasaController realizujący wyszukiwanie zdjęć w NASA.
from app.controllers.nasa_controller import NasaController

# Importuje model NasaImage określający schemat odpowiedzi JSON endpointu.
from app.models.nasa_image import NasaImage

# Tworzy instancję routera przechowującą trasy wyszukiwarki zdjęć NASA.
router = APIRouter()


# Rejestruje endpoint HTTP GET pod ścieżką /search do wyszukiwania po haśle.
@router.get("/search")
# Definiuje funkcję widoku przyjmującą niepusty parametr zapytania q.
def search_nasa_image(q: Annotated[str, Query(min_length=1)]) -> NasaImage:
    # Przekazuje hasło q do kontrolera NasaController i zwraca wynik JSON.
    return NasaController().search_image(q)
