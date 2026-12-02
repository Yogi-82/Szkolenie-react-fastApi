# Importuje klasę bazową Singleton zapewniającą jedną instancję kontrolera.
from app.controllers.singleton import Singleton

# Importuje model Greeting używany do zbudowania odpowiedzi powitalnej.
from app.models.greeting import Greeting


# Definiuje klasę GreetingController dziedziczącą wzorzec Singleton.
class GreetingController(Singleton):
    # Definiuje metodę get_greeting zwracającą obiekt modelu Greeting.
    def get_greeting(self) -> Greeting:
        # Tworzy i zwraca obiekt Greeting z tekstem powitania po polsku.
        return Greeting(message="witaj świecie")
