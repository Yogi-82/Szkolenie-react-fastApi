# Definiuje klasę bazową Singleton gwarantującą jedną instancję na podklasę.
class Singleton:
    # Przechowuje słownik utworzonych instancji przypisanych do ich klas.
    _instances: dict[type, object] = {}

    # Nadpisuje tworzenie obiektu, aby zwracać jedną instancję danej klasy.
    def __new__(cls) -> "Singleton":
        # Sprawdza, czy dla klasy cls nie utworzono jeszcze żadnej instancji.
        if cls not in cls._instances:
            # Tworzy nowy obiekt przez super().__new__ i zapisuje dla cls.
            cls._instances[cls] = super().__new__(cls)
        # Zwraca zapisaną w słowniku jedyną instancję klasy cls.
        return cls._instances[cls]
