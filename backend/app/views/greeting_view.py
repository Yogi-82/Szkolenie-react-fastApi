# Importuje klasę APIRouter z FastAPI do grupowania ścieżek endpointów.
from fastapi import APIRouter

# Importuje kontroler GreetingController zwracający dane powitania.
from app.controllers.greeting_controller import GreetingController

# Importuje model Greeting określający strukturę zwracanego obiektu JSON.
from app.models.greeting import Greeting

# Tworzy instancję routera przechowującą trasy widoku powitalnego.
router = APIRouter()


# Rejestruje obsługę żądania HTTP GET pod ścieżką główną /.
@router.get("/")
# Definiuje funkcję widoku read_root zwracającą obiekt modelu Greeting.
def read_root() -> Greeting:
    # Pobiera instancję GreetingController i zwraca wygenerowane powitanie.
    return GreetingController().get_greeting()
