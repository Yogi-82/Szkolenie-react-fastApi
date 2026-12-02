# Importuje klasę BaseModel z Pydantic do walidacji schematów artykułów.
from pydantic import BaseModel


# Definiuje model NasaArticle opisujący artykuł i zdjęcie pobrane z NASA.
class NasaArticle(BaseModel):
    # Deklaruje pole nasa_id przechowujące unikalny identyfikator zasobu.
    nasa_id: str
    # Deklaruje pole title przechowujące tytuł artykułu z bazy NASA.
    title: str
    # Deklaruje pole description zawierające pełną treść opisu artykułu.
    description: str
    # Deklaruje pole date_created zawierające datę utworzenia materiału.
    date_created: str
    # Deklaruje pole center przechowujące skrót ośrodka badawczego NASA.
    center: str
    # Deklaruje pole creator zawierające autora lub zespół naukowy zdjęcia.
    creator: str
    # Deklaruje pole location przechowujące lokalizację powiązaną z zasobem.
    location: str
    # Deklaruje pole keywords przechowujące listę słów kluczowych zasobu.
    keywords: list[str]
    # Deklaruje pole image_url zawierające link do podglądu zdjęcia.
    image_url: str
    # Deklaruje pole full_image_url zawierające link do pełnej jakości.
    full_image_url: str
    # Deklaruje pole asset_manifest_url prowadzące do manifestu kolekcji.
    asset_manifest_url: str


# Definiuje model NasaArticles opakowujący wyniki oraz dane stronicowania.
class NasaArticles(BaseModel):
    # Deklaruje pole total_hits określające łączną liczbę trafień w NASA.
    total_hits: int
    # Deklaruje pole page określające numer aktualnie pobranej strony.
    page: int
    # Deklaruje pole has_prev informujące o dostępności poprzedniej strony.
    has_prev: bool
    # Deklaruje pole has_next informujące o dostępności następnej strony.
    has_next: bool
    # Deklaruje pole articles przechowujące listę obiektów NasaArticle.
    articles: list[NasaArticle]
