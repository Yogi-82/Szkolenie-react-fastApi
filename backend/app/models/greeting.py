# Importuje klasę BaseModel z Pydantic do walidacji modeli danych JSON.
from pydantic import BaseModel


# Definiuje model Greeting opisujący strukturę JSON odpowiedzi ścieżki /.
class Greeting(BaseModel):
    # Deklaruje pole message typu tekstowego przechowujące treść powitania.
    message: str
