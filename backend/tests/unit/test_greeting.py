# Importuje moduł pytest do sprawdzania wyjątków w testach jednostkowych.
import pytest

# Importuje wyjątek ValidationError z Pydantic do testów walidacji schematu.
from pydantic import ValidationError

# Importuje kontroler GreetingController do testowania wzorca Singleton.
from app.controllers.greeting_controller import GreetingController

# Importuje klasę bazową Singleton do czyszczenia rejestru instancji w teście.
from app.controllers.singleton import Singleton

# Importuje model Greeting do sprawdzenia pól oraz serializacji do słownika.
from app.models.greeting import Greeting

# Importuje funkcję widoku read_root do bezpośredniego przetestowania widoku.
from app.views.greeting_view import read_root


# Sprawdza, czy model Greeting przechowuje tekst i serializuje go do słownika.
def test_greeting_model_holds_message() -> None:
    # Tworzy instancję modelu Greeting z oczekiwaną treścią powitania.
    greeting = Greeting(message="witaj świecie")
    # Potwierdza, że pole message zawiera oczekiwany polski tekst powitania.
    assert greeting.message == "witaj świecie"
    # Potwierdza, że model_dump zwraca dokładny słownik odpowiedzi JSON.
    assert greeting.model_dump() == {"message": "witaj świecie"}


# Sprawdza, czy pominięcie pola message zgłasza wyjątek ValidationError.
def test_greeting_model_requires_string_message() -> None:
    # Oczekuje zgłoszenia błędu walidacji przy wywołaniu bez argumentów.
    with pytest.raises(ValidationError):
        # Wywołuje konstruktor Greeting bez wymaganego pola message.
        Greeting()


# Sprawdza, czy GreetingController zawsze zwraca tę samą instancję Singleton.
def test_greeting_controller_is_singleton() -> None:
    # Czyści zapisane instancje Singleton, aby przetestować alokację od zera.
    Singleton._instances.clear()
    # Tworzy pierwsze odwołanie do kontrolera GreetingController.
    first = GreetingController()
    # Tworzy drugie odwołanie do kontrolera GreetingController.
    second = GreetingController()
    # Potwierdza, że obiekt jest instancją klasy GreetingController.
    assert isinstance(first, GreetingController)
    # Potwierdza, że oba wywołania zwróciły dokładnie ten sam obiekt w pamięci.
    assert first is second


# Sprawdza, czy metoda get_greeting zwraca poprawny obiekt modelu Greeting.
def test_greeting_controller_returns_expected_greeting() -> None:
    # Pobiera instancję kontrolera GreetingController.
    controller = GreetingController()
    # Wywołuje metodę get_greeting generującą powitanie.
    result = controller.get_greeting()
    # Potwierdza, że zwrócony obiekt jest typu Greeting.
    assert isinstance(result, Greeting)
    # Potwierdza zgodność treści powitania z oczekiwaną wartością.
    assert result.message == "witaj świecie"


# Sprawdza, czy funkcja widoku read_root zwraca powitanie z kontrolera.
def test_read_root_view_returns_greeting() -> None:
    # Wywołuje funkcję widoku read_root bezpośrednio.
    result = read_root()
    # Potwierdza, że funkcja widoku zwraca instancję modelu Greeting.
    assert isinstance(result, Greeting)
    # Potwierdza, że pole message ma wartość witaj świecie.
    assert result.message == "witaj świecie"
