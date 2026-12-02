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


# Sprawdza, czy GET /search zwraca w JSON link zdjęcia z kolekcji NASA.
def test_search_endpoint_returns_json_image_url(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Definiuje odpowiedź NASA zawierającą najpierw wideo, a potem zdjęcie.
    nasa_body: dict[str, Any] = {
        "collection": {
            "items": [
                {
                    "data": [{"media_type": "video"}],
                    "links": [
                        {"render": "image", "href": "https://bad/video.jpg"}
                    ],
                },
                {
                    "data": [{"media_type": "image"}],
                    "links": [
                        {
                            "render": "image",
                            "href": "https://images-assets.nasa.gov/sn.jpg",
                        }
                    ],
                },
            ]
        }
    }
    # Podmienia wywołanie httpx.get, aby nie łączyć się z zewnętrznym siecią.
    monkeypatch.setattr(
        httpx, "get", lambda *a, **kw: MockNasaResponse(nasa_body)
    )
    # Tworzy klienta testowego dla aplikacji FastAPI.
    client = TestClient(app)
    # Wysyła żądanie GET /search?q=Supernova do naszego REST API.
    response = client.get("/search", params={"q": "Supernova"})
    # Potwierdza status HTTP 200 OK.
    assert response.status_code == 200
    # Potwierdza zwrócenie danych wyłącznie w formacie application/json.
    assert response.headers["content-type"] == "application/json"
    # Potwierdza obecność właściwego linku do zdjęcia w odpowiedzi JSON.
    assert response.json() == {
        "image_url": "https://images-assets.nasa.gov/sn.jpg"
    }


# Sprawdza, czy GET /search zwraca 404, gdy brak pasującego zdjęcia w NASA.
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
    response = client.get("/search", params={"q": "NonExistent123"})
    # Potwierdza kod odpowiedzi HTTP 404 Not Found.
    assert response.status_code == 404
    # Potwierdza komunikat błędu zwrócony w formacie JSON.
    assert response.json() == {"detail": "Image not found"}


# Sprawdza walidację pustego oraz brakującego parametru q (kod HTTP 422).
def test_search_endpoint_validates_query_parameter() -> None:
    # Tworzy klienta testowego dla aplikacji FastAPI.
    client = TestClient(app)
    # Wysyła zapytanie z pustym parametrem q.
    empty_response = client.get("/search", params={"q": ""})
    # Wysyła zapytanie całkowicie bez parametru q.
    missing_response = client.get("/search")
    # Potwierdza odrzucenie pustego hasła kodem 422.
    assert empty_response.status_code == 422
    # Potwierdza odrzucenie zapytania bez parametru q kodem 422.
    assert missing_response.status_code == 422
