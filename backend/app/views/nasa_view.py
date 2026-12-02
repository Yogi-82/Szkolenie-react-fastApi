# Importuje Annotated z typing do łączenia typów z walidacją FastAPI.
from typing import Annotated

# Importuje APIRouter oraz Query z FastAPI do routingu i walidacji parametrów.
from fastapi import APIRouter, Query

# Importuje kontroler NasaController realizujący wyszukiwanie zasobów NASA.
from app.controllers.nasa_controller import NasaController

# Importuje model NasaArticles określający schemat listy artykułów JSON.
from app.models.nasa_article import NasaArticles

# Importuje model NasaImage określający schemat odpowiedzi JSON endpointu.
from app.models.nasa_image import NasaImage

# Tworzy instancję routera przechowującą trasy wyszukiwarki zasobów NASA.
router = APIRouter()


# Rejestruje endpoint HTTP GET pod ścieżką /search zwracający link zdjęcia.
@router.get("/search")
# Definiuje funkcję widoku przyjmującą niepusty parametr zapytania q.
def search_nasa_image(q: Annotated[str, Query(min_length=1)]) -> NasaImage:
    # Przekazuje hasło q do kontrolera NasaController i zwraca wynik JSON.
    return NasaController().search_image(q)


# Rejestruje endpoint HTTP GET pod ścieżką /articles z obsługą paginacji.
@router.get("/articles")
# Definiuje funkcję widoku przyjmującą hasło q oraz numer strony page >= 1.
def list_nasa_articles(
    q: Annotated[str, Query(min_length=1)],
    page: Annotated[int, Query(ge=1)] = 1,
) -> NasaArticles:
    # Przekazuje hasło q i stronę page do NasaController i zwraca JSON.
    return NasaController().search_articles(q, page)
