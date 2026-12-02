import { NasaApiModel } from "@/models/NasaApiModel";

describe("NasaApiModel", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    NasaApiModel.resetInstance();
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it("enforces the Singleton pattern across getInstance calls", () => {
    const first = NasaApiModel.getInstance();
    const second = NasaApiModel.getInstance();

    expect(first).toBe(second);
  });

  it("creates a fresh instance after resetInstance", () => {
    const first = NasaApiModel.getInstance();
    NasaApiModel.resetInstance();
    const second = NasaApiModel.getInstance();

    expect(first).not.toBe(second);
  });

  it("fetches encoded query with default and custom page and maps snake_case DTOs", async () => {
    const mockFetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        total_hits: 94,
        page: 2,
        has_prev: true,
        has_next: true,
        articles: [
          {
            nasa_id: "PIA06909",
            title: "Crab Nebula",
            description: "Supernova remnant in Taurus.",
            date_created: "2005-12-01",
            center: "JPL",
            creator: "Hubble",
            location: "Taurus",
            keywords: ["Nebula", "Supernova", "Supernova"],
            image_url: "https://images-assets.nasa.gov/crab_med.jpg",
            full_image_url: "https://images-assets.nasa.gov/crab_orig.jpg",
            asset_manifest_url: "https://images-assets.nasa.gov/manifest.json",
          },
        ],
      }),
    });
    global.fetch = mockFetch as unknown as typeof fetch;

    await NasaApiModel.getInstance().fetchArticles("Crab Nebula");
    const pagedResult = await NasaApiModel.getInstance().fetchArticles(
      "Crab Nebula",
      2
    );

    expect(mockFetch).toHaveBeenNthCalledWith(
      1,
      "/api/nasa/articles?q=Crab%20Nebula&page=1"
    );
    expect(mockFetch).toHaveBeenNthCalledWith(
      2,
      "/api/nasa/articles?q=Crab%20Nebula&page=2"
    );
    expect(pagedResult).toEqual({
      totalHits: 94,
      page: 2,
      hasPrev: true,
      hasNext: true,
      articles: [
        {
          nasaId: "PIA06909",
          title: "Crab Nebula",
          description: "Supernova remnant in Taurus.",
          dateCreated: "2005-12-01",
          center: "JPL",
          creator: "Hubble",
          location: "Taurus",
          keywords: ["Nebula", "Supernova"],
          imageUrl: "https://images-assets.nasa.gov/crab_med.jpg",
          fullImageUrl: "https://images-assets.nasa.gov/crab_orig.jpg",
          assetManifestUrl: "https://images-assets.nasa.gov/manifest.json",
        },
      ],
    });
  });

  it("throws an HTTP status error when backend response is not ok", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 404,
    }) as unknown as typeof fetch;

    await expect(
      NasaApiModel.getInstance().fetchArticles("UnknownXYZ")
    ).rejects.toThrow("HTTP 404");
  });
});
