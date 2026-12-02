import type {
  NasaArticleItem,
  NasaModalLabels,
  StatItem,
} from "@/models/types";

export abstract class NasaModalContent {
  protected readonly item: NasaArticleItem;
  protected readonly labels: NasaModalLabels;

  public constructor(item: NasaArticleItem, labels: NasaModalLabels) {
    this.item = item;
    this.labels = labels;
  }

  public getNasaId(): string {
    return this.item.nasaId;
  }

  public getTitle(): string {
    return this.item.title;
  }

  public getDateCreated(): string {
    return this.item.dateCreated;
  }

  public getKeywords(): readonly string[] {
    return this.item.keywords;
  }

  public getAssetManifestUrl(): string {
    return this.item.assetManifestUrl;
  }

  public getMetadataItems(): readonly StatItem[] {
    const entries: StatItem[] = [];
    if (this.item.center) {
      entries.push({
        label: this.labels.centerPrefix,
        value: this.item.center,
      });
    }
    if (this.item.creator) {
      entries.push({
        label: this.labels.creatorPrefix,
        value: this.item.creator,
      });
    }
    if (this.item.location) {
      entries.push({
        label: this.labels.locationPrefix,
        value: this.item.location,
      });
    }
    return entries;
  }

  public abstract getBadgeLabel(): string;
  public abstract getBodyText(): string;
  public abstract getImageUrl(): string | null;
}

export class NasaArticleModalContent extends NasaModalContent {
  public override getBadgeLabel(): string {
    return this.labels.articleBadge;
  }

  public override getBodyText(): string {
    return this.item.description;
  }

  public override getImageUrl(): string | null {
    return null;
  }
}

export class NasaPhotoModalContent extends NasaModalContent {
  public override getBadgeLabel(): string {
    return this.labels.photoBadge;
  }

  public override getBodyText(): string {
    return this.item.description;
  }

  public override getImageUrl(): string | null {
    return this.item.fullImageUrl;
  }
}
