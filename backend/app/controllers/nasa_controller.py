# Importuje typ Any z modułu typing do opisu zagnieżdżonych słowników JSON.
from typing import Any

# Importuje bibliotekę httpx do wysyłania zapytań HTTP GET do API NASA.
import httpx

# Importuje wyjątek HTTPException z FastAPI do zwracania błędów HTTP w JSON.
from fastapi import HTTPException

# Importuje klasę bazową Singleton wymuszającą jedną instancję kontrolera.
from app.controllers.singleton import Singleton

# Importuje modele NasaArticle oraz NasaArticles dla endpointu artykułów.
from app.models.nasa_article import NasaArticle, NasaArticles

# Importuje model NasaImage reprezentujący odpowiedź JSON z linkiem zdjęcia.
from app.models.nasa_image import NasaImage

# Definiuje stałą zawierającą adres URL wyszukiwarki zasobów API NASA.
NASA_API_URL = "https://images-api.nasa.gov/search"


# Definiuje kontroler NasaController z wzorcem Singleton do obsługi NASA API.
class NasaController(Singleton):
    # Definiuje metodę pobierającą surową odpowiedź JSON z NASA dla strony.
    def fetch_payload(self, q: str, page: int = 1) -> dict[str, Any]:
        # Buduje słownik parametrów zapytania z hasłem q oraz numerem strony.
        params: dict[str, str | int] = {"q": q, "page": page}
        # Rozpoczyna blok try przechwytujący błędy połączenia lub statusu HTTP.
        try:
            # Wysyła żądanie GET do NASA_API_URL z parametrami i limitem 10 s.
            response = httpx.get(NASA_API_URL, params=params, timeout=10.0)
            # Zgłasza wyjątek httpx, gdy serwer NASA zwróci kod błędu 4xx/5xx.
            response.raise_for_status()
        # Przechwytuje każdy błąd komunikacji HTTP zgłoszony przez httpx.
        except httpx.HTTPError:
            # Zgłasza wyjątek HTTPException 502 informujący o błędzie API NASA.
            raise HTTPException(status_code=502, detail="NASA API error")
        # Parsuje treść odpowiedzi z formatu JSON na słownik Pythona i zwraca.
        return response.json()

    # Definiuje metodę szukającą metadanych typu image na liście data.
    def _find_image_meta(
        self, data_list: list[dict[str, Any]]
    ) -> dict[str, Any] | None:
        # Iteruje po każdym słowniku metadanych wewnątrz listy data_list.
        for entry in data_list:
            # Sprawdza, czy pole media_type bieżącego wpisu ma wartość image.
            if entry.get("media_type") == "image":
                # Zwraca pierwszy znaleziony słownik metadanych dla obrazu.
                return entry
        # Zwraca None, gdy żaden wpis nie opisuje materiału typu image.
        return None

    # Definiuje metodę szukającą niepustego linku podglądu obrazu w links.
    def _find_image_href(self, links: list[dict[str, Any]]) -> str | None:
        # Iteruje po każdym słowniku linku wewnątrz listy links.
        for link in links:
            # Pobiera wartość klucza href z bieżącego słownika linku.
            href = link.get("href")
            # Sprawdza, czy link renderuje obraz i posiada niepusty adres URL.
            if link.get("render") == "image" and href:
                # Zwraca bezpośredni adres URL prowadzący do podglądu zdjęcia.
                return href
        # Zwraca None, gdy element nie zawiera poprawnego linku do zdjęcia.
        return None

    # Definiuje metodę szukającą pełnej rozdzielczości canonical w links.
    def _find_full_image_href(
        self, links: list[dict[str, Any]], fallback: str
    ) -> str:
        # Iteruje po wszystkich wariantach plików na liście links elementu.
        for link in links:
            # Pobiera adres URL z klucza href bieżącego wariantu linku.
            href = link.get("href")
            # Sprawdza, czy wariant oznacza oryginał canonical i ma adres URL.
            if link.get("rel") == "canonical" and href:
                # Zwraca link do oryginalnego zdjęcia w pełnej jakości.
                return href
        # Zwraca adres podglądu fallback, gdy brak wariantu canonical.
        return fallback

    # Definiuje metodę pomocniczą budującą pełny obiekt NasaArticle.
    def _build_article(
        self,
        item: dict[str, Any],
        meta: dict[str, Any],
        href: str,
        full_href: str,
    ) -> NasaArticle:
        # Pobiera identyfikator nasa_id z metadanych lub pusty napis.
        nasa_id = meta.get("nasa_id") or ""
        # Pobiera tytuł publikacji z metadanych lub pusty napis.
        title = meta.get("title") or ""
        # Pobiera opis publikacji z metadanych lub pusty napis.
        desc = meta.get("description") or ""
        # Pobiera pierwsze 10 znaków daty utworzenia lub pusty napis.
        date = (meta.get("date_created") or "")[:10]
        # Pobiera oznaczenie ośrodka NASA z pola center lub pusty napis.
        center = meta.get("center") or ""
        # Pobiera autora z pola photographer lub secondary_creator albo pusty.
        creator = (
            meta.get("photographer") or meta.get("secondary_creator") or ""
        )
        # Pobiera lokalizację materiału z pola location lub pusty napis.
        location = meta.get("location") or ""
        # Pobiera listę słów kluczowych keywords lub pustą listę.
        keywords = meta.get("keywords") or []
        # Pobiera adres manifestu zasobu z klucza href elementu lub pusty.
        manifest_url = item.get("href") or ""
        # Zwraca kompletny model NasaArticle ze wszystkimi metadanymi.
        return NasaArticle(
            nasa_id=nasa_id,
            title=title,
            description=desc,
            date_created=date,
            center=center,
            creator=creator,
            location=location,
            keywords=keywords,
            image_url=href,
            full_image_url=full_href,
            asset_manifest_url=manifest_url,
        )

    # Definiuje metodę budującą odpowiedź NasaArticles wraz z paginacją.
    def build_articles_response(
        self, payload: dict[str, Any], page: int = 1
    ) -> NasaArticles:
        # Pobiera główny słownik collection z odpowiedzi lub pusty słownik.
        collection = payload.get("collection") or {}
        # Pobiera zagnieżdżoną listę items z kolekcji lub pustą listę.
        items = collection.get("items") or []
        # Inicjalizuje pustą listę na znalezione artykuły ze zdjęciami.
        articles: list[NasaArticle] = []
        # Iteruje po każdym elemencie multimedialnym wewnątrz listy items.
        for item in items:
            # Pobiera zagnieżdżoną listę linków bieżącego elementu kolekcji.
            item_links = item.get("links") or []
            # Szuka metadanych obrazu wewnątrz zagnieżdżonej listy data.
            meta = self._find_image_meta(item.get("data") or [])
            # Szuka adresu podglądu obrazu wewnątrz listy item_links.
            href = self._find_image_href(item_links)
            # Sprawdza, czy znaleziono zarówno metadane obrazu, jak i adres.
            if meta is not None and href is not None:
                # Wyznacza adres pełnej rozdzielczości lub używa podglądu.
                full_href = self._find_full_image_href(item_links, href)
                # Dodaje zbudowany obiekt NasaArticle do listy wyników.
                articles.append(
                    self._build_article(item, meta, href, full_href)
                )
        # Sprawdza, czy nie znaleziono żadnego pasującego artykułu ze zdjęciem.
        if not articles:
            # Zgłasza błąd HTTP 404, gdy w kolekcjach nie ma żadnego zdjęcia.
            raise HTTPException(status_code=404, detail="Image not found")
        # Pobiera słownik metadata kolekcji lub pusty słownik pomocniczy.
        col_meta = collection.get("metadata") or {}
        # Odczytuje łączną liczbę wyników total_hits lub przyjmuje zero.
        total_hits = col_meta.get("total_hits") or 0
        # Pobiera listę linków stronicowania z poziomu głównej kolekcji.
        col_links = collection.get("links") or []
        # Sprawdza obecność linku nawigacyjnego do poprzedniej strony wyników.
        has_prev = any(lnk.get("rel") == "prev" for lnk in col_links)
        # Sprawdza obecność linku nawigacyjnego do następnej strony wyników.
        has_next = any(lnk.get("rel") == "next" for lnk in col_links)
        # Zwraca model NasaArticles z paginacją i maksymalnie 12 artykułami.
        return NasaArticles(
            total_hits=total_hits,
            page=page,
            has_prev=has_prev,
            has_next=has_next,
            articles=articles[:12],
        )

    # Definiuje metodę wyciągającą link pierwszego zdjęcia z kolekcji NASA.
    def extract_image_url(self, payload: dict[str, Any]) -> str:
        # Buduje odpowiedź artykułów i zwraca image_url pierwszego elementu.
        return self.build_articles_response(payload).articles[0].image_url

    # Definiuje metodę wyszukującą zdjęcie po haśle q i zwracającą model JSON.
    def search_image(self, q: str) -> NasaImage:
        # Pobiera surowe zagnieżdżone dane JSON z API NASA dla podanego hasła.
        payload = self.fetch_payload(q)
        # Wyciąga bezpośredni link do zdjęcia z zagnieżdżonych kolekcji JSON.
        image_url = self.extract_image_url(payload)
        # Tworzy i zwraca model NasaImage zamieniany przez FastAPI na JSON.
        return NasaImage(image_url=image_url)

    # Definiuje metodę wyszukującą stronę artykułów NASA dla hasła q i page.
    def search_articles(self, q: str, page: int) -> NasaArticles:
        # Pobiera surowe dane JSON z API NASA dla hasła q oraz strony page.
        payload = self.fetch_payload(q, page=page)
        # Buduje i zwraca pełny model NasaArticles z metadanymi i paginacją.
        return self.build_articles_response(payload, page=page)
