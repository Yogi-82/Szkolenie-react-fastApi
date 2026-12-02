import type {
  BackendNasaArticlesResponse,
  NasaArticleGateway,
  NasaSearchResult,
} from "@/models/types";

export class NasaApiModel implements NasaArticleGateway {
  private static instance: NasaApiModel | null = null;

  private constructor() {}

  public static getInstance(): NasaApiModel {
    if (NasaApiModel.instance === null) {
      NasaApiModel.instance = new NasaApiModel();
    }
    return NasaApiModel.instance;
  }

  public static resetInstance(): void {
    NasaApiModel.instance = null;
  }

  public async fetchArticles(
    query: string,
    page: number = 1
  ): Promise<NasaSearchResult> {
    const encodedQuery = encodeURIComponent(query);
    const response = await fetch(
      `/api/nasa/articles?q=${encodedQuery}&page=${page}`
    );
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as BackendNasaArticlesResponse;
    return {
      totalHits: data.total_hits,
      page: data.page,
      hasPrev: data.has_prev,
      hasNext: data.has_next,
      articles: data.articles.map((entry) => ({
        nasaId: entry.nasa_id,
        title: entry.title,
        description: entry.description,
        dateCreated: entry.date_created,
        center: entry.center,
        creator: entry.creator,
        location: entry.location,
        keywords: [...new Set(entry.keywords)],
        imageUrl: entry.image_url,
        fullImageUrl: entry.full_image_url,
        assetManifestUrl: entry.asset_manifest_url,
      })),
    };
  }
}
