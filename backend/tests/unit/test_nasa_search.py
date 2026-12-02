# Importuje typ Any z typing do opisu testowych słowników i argumentów.
from typing import Any

# Importuje bibliotekę httpx do symulowania błędów połączenia HTTP.
import httpx

# Importuje moduł pytest do obsługi asercji wyjątków oraz monkeypatch.
import pytest

# Importuje wyjątek HTTPException z FastAPI do weryfikacji kodów błędów.
from fastapi import HTTPException

# Importuje wyjątek ValidationError z Pydantic do testów modelu NasaImage.
from pydantic import ValidationError

# Importuje GreetingController do sprawdzenia rozdzielności klas Singleton.
from app.controllers.greeting_controller import GreetingController

# Importuje NasaController do testów pobierania i parsowania kolekcji NASA.
from app.controllers.nasa_controller import NasaController

# Importuje klasę Singleton do czyszczenia bufora instancji przed testem.
from app.controllers.singleton import Singleton

# Importuje model NasaImage do weryfikacji schematu odpowiedzi JSON.
from app.models.nasa_image import NasaImage

# Importuje funkcję widoku search_nasa_image do testu delegacji zapytania.
from app.views.nasa_view import search_nasa_image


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


# Sprawdza przekazanie poprawnego URL, parametru q oraz limitu czasu do httpx.
def test_fetch_payload_passes_expected_request_arguments(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Tworzy słownik do przechwycenia argumentów przekazanych do httpx.get.
    captured: dict[str, Any] = {}
    # Definiuje przykładową pustą kolekcję zwracaną przez udawane API NASA.
    expected_payload = {"collection": {"items": []}}
    # Tworzy obiekt DummyResponse z przygotowanym słownikiem odpowiedzi.
    dummy = DummyResponse(expected_payload)

    # Definiuje funkcję zastępującą httpx.get i zapisującą jej argumenty.
    def fake_get(url: str, **kwargs: Any) -> DummyResponse:
        # Zapisuje przekazany adres URL zapytania.
        captured["url"] = url
        # Zapisuje nazwane argumenty wywołania (params oraz timeout).
        captured["kwargs"] = kwargs
        # Zwraca przygotowaną odpowiedź testową.
        return dummy

    # Podmienia funkcję httpx.get na fake_get na czas trwania testu.
    monkeypatch.setattr(httpx, "get", fake_get)
    # Wywołuje pobieranie danych dla przykładowego hasła Supernova.
    result = NasaController().fetch_payload("Supernova")
    # Potwierdza użycie dokładnego adresu wyszukiwarki NASA API.
    assert captured["url"] == "https://images-api.nasa.gov/search"
    # Potwierdza przekazanie parametru q oraz limitu czasu 10 sekund.
    assert captured["kwargs"] == {
        "params": {"q": "Supernova"},
        "timeout": 10.0,
    }
    # Potwierdza wywołanie metody raise_for_status na odpowiedzi HTTP.
    assert dummy.status_checked is True
    # Potwierdza zwrócenie sparsowanego słownika JSON.
    assert result == expected_payload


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


# Sprawdza przechodzenie po zagnieżdżonych kolekcjach i pomijanie wideo.
def test_extract_image_url_reads_nested_collections() -> None:
    # Definiuje oczekiwany bezpośredni link do zdjęcia z poprawnego wpisu.
    expected_url = (
        "https://images-assets.nasa.gov/image/PIA06909/PIA06909~medium.jpg"
    )
    # Buduje zagnieżdżoną strukturę JSON testującą wszystkie gałęzie warunków.
    payload: dict[str, Any] = {
        "collection": {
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
                    "data": [{}, {"media_type": "image"}],
                    "links": [
                        {"rel": "captions", "href": "https://bad/caps.vtt"},
                        {"render": "image", "href": ""},
                        {"render": "image", "href": expected_url},
                    ],
                },
            ]
        }
    }
    # Wyciąga adres zdjęcia za pomocą metody extract_image_url.
    result = NasaController().extract_image_url(payload)
    # Potwierdza zwrócenie właściwego linku do pliku graficznego.
    assert result == expected_url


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


# Sprawdza, czy widok search_nasa_image przekazuje hasło do kontrolera.
def test_search_nasa_image_view_delegates_query(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # Podmienia metodę fetch_payload, aby zwracała testową kolekcję dla hasła.
    monkeypatch.setattr(
        NasaController,
        "fetch_payload",
        lambda self, q: {
            "collection": {
                "items": [
                    {
                        "data": [{"media_type": "image"}],
                        "links": [
                            {
                                "render": "image",
                                "href": f"https://img.nasa/{q}.jpg",
                            }
                        ],
                    }
                ]
            }
        },
    )
    # Wywołuje funkcję widoku bezpośrednio dla hasła Mars.
    result = search_nasa_image(q="Mars")
    # Potwierdza, że wynik jest obiektem modelu NasaImage.
    assert isinstance(result, NasaImage)
    # Potwierdza, że zwrócony link odpowiada wyszukiwanemu hasłu Mars.
    assert result.image_url == "https://img.nasa/Mars.jpg"
