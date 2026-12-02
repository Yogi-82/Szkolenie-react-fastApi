export interface LinkItem {
  readonly label: string;
  readonly href: string;
}

export interface ActionItem extends LinkItem {
  readonly variant: "primary" | "secondary";
  readonly external: boolean;
  readonly iconSrc?: string;
  readonly iconAlt?: string;
}

export interface StatItem {
  readonly label: string;
  readonly value: string;
}

export interface ContactDetail {
  readonly label: string;
  readonly value: string;
  readonly href?: string;
}

export interface NasaArticleItem {
  readonly nasaId: string;
  readonly title: string;
  readonly description: string;
  readonly dateCreated: string;
  readonly center: string;
  readonly creator: string;
  readonly location: string;
  readonly keywords: readonly string[];
  readonly imageUrl: string;
  readonly fullImageUrl: string;
  readonly assetManifestUrl: string;
}

export interface NasaSearchResult {
  readonly totalHits: number;
  readonly page: number;
  readonly hasPrev: boolean;
  readonly hasNext: boolean;
  readonly articles: readonly NasaArticleItem[];
}

export interface BackendNasaArticleDto {
  readonly nasa_id: string;
  readonly title: string;
  readonly description: string;
  readonly date_created: string;
  readonly center: string;
  readonly creator: string;
  readonly location: string;
  readonly keywords: readonly string[];
  readonly image_url: string;
  readonly full_image_url: string;
  readonly asset_manifest_url: string;
}

export interface BackendNasaArticlesResponse {
  readonly total_hits: number;
  readonly page: number;
  readonly has_prev: boolean;
  readonly has_next: boolean;
  readonly articles: readonly BackendNasaArticleDto[];
}

export interface NasaModalLabels {
  readonly articleBadge: string;
  readonly photoBadge: string;
  readonly closeLabel: string;
  readonly centerPrefix: string;
  readonly creatorPrefix: string;
  readonly locationPrefix: string;
  readonly manifestLinkLabel: string;
}

export interface LayoutContent {
  readonly brandName: string;
  readonly defaultTitle: string;
  readonly titleTemplate: string;
  readonly description: string;
  readonly navigationLabel: string;
  readonly navigationLinks: readonly LinkItem[];
}

export interface HomePageContent {
  readonly logoAlt: string;
  readonly logoSrc: string;
  readonly headingPrefix: string;
  readonly highlightedFile: string;
  readonly descriptionStart: string;
  readonly templatesLink: LinkItem;
  readonly descriptionMiddle: string;
  readonly learnLink: LinkItem;
  readonly primaryAction: ActionItem;
  readonly secondaryAction: ActionItem;
}

export interface AboutPageContent {
  readonly metadataTitle: string;
  readonly metadataDescription: string;
  readonly badgeLabel: string;
  readonly routeTag: string;
  readonly heading: string;
  readonly descriptionStart: string;
  readonly firstPlatform: string;
  readonly descriptionConnector: string;
  readonly secondPlatform: string;
  readonly descriptionEnd: string;
  readonly statsAriaLabel: string;
  readonly stats: readonly StatItem[];
  readonly actions: readonly ActionItem[];
}

export interface ContactPageContent {
  readonly metadataTitle: string;
  readonly metadataDescription: string;
  readonly badgeLabel: string;
  readonly routeTag: string;
  readonly heading: string;
  readonly descriptionStart: string;
  readonly aboutLinkLabel: string;
  readonly aboutLinkHref: string;
  readonly descriptionEnd: string;
  readonly detailsAriaLabel: string;
  readonly details: readonly ContactDetail[];
  readonly backAction: ActionItem;
}

export interface NasaPageContent {
  readonly metadataTitle: string;
  readonly metadataDescription: string;
  readonly badgeLabel: string;
  readonly routeTag: string;
  readonly heading: string;
  readonly description: string;
  readonly defaultQuery: string;
  readonly searchInputLabel: string;
  readonly searchPlaceholder: string;
  readonly searchButtonLabel: string;
  readonly loadingMessage: string;
  readonly emptyErrorMessage: string;
  readonly totalHitsLabel: string;
  readonly pageLabel: string;
  readonly prevPageLabel: string;
  readonly nextPageLabel: string;
  readonly readArticleButtonLabel: string;
  readonly viewPhotoButtonLabel: string;
  readonly modalLabels: NasaModalLabels;
  readonly backAction: ActionItem;
}

export interface NasaArticleGateway {
  fetchArticles(query: string, page?: number): Promise<NasaSearchResult>;
}

export interface NavigationContentProvider {
  getLayoutContent(): LayoutContent;
}

export interface HomeContentProvider {
  getHomeContent(): HomePageContent;
}

export interface AboutContentProvider {
  getAboutContent(): AboutPageContent;
}

export interface ContactContentProvider {
  getContactContent(): ContactPageContent;
}

export interface NasaContentProvider {
  getNasaContent(): NasaPageContent;
}

export interface SiteContentRepository
  extends NavigationContentProvider,
    HomeContentProvider,
    AboutContentProvider,
    ContactContentProvider,
    NasaContentProvider {}
