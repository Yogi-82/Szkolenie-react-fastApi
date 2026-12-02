# Importuje typ Any z typing do opisu testowych słowników i argumentów.
from typing import Any

# Importuje bibliotekę httpx do symulowania błędów połączenia HTTP.
import httpx

# Importuje moduł pytest do obsługi asercji wyjątków oraz monkeypatch.
import pytest

# Importuje wyjątek HTTPException z FastAPI do weryfikacji kodów błędów.
from fastapi import HTTPException

# Importuje wyjątek ValidationError z Pydantic do testów modeli Pydantic.
from pydantic import ValidationError

# Importuje GreetingController do sprawdzenia rozdzielności klas Singleton.
from app.controllers.greeting_controller import GreetingController

# Importuje NasaController do testów pobierania i parsowania kolekcji NASA.
from app.controllers.nasa_controller import NasaController

# Importuje klasę Singleton do czyszczenia bufora instancji przed testem.
from app.controllers.singleton import Singleton

# Importuje modele NasaArticle oraz NasaArticles do weryfikacji artykułów.
from app.models.nasa_article import NasaArticle, NasaArticles

# Importuje model NasaImage do weryfikacji schematu pojedynczego zdjęcia.
from app.models.nasa_image import NasaImage

# Importuje funkcje widoku NASA do przetestowania delegacji zapytań.
from app.views.nasa_view import list_nasa_articles, search_nasa_image


# Definiuje klasę pomocniczą udającą odpowiedź httpx.Response w testach.
class DummyResponse:
    # Inicjalizuje obiekt testowy słownikiem JSON oraz flagą błędu HTTP.
    def __init__(self, payload: dict[str, Any], fail: bool = False) -> None:
        # Zapisuje słownik danych, który zwróci metoda json().
        self._payload = payload
        # Zapisuje informację, czy wywołanie raise_for_status ma zgłosić błąd.
        self._fail = fail
        # Zapamiętuje, czy kontroler sprawdził status odpowiedzi HTTP.
        self.status_checked = False

    # Symuluje działanie metody raise_for_status obiektu httpx.Response.
    def raise_for_status(self) -> None:
        # Oznacza, że status odpowiedzi został zweryfikowany przez kod.
        self.status_checked = True
        # Sprawdza, czy w tym teście należy zasymulować awarię serwera NASA.
        if self._fail:
            # Zgłasza wyjątek httpx.HTTPError symulujący błąd sieci lub HTTP.
            raise httpx.HTTPError("upstream failure")

    # Symuluje metodę json() zwracającą sparsowany słownik odpowiedzi.
    def json(self) -> dict[str, Any]:
        # Zwraca zapisany słownik testowy.
        return self._payload


# Sprawdza, czy model NasaImage przechowuje link i serializuje go do słownika.
def test_nasa_image_model_holds_url() -> None:
    # Tworzy obiekt NasaImage z przykładowym adresem zdjęcia NASA.
    model = NasaImage(image_url="https://images-assets.nasa.gov/a.jpg")
    # Potwierdza, że atrybut image_url zawiera przekazany link.
    assert model.image_url == "https://images-assets.nasa.gov/a.jpg"
    # Potwierdza, że model_dump zwraca słownik wyłącznie z kluczem image_url.
    assert model.model_dump() == {
        "image_url": "https://images-assets.nasa.gov/a.jpg"
    }


# Sprawdza pełną serializację bogatego modelu NasaArticle oraz NasaArticles.
def test_nasa_article_models_hold_extended_fields() -> None:
    # Tworzy przykładowy artykuł ze wszystkimi metadanymi z kolekcji NASA.
    article = NasaArticle(
        nasa_id="PIA06909",
        title="Supernova",
        description="Kepler remnant",
        date_created="2004-10-06",
        center="JPL",
        creator="NASA/ESA",
        location="Hubble",
        keywords=["Supernova", "Hubble"],
        image_url="https://images-assets.nasa.gov/sn_med.jpg",
        full_image_url="https://images-assets.nasa.gov/sn_orig.jpg",
        asset_manifest_url="https://images-assets.nasa.gov/collection.json",
    )
    # Opakowuje artykuł wraz z metadanymi paginacji w model NasaArticles.
    wrapper = NasaArticles(
        total_hits=42,
        page=2,
        has_prev=True,
        has_next=True,
        articles=[article],
    )
    # Potwierdza dokładną postać słownika odpowiedzi JSON.
    assert wrapper.model_dump() == {
        "total_hits": 42,
        "page": 2,
        "has_prev": True,
        "has_next": True,
        "articles": [
            {
                "nasa_id": "PIA06909",
                "title": "Supernova",
                "description": "Kepler remnant",
                "date_created": "2004-10-06",
                "center": "JPL",
                "creator": "NASA/ESA",
                "location": "Hubble",
                "keywords": ["Supernova", "Hubble"],
                "image_url": "https://images-assets.nasa.gov/sn_med.jpg",
                "full_image_url": "https://images-assets.nasa.gov/sn_orig.jpg",
                "asset_manifest_url": (
                    "https://images-assets.nasa.gov/collection.json"
                ),
            }
        ],
    }


# Sprawdza, czy model NasaImage wymaga podania pola image_url.
def test_nasa_image_model_requires_url() -> None:
    # Oczekuje wyjątku ValidationError przy braku wymaganego argumentu.
    with pytest.raises(ValidationError):
        # Wywołuje konstruktor NasaImage bez argumentów.
        NasaImage()


# Sprawdza, czy NasaController działa jako Singleton niezależny od innych klas.
def test_nasa_controller_is_singleton() -> None:
    # Czyści słownik instancji klasy bazowej Singleton.
    Singleton._instances.clear()
    # Tworzy pierwszą referencję do kontrolera NasaController.
    first = NasaController()
    # Tworzy drugą referencję do kontrolera NasaController.
    second = NasaController()
    # Potwierdza, że utworzony obiekt należy do klasy NasaController.
    assert isinstance(first, NasaController)
    # Potwierdza, że obie zmienne wskazują na tę samą instancję.
    assert first is second
    # Potwierdza, że NasaController ma inną instancję niż GreetingController.
    assert first is not GreetingController()


# Sprawdza przekazanie URL, parametrów q i page oraz limitu czasu do httpx.
def test_fetch_payload_passes_expected_request_arguments(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Tworzy listę przechwytującą kolejne wywołania funkcji httpx.get.
    calls: list[dict[str, Any]] = []
    # Definiuje przykładową pustą kolekcję zwracaną przez udawane API NASA.
    expected_payload = {"collection": {"items": []}}
    # Tworzy obiekt DummyResponse z przygotowanym słownikiem odpowiedzi.
    dummy = DummyResponse(expected_payload)

    # Definiuje funkcję zastępującą httpx.get i zapisującą jej argumenty.
    def fake_get(url: str, **kwargs: Any) -> DummyResponse:
        # Dopisuje adres URL oraz argumenty nazwane do listy wywołań.
        calls.append({"url": url, "kwargs": kwargs})
        # Zwraca przygotowaną odpowiedź testową.
        return dummy

    # Podmienia funkcję httpx.get na fake_get na czas trwania testu.
    monkeypatch.setattr(httpx, "get", fake_get)
    # Wywołuje pobieranie z domyślnym numerem strony (page=1).
    result_default = NasaController().fetch_payload("Supernova")
    # Wywołuje pobieranie z jawnie podanym numerem strony (page=3).
    result_paged = NasaController().fetch_payload("Mars", page=3)
    # Potwierdza parametry pierwszego wywołania z domyślną stroną 1.
    assert calls[0] == {
        "url": "https://images-api.nasa.gov/search",
        "kwargs": {"params": {"q": "Supernova", "page": 1}, "timeout": 10.0},
    }
    # Potwierdza parametry drugiego wywołania ze stroną 3.
    assert calls[1] == {
        "url": "https://images-api.nasa.gov/search",
        "kwargs": {"params": {"q": "Mars", "page": 3}, "timeout": 10.0},
    }
    # Potwierdza wywołanie metody raise_for_status na odpowiedzi HTTP.
    assert dummy.status_checked is True
    # Potwierdza zwrócenie sparsowanego słownika JSON w obu wywołaniach.
    assert result_default == expected_payload
    # Potwierdza identyczny słownik dla wywołania stronicowanego.
    assert result_paged == expected_payload


# Sprawdza zamianę błędu httpx.HTTPError na wyjątek HTTPException 502.
def test_fetch_payload_raises_502_on_http_error(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Tworzy odpowiedź testową skonfigurowaną do zgłoszenia błędu HTTP.
    failing_dummy = DummyResponse({}, fail=True)
    # Podmienia httpx.get, aby zwracał błędną odpowiedź.
    monkeypatch.setattr(httpx, "get", lambda *a, **kw: failing_dummy)
    # Oczekuje zgłoszenia wyjątku HTTPException przez kontroler.
    with pytest.raises(HTTPException) as exc_info:
        # Wywołuje metodę fetch_payload, która sprawdza status odpowiedzi.
        NasaController().fetch_payload("Supernova")
    # Potwierdza kod statusu HTTP 502 Bad Gateway.
    assert exc_info.value.status_code == 502
    # Potwierdza dokładną treść komunikatu błędu.
    assert exc_info.value.detail == "NASA API error"


# Sprawdza pełną ekstrakcję metadanych, rozdzielczości, paginacji i limitu 12.
def test_build_articles_response_extracts_all_nested_data() -> None:
    # Definiuje adres podglądu pierwszego poprawnego zdjęcia.
    med_url = "https://images-assets.nasa.gov/PIA06909~medium.jpg"
    # Definiuje adres pełnej rozdzielczości canonical pierwszego zdjęcia.
    orig_url = "https://images-assets.nasa.gov/PIA06909~orig.jpg"
    # Tworzy 11 dodatkowych elementów (łącznie 13 poprawnych, limit wynosi 12).
    extra_items = [
        {
            "data": [{"media_type": "image"}],
            "links": [
                {"render": "image", "href": f"https://img.nasa/{idx}.jpg"}
            ],
        }
        for idx in range(11)
    ]
    # Buduje bogaty słownik kolekcji NASA testujący wszystkie gałęzie logiki.
    payload: dict[str, Any] = {
        "collection": {
            "metadata": {"total_hits": 250},
            "links": [{"rel": "prev"}, {"rel": "next"}],
            "items": [
                {},
                {
                    "data": [{"media_type": "video"}],
                    "links": [
                        {"render": "image", "href": "https://bad/video.jpg"}
                    ],
                },
                {"data": [{"media_type": "image"}]},
                {
                    "href": "https://images-assets.nasa.gov/manifest.json",
                    "data": [
                        {},
                        {
                            "media_type": "image",
                            "nasa_id": "PIA06909",
                            "title": "Kepler Supernova",
                            "description": "Hubble observation",
                            "date_created": "2004-10-06T18:03:38Z",
                            "center": "JPL",
                            "photographer": "Hubble Team",
                            "location": "Deep Space",
                            "keywords": ["Supernova", "Kepler"],
                        },
                    ],
                    "links": [
                        {"rel": "captions", "href": "https://bad/caps.vtt"},
                        {"render": "image", "href": ""},
                        {"render": "image", "href": med_url},
                        {"rel": "canonical", "href": ""},
                        {"rel": "canonical", "href": orig_url},
                    ],
                },
                {
                    "data": [
                        {
                            "media_type": "image",
                            "secondary_creator": "ESA/Webb",
                        }
                    ],
                    "links": [
                        {"render": "image", "href": "https://img.nasa/eb.jpg"}
                    ],
                },
                *extra_items,
            ],
        }
    }
    # Buduje pełną odpowiedź artykułów dla strony numer 2.
    response = NasaController().build_articles_response(payload, page=2)
    # Potwierdza odczytanie łącznej liczby wyników z collection.metadata.
    assert response.total_hits == 250
    # Potwierdza przekazanie numeru bieżącej strony.
    assert response.page == 2
    # Potwierdza wykrycie linku poprzedniej strony w collection.links.
    assert response.has_prev is True
    # Potwierdza wykrycie linku następnej strony w collection.links.
    assert response.has_next is True
    # Potwierdza ograniczenie listy artykułów do maksymalnie 12 elementów.
    assert len(response.articles) == 12
    # Potwierdza wszystkie pola pierwszego artykułu wraz z pełną jakością.
    assert response.articles[0] == NasaArticle(
        nasa_id="PIA06909",
        title="Kepler Supernova",
        description="Hubble observation",
        date_created="2004-10-06",
        center="JPL",
        creator="Hubble Team",
        location="Deep Space",
        keywords=["Supernova", "Kepler"],
        image_url=med_url,
        full_image_url=orig_url,
        asset_manifest_url="https://images-assets.nasa.gov/manifest.json",
    )
    # Potwierdza użycie secondary_creator oraz fallbacku full_image_url.
    assert response.articles[1] == NasaArticle(
        nasa_id="",
        title="",
        description="",
        date_created="",
        center="",
        creator="ESA/Webb",
        location="",
        keywords=[],
        image_url="https://img.nasa/eb.jpg",
        full_image_url="https://img.nasa/eb.jpg",
        asset_manifest_url="",
    )
    # Potwierdza puste wartości domyślne dla minimalnego elementu obrazu.
    assert response.articles[2].creator == ""
    # Potwierdza, że extract_image_url zwraca adres pierwszego artykułu.
    assert NasaController().extract_image_url(payload) == med_url


# Sprawdza domyślne wartości paginacji, gdy brak metadata oraz links kolekcji.
def test_build_articles_response_defaults_collection_meta() -> None:
    # Definiuje minimalną kolekcję bez kluczy metadata oraz links.
    payload: dict[str, Any] = {
        "collection": {
            "items": [
                {
                    "data": [{"media_type": "image"}],
                    "links": [
                        {"render": "image", "href": "https://img.nasa/1.jpg"}
                    ],
                }
            ]
        }
    }
    # Wywołuje budowanie odpowiedzi z domyślnym numerem strony.
    response = NasaController().build_articles_response(payload)
    # Potwierdza wartość domyślną 0 dla brakującego pola total_hits.
    assert response.total_hits == 0
    # Potwierdza domyślny numer strony równy 1.
    assert response.page == 1
    # Potwierdza brak poprzedniej strony, gdy brak collection.links.
    assert response.has_prev is False
    # Potwierdza brak następnej strony, gdy brak collection.links.
    assert response.has_next is False


# Sprawdza zgłoszenie błędu 404 dla pustych lub niepełnych kolekcji JSON.
@pytest.mark.parametrize(
    "empty_payload",
    [
        {},
        {"collection": None},
        {"collection": {}},
        {"collection": {"items": None}},
        {"collection": {"items": []}},
    ],
)
def test_extract_image_url_raises_404_when_not_found(
    empty_payload: dict[str, Any],
) -> None:
    # Oczekuje zgłoszenia wyjątku HTTPException przy braku zdjęcia.
    with pytest.raises(HTTPException) as exc_info:
        # Wywołuje extract_image_url dla każdego pustego wariantu danych.
        NasaController().extract_image_url(empty_payload)
    # Potwierdza kod statusu HTTP 404 Not Found.
    assert exc_info.value.status_code == 404
    # Potwierdza komunikat informujący o nieznalezieniu zdjęcia.
    assert exc_info.value.detail == "Image not found"


# Sprawdza, czy widoki NASA poprawnie delegują parametry q oraz page.
def test_nasa_views_delegate_query_and_page(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Podmienia metodę fetch_payload, aby kodowała hasło i stronę w danych.
    monkeypatch.setattr(
        NasaController,
        "fetch_payload",
        lambda self, q, page=1: {
            "collection": {
                "metadata": {"total_hits": 10},
                "items": [
                    {
                        "data": [
                            {
                                "media_type": "image",
                                "nasa_id": f"{q}-{page}",
                            }
                        ],
                        "links": [
                            {
                                "render": "image",
                                "href": f"https://img.nasa/{q}-{page}.jpg",
                            }
                        ],
                    }
                ],
            }
        },
    )
    # Wywołuje widok pojedynczego zdjęcia bezpośrednio dla hasła Mars.
    image_result = search_nasa_image(q="Mars")
    # Wywołuje widok artykułów z domyślną stroną 1.
    default_articles = list_nasa_articles(q="Mars")
    # Wywołuje widok artykułów z jawnie podaną stroną 4.
    paged_articles = list_nasa_articles(q="Mars", page=4)
    # Potwierdza poprawny link zdjęcia z domyślnej strony 1.
    assert image_result == NasaImage(image_url="https://img.nasa/Mars-1.jpg")
    # Potwierdza domyślną stronę 1 przekazaną przez widok list_nasa_articles.
    assert default_articles.page == 1
    # Potwierdza identyfikator wygenerowany dla domyślnej strony 1.
    assert default_articles.articles[0].nasa_id == "Mars-1"
    # Potwierdza przekazanie strony 4 do kontrolera i modelu odpowiedzi.
    assert paged_articles.page == 4
    # Potwierdza identyfikator wygenerowany dla strony 4.
    assert paged_articles.articles[0].nasa_id == "Mars-4"
