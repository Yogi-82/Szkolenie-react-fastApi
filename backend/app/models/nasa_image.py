# Importuje klasę BaseModel z Pydantic do definiowania schematu odpowiedzi.
from pydantic import BaseModel


# Definiuje model NasaImage przechowujący znaleziony link do zdjęcia NASA.
class NasaImage(BaseModel):
    # Deklaruje pole image_url typu str zawierające bezpośredni adres zdjęcia.
    image_url: str
