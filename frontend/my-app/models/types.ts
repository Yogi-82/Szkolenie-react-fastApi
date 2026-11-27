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

export interface SiteContentRepository
  extends NavigationContentProvider,
    HomeContentProvider,
    AboutContentProvider,
    ContactContentProvider {}
