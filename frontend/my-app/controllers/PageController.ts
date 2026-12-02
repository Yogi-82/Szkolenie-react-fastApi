import type { Metadata } from "next";
import { SiteContentModel } from "@/models/SiteContentModel";
import type {
  AboutPageContent,
  ContactPageContent,
  HomePageContent,
  LayoutContent,
  NasaPageContent,
  SiteContentRepository,
} from "@/models/types";

export class PageController {
  private static instance: PageController | null = null;
  private readonly repository: SiteContentRepository;

  private constructor(repository: SiteContentRepository) {
    this.repository = repository;
  }

  public static getInstance(
    repository: SiteContentRepository = SiteContentModel.getInstance()
  ): PageController {
    if (PageController.instance === null) {
      PageController.instance = new PageController(repository);
    }
    return PageController.instance;
  }

  public static resetInstance(): void {
    PageController.instance = null;
  }

  public getRootMetadata(): Metadata {
    const layout = this.repository.getLayoutContent();
    return {
      title: {
        default: layout.defaultTitle,
        template: layout.titleTemplate,
      },
      description: layout.description,
    };
  }

  public getAboutMetadata(): Metadata {
    const about = this.repository.getAboutContent();
    return {
      title: about.metadataTitle,
      description: about.metadataDescription,
    };
  }

  public getContactMetadata(): Metadata {
    const contact = this.repository.getContactContent();
    return {
      title: contact.metadataTitle,
      description: contact.metadataDescription,
    };
  }

  public getNasaMetadata(): Metadata {
    const nasa = this.repository.getNasaContent();
    return {
      title: nasa.metadataTitle,
      description: nasa.metadataDescription,
    };
  }

  public getLayoutViewModel(): LayoutContent {
    return this.repository.getLayoutContent();
  }

  public getHomeViewModel(): HomePageContent {
    return this.repository.getHomeContent();
  }

  public getAboutViewModel(): AboutPageContent {
    return this.repository.getAboutContent();
  }

  public getContactViewModel(): ContactPageContent {
    return this.repository.getContactContent();
  }

  public getNasaViewModel(): NasaPageContent {
    return this.repository.getNasaContent();
  }
}
