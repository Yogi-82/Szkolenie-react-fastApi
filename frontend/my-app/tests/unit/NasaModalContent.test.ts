import {
  NasaArticleModalContent,
  NasaModalContent,
  NasaPhotoModalContent,
} from "@/models/NasaModalContent";
import type { NasaArticleItem, NasaModalLabels } from "@/models/types";

const FULL_ARTICLE: NasaArticleItem = {
  nasaId: "PIA06909",
  title: "Kepler Supernova Remnant",
  description: "Detailed Hubble observation of the expanding remnant.",
  dateCreated: "2004-10-06",
  center: "JPL",
  creator: "NASA/ESA",
  location: "Deep Space",
  keywords: ["Supernova", "Hubble"],
  imageUrl: "https://images-assets.nasa.gov/PIA06909~medium.jpg",
  fullImageUrl: "https://images-assets.nasa.gov/PIA06909~orig.jpg",
  assetManifestUrl: "https://images-assets.nasa.gov/PIA06909/collection.json",
};

const SPARSE_ARTICLE: NasaArticleItem = {
  nasaId: "",
  title: "Minimal Entry",
  description: "Short body.",
  dateCreated: "2020-01-01",
  center: "",
  creator: "",
  location: "",
  keywords: [],
  imageUrl: "https://images-assets.nasa.gov/min.jpg",
  fullImageUrl: "https://images-assets.nasa.gov/min.jpg",
  assetManifestUrl: "",
};

const SAMPLE_LABELS: NasaModalLabels = {
  articleBadge: "Artykuł NASA",
  photoBadge: "Zdjęcie w pełnej jakości",
  closeLabel: "Zamknij",
  centerPrefix: "Ośrodek",
  creatorPrefix: "Autor",
  locationPrefix: "Lokalizacja",
  manifestLinkLabel: "Manifest zasobu JSON",
};

describe("Polymorphic NasaModalContent", () => {
  it("exposes article reading behavior and full metadata via NasaArticleModalContent", () => {
    const modal: NasaModalContent = new NasaArticleModalContent(
      FULL_ARTICLE,
      SAMPLE_LABELS
    );

    expect(modal.getBadgeLabel()).toBe("Artykuł NASA");
    expect(modal.getNasaId()).toBe("PIA06909");
    expect(modal.getTitle()).toBe("Kepler Supernova Remnant");
    expect(modal.getDateCreated()).toBe("2004-10-06");
    expect(modal.getBodyText()).toBe(
      "Detailed Hubble observation of the expanding remnant."
    );
    expect(modal.getImageUrl()).toBeNull();
    expect(modal.getKeywords()).toEqual(["Supernova", "Hubble"]);
    expect(modal.getAssetManifestUrl()).toBe(
      "https://images-assets.nasa.gov/PIA06909/collection.json"
    );
    expect(modal.getMetadataItems()).toEqual([
      { label: "Ośrodek", value: "JPL" },
      { label: "Autor", value: "NASA/ESA" },
      { label: "Lokalizacja", value: "Deep Space" },
    ]);
  });

  it("exposes high-resolution photo behavior and skips blank metadata via NasaPhotoModalContent", () => {
    const fullPhotoModal: NasaModalContent = new NasaPhotoModalContent(
      FULL_ARTICLE,
      SAMPLE_LABELS
    );
    const sparsePhotoModal: NasaModalContent = new NasaPhotoModalContent(
      SPARSE_ARTICLE,
      SAMPLE_LABELS
    );

    expect(fullPhotoModal.getBadgeLabel()).toBe("Zdjęcie w pełnej jakości");
    expect(fullPhotoModal.getImageUrl()).toBe(
      "https://images-assets.nasa.gov/PIA06909~orig.jpg"
    );
    expect(fullPhotoModal.getBodyText()).toBe(
      "Detailed Hubble observation of the expanding remnant."
    );
    expect(sparsePhotoModal.getMetadataItems()).toEqual([]);
    expect(sparsePhotoModal.getAssetManifestUrl()).toBe("");
    expect(sparsePhotoModal.getKeywords()).toEqual([]);
  });
});
