import { NasaApiModel } from "@/models/NasaApiModel";
import {
  NasaArticleModalContent,
  NasaModalContent,
  NasaPhotoModalContent,
} from "@/models/NasaModalContent";
import type {
  NasaArticleGateway,
  NasaArticleItem,
  NasaModalLabels,
  NasaSearchResult,
} from "@/models/types";

export class NasaController {
  private static instance: NasaController | null = null;
  private readonly gateway: NasaArticleGateway;

  private constructor(gateway: NasaArticleGateway) {
    this.gateway = gateway;
  }

  public static getInstance(
    gateway: NasaArticleGateway = NasaApiModel.getInstance()
  ): NasaController {
    if (NasaController.instance === null) {
      NasaController.instance = new NasaController(gateway);
    }
    return NasaController.instance;
  }

  public static resetInstance(): void {
    NasaController.instance = null;
  }

  public async searchArticles(
    query: string,
    page: number = 1
  ): Promise<NasaSearchResult> {
    const trimmed = query.trim();
    if (!trimmed) {
      return {
        totalHits: 0,
        page: 1,
        hasPrev: false,
        hasNext: false,
        articles: [],
      };
    }
    return this.gateway.fetchArticles(trimmed, page);
  }

  public createArticleModal(
    item: NasaArticleItem,
    labels: NasaModalLabels
  ): NasaModalContent {
    return new NasaArticleModalContent(item, labels);
  }

  public createPhotoModal(
    item: NasaArticleItem,
    labels: NasaModalLabels
  ): NasaModalContent {
    return new NasaPhotoModalContent(item, labels);
  }
}
