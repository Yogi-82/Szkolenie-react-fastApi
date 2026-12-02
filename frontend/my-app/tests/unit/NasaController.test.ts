import { NasaController } from "@/controllers/NasaController";
import { NasaApiModel } from "@/models/NasaApiModel";
import {
  NasaArticleModalContent,
  NasaPhotoModalContent,
} from "@/models/NasaModalContent";
import type {
  NasaArticleGateway,
  NasaArticleItem,
  NasaModalLabels,
  NasaSearchResult,
} from "@/models/types";

const ITEM: NasaArticleItem = {
  nasaId: "SN1",
  title: "Supernova",
  description: "Explosion of a massive star.",
  dateCreated: "2020-01-15",
  center: "GSFC",
  creator: "NASA",
  location: "Space",
  keywords: ["Supernova"],
  imageUrl: "https://images-assets.nasa.gov/sn.jpg",
  fullImageUrl: "https://images-assets.nasa.gov/sn_orig.jpg",
  assetManifestUrl: "https://images-assets.nasa.gov/sn/collection.json",
};

const SEARCH_RESULT: NasaSearchResult = {
  totalHits: 15,
  page: 1,
  hasPrev: false,
  hasNext: true,
  articles: [ITEM],
};

const LABELS: NasaModalLabels = {
  articleBadge: "Artykuł NASA",
  photoBadge: "Zdjęcie w pełnej jakości",
  closeLabel: "Zamknij",
  centerPrefix: "Ośrodek",
  creatorPrefix: "Autor",
  locationPrefix: "Lokalizacja",
  manifestLinkLabel: "Manifest zasobu JSON",
};

describe("NasaController", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    NasaController.resetInstance();
    NasaApiModel.resetInstance();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("enforces the Singleton pattern across getInstance calls", () => {
    const first = NasaController.getInstance();
    const second = NasaController.getInstance();

    expect(first).toBe(second);
  });

  it("creates a fresh instance after resetInstance", () => {
    const first = NasaController.getInstance();
    NasaController.resetInstance();
    const second = NasaController.getInstance();

    expect(first).not.toBe(second);
  });

  it("uses NasaApiModel by default when no custom gateway is passed", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        total_hits: 15,
        page: 1,
        has_prev: false,
        has_next: true,
        articles: [
          {
            nasa_id: "SN1",
            title: "Supernova",
            description: "Explosion of a massive star.",
            date_created: "2020-01-15",
            center: "GSFC",
            creator: "NASA",
            location: "Space",
            keywords: ["Supernova"],
            image_url: "https://images-assets.nasa.gov/sn.jpg",
            full_image_url: "https://images-assets.nasa.gov/sn_orig.jpg",
            asset_manifest_url:
              "https://images-assets.nasa.gov/sn/collection.json",
          },
        ],
      }),
    }) as unknown as typeof fetch;

    const results = await NasaController.getInstance().searchArticles("Mars");

    expect(results).toEqual(SEARCH_RESULT);
  });

  it("trims non-empty queries and forwards default and explicit page to gateway", async () => {
    const mockGateway: NasaArticleGateway = {
      fetchArticles: jest.fn().mockResolvedValue(SEARCH_RESULT),
    };

    const controller = NasaController.getInstance(mockGateway);
    await controller.searchArticles("  Supernova  ");
    const results = await controller.searchArticles("  Supernova  ", 3);

    expect(mockGateway.fetchArticles).toHaveBeenNthCalledWith(
      1,
      "Supernova",
      1
    );
    expect(mockGateway.fetchArticles).toHaveBeenNthCalledWith(
      2,
      "Supernova",
      3
    );
    expect(results).toEqual(SEARCH_RESULT);
  });

  it("returns an empty result without calling gateway when query is blank", async () => {
    const mockGateway: NasaArticleGateway = {
      fetchArticles: jest.fn(),
    };

    const controller = NasaController.getInstance(mockGateway);
    const results = await controller.searchArticles("   ", 2);

    expect(mockGateway.fetchArticles).not.toHaveBeenCalled();
    expect(results).toEqual({
      totalHits: 0,
      page: 1,
      hasPrev: false,
      hasNext: false,
      articles: [],
    });
  });

  it("creates polymorphic article and photo modal instances", () => {
    const controller = NasaController.getInstance();

    const articleModal = controller.createArticleModal(ITEM, LABELS);
    const photoModal = controller.createPhotoModal(ITEM, LABELS);

    expect(articleModal).toBeInstanceOf(NasaArticleModalContent);
    expect(articleModal.getImageUrl()).toBeNull();
    expect(photoModal).toBeInstanceOf(NasaPhotoModalContent);
    expect(photoModal.getImageUrl()).toBe(
      "https://images-assets.nasa.gov/sn_orig.jpg"
    );
  });
});
