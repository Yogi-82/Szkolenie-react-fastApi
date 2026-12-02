# Importuje typ Any z modułu typing do opisu zagnieżdżonych słowników JSON.
from typing import Any

# Importuje bibliotekę httpx do wysyłania zapytań HTTP GET do API NASA.
import httpx

# Importuje wyjątek HTTPException z FastAPI do zwracania błędów HTTP w JSON.
from fastapi import HTTPException

# Importuje klasę bazową Singleton wymuszającą jedną instancję kontrolera.
from app.controllers.singleton import Singleton

# Importuje model NasaImage reprezentujący odpowiedź JSON z linkiem zdjęcia.
from app.models.nasa_image import NasaImage

# Definiuje stałą zawierającą adres URL wyszukiwarki zasobów API NASA.
NASA_API_URL = "https://images-api.nasa.gov/search"


# Definiuje kontroler NasaController z wzorcem Singleton do obsługi NASA API.
class NasaController(Singleton):
    # Definiuje metodę pobierającą surową odpowiedź JSON z API NASA dla hasła.
    def fetch_payload(self, q: str) -> dict[str, Any]:
        # Rozpoczyna blok try przechwytujący błędy połączenia lub statusu HTTP.
        try:
            # Wysyła żądanie GET do NASA_API_URL z parametrem q i limitem 10 s.
            response = httpx.get(NASA_API_URL, params={"q": q}, timeout=10.0)
            # Zgłasza wyjątek httpx, gdy serwer NASA zwróci kod błędu 4xx/5xx.
            response.raise_for_status()
        # Przechwytuje każdy błąd komunikacji HTTP zgłoszony przez httpx.
        except httpx.HTTPError:
            # Zgłasza wyjątek HTTPException 502 informujący o błędzie API NASA.
            raise HTTPException(status_code=502, detail="NASA API error")
        # Parsuje treść odpowiedzi z formatu JSON na słownik Pythona i zwraca.
        return response.json()

    # Definiuje metodę wyciągającą link zdjęcia z zagnieżdżonych kolekcji NASA.
    def extract_image_url(self, payload: dict[str, Any]) -> str:
        # Pobiera główny słownik collection z odpowiedzi lub pusty słownik.
        collection = payload.get("collection") or {}
        # Pobiera zagnieżdżoną listę items z kolekcji lub pustą listę.
        items = collection.get("items") or []
        # Iteruje po każdym elemencie multimedialnym wewnątrz listy items.
        for item in items:
            # Pobiera zagnieżdżoną listę metadanych data lub pustą listę.
            data_list = item.get("data") or []
            # Sprawdza, czy w metadanych występuje wpis z media_type image.
            is_image = any(d.get("media_type") == "image" for d in data_list)
            # Sprawdza, czy bieżący element nie jest zdjęciem (np. wideo).
            if not is_image:
                # Pomija element niebędący zdjęciem i przechodzi do kolejnego.
                continue
            # Pobiera zagnieżdżoną listę linków links elementu lub pustą listę.
            links = item.get("links") or []
            # Iteruje po każdym słowniku linku wewnątrz listy links.
            for link in links:
                # Odczytuje adres URL zapisany pod kluczem href danego linku.
                href = link.get("href")
                # Sprawdza, czy link wskazuje obraz oraz ma niepusty adres URL.
                if link.get("render") == "image" and href:
                    # Zwraca bezpośredni link URL prowadzący do pliku zdjęcia.
                    return href
        # Zgłasza błąd HTTP 404, gdy w kolekcjach nie znaleziono zdjęcia.
        raise HTTPException(status_code=404, detail="Image not found")

    # Definiuje metodę wyszukującą zdjęcie po haśle q i zwracającą model JSON.
    def search_image(self, q: str) -> NasaImage:
        # Pobiera surowe zagnieżdżone dane JSON z API NASA dla podanego hasła.
        payload = self.fetch_payload(q)
        # Wyciąga bezpośredni link do zdjęcia z zagnieżdżonych kolekcji JSON.
        image_url = self.extract_image_url(payload)
        # Tworzy i zwraca model NasaImage zamieniany przez FastAPI na JSON.
        return NasaImage(image_url=image_url)
