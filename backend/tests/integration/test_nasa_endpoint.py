# Importuje typ Any z modułu typing do opisu danych odpowiedzi JSON.
from typing import Any

# Importuje bibliotekę httpx w celu podmiany wywołań sieciowych w teście.
import httpx

# Importuje moduł pytest udostępniający fiksturę monkeypatch.
import pytest

# Importuje TestClient z FastAPI do testowania endpointów HTTP aplikacji.
from fastapi.testclient import TestClient

# Importuje główny obiekt aplikacji FastAPI z podpiętymi routerami.
from app.main import app


# Definiuje klasę udającą odpowiedź HTTP z serwera NASA w testach integracji.
class MockNasaResponse:
    # Inicjalizuje obiekt ze słownikiem symulującym odpowiedź JSON NASA.
    def __init__(self, body: dict[str, Any]) -> None:
        # Zapisuje przekazany słownik danych odpowiedzi.
        self._body = body

    # Udostępnia metodę raise_for_status zgodną z interfejsem httpx.Response.
    def raise_for_status(self) -> None:
        # Zwraca None, oznaczając poprawny status odpowiedzi HTTP 200.
        return None

    # Zwraca zapisany słownik jako wynik parsowania odpowiedzi JSON.
    def json(self) -> dict[str, Any]:
        # Zwraca zagnieżdżoną strukturę kolekcji NASA.
        return self._body


# Sprawdza, czy GET /search oraz GET /articles zwracają pełne dane NASA.
def test_search_and_articles_endpoints_return_json(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Definiuje odpowiedź NASA z metadanymi kolekcji, wideo oraz zdjęciem.
    nasa_body: dict[str, Any] = {
        "collection": {
            "metadata": {"total_hits": 85},
            "links": [{"rel": "next"}],
            "items": [
                {
                    "data": [{"media_type": "video"}],
                    "links": [
                        {"render": "image", "href": "https://bad/video.jpg"}
                    ],
                },
                {
                    "href": (
                        "https://images-assets.nasa.gov/sn/collection.json"
                    ),
                    "data": [
                        {
                            "media_type": "image",
                            "nasa_id": "SN1",
                            "title": "Supernova Remnant",
                            "description": "Stellar explosion details.",
                            "date_created": "2010-05-01T12:00:00Z",
                            "center": "GSFC",
                            "photographer": "NASA/CXC",
                            "location": "Milky Way",
                            "keywords": ["Supernova", "X-ray"],
                        }
                    ],
                    "links": [
                        {
                            "render": "image",
                            "href": "https://images-assets.nasa.gov/sn.jpg",
                        },
                        {
                            "rel": "canonical",
                            "href": "https://images-assets.nasa.gov/orig.jpg",
                        },
                    ],
                },
            ],
        }
    }
    # Podmienia wywołanie httpx.get, aby nie łączyć się z zewnętrzną siecią.
    monkeypatch.setattr(
        httpx, "get", lambda *a, **kw: MockNasaResponse(nasa_body)
    )
    # Tworzy klienta testowego dla aplikacji FastAPI.
    client = TestClient(app)
    # Wysyła żądanie GET /search?q=Supernova do naszego REST API.
    search_res = client.get("/search", params={"q": "Supernova"})
    # Wysyła żądanie GET /articles?q=Supernova&page=1 do naszego REST API.
    articles_res = client.get(
        "/articles", params={"q": "Supernova", "page": 1}
    )
    # Potwierdza status HTTP 200 OK dla endpointu /search.
    assert search_res.status_code == 200
    # Potwierdza obecność linku do zdjęcia w odpowiedzi /search.
    assert search_res.json() == {
        "image_url": "https://images-assets.nasa.gov/sn.jpg"
    }
    # Potwierdza status HTTP 200 OK dla endpointu /articles.
    assert articles_res.status_code == 200
    # Potwierdza zwrócenie pełnych metadanych, paginacji i linków w JSON.
    assert articles_res.json() == {
        "total_hits": 85,
        "page": 1,
        "has_prev": False,
        "has_next": True,
        "articles": [
            {
                "nasa_id": "SN1",
                "title": "Supernova Remnant",
                "description": "Stellar explosion details.",
                "date_created": "2010-05-01",
                "center": "GSFC",
                "creator": "NASA/CXC",
                "location": "Milky Way",
                "keywords": ["Supernova", "X-ray"],
                "image_url": "https://images-assets.nasa.gov/sn.jpg",
                "full_image_url": "https://images-assets.nasa.gov/orig.jpg",
                "asset_manifest_url": (
                    "https://images-assets.nasa.gov/sn/collection.json"
                ),
            }
        ],
    }


# Sprawdza, czy GET /articles zwraca 404, gdy brak pasującego zdjęcia w NASA.
def test_search_endpoint_returns_404_when_empty(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Podmienia httpx.get, aby zwracał pustą listę items w kolekcji.
    monkeypatch.setattr(
        httpx,
        "get",
        lambda *a, **kw: MockNasaResponse({"collection": {"items": []}}),
    )
    # Tworzy klienta testowego dla aplikacji FastAPI.
    client = TestClient(app)
    # Wysyła zapytanie dla hasła niemającego wyników.
    response = client.get("/articles", params={"q": "NonExistent123"})
    # Potwierdza kod odpowiedzi HTTP 404 Not Found.
    assert response.status_code == 404
    # Potwierdza komunikat błędu zwrócony w formacie JSON.
    assert response.json() == {"detail": "Image not found"}


# Sprawdza walidację parametrów q oraz page (kod HTTP 422).
def test_search_endpoint_validates_query_and_page() -> None:
    # Tworzy klienta testowego dla aplikacji FastAPI.
    client = TestClient(app)
    # Wysyła zapytanie z pustym parametrem q do /search.
    empty_search = client.get("/search", params={"q": ""})
    # Wysyła zapytanie z niepoprawnym numerem strony page=0 do /articles.
    invalid_page = client.get("/articles", params={"q": "Mars", "page": 0})
    # Potwierdza odrzucenie pustego hasła kodem 422.
    assert empty_search.status_code == 422
    # Potwierdza odrzucenie strony mniejszej niż 1 kodem 422.
    assert invalid_page.status_code == 422
