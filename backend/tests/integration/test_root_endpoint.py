# Importuje klasę TestClient z FastAPI do wysyłania zapytań do aplikacji.
from fastapi.testclient import TestClient

# Importuje główną instancję aplikacji FastAPI do testu integracyjnego.
from app.main import app


# Sprawdza, czy GET / zwraca status 200 oraz czysty JSON bez styli.
def test_root_returns_json_greeting() -> None:
    # Tworzy klienta testowego powiązanego z aplikacją FastAPI.
    client = TestClient(app)
    # Wysyła żądanie HTTP GET pod ścieżkę główną /.
    response = client.get("/")
    # Potwierdza kod odpowiedzi HTTP 200 OK.
    assert response.status_code == 200
    # Potwierdza nagłówek Content-Type wskazujący czysty format JSON.
    assert response.headers["content-type"] == "application/json"
    # Potwierdza zawartość odpowiedzi JSON z polskim powitaniem.
    assert response.json() == {"message": "witaj świecie"}
