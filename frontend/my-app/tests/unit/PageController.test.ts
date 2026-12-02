import { PageController } from "@/controllers/PageController";
import { SiteContentModel } from "@/models/SiteContentModel";
import type { SiteContentRepository } from "@/models/types";

describe("PageController", () => {
  beforeEach(() => {
    PageController.resetInstance();
    SiteContentModel.resetInstance();
  });

  it("enforces the Singleton pattern across getInstance calls", () => {
    const first = PageController.getInstance();
    const second = PageController.getInstance();

    expect(first).toBe(second);
  });

  it("creates a fresh instance after resetInstance", () => {
    const first = PageController.getInstance();
    PageController.resetInstance();
    const second = PageController.getInstance();

    expect(first).not.toBe(second);
  });

  it("returns root, about, contact, and NASA metadata mapped from the model", () => {
    const controller = PageController.getInstance();

    expect(controller.getRootMetadata()).toEqual({
      title: {
        default: "PixelPlay Studio",
        template: "%s | PixelPlay Studio",
      },
      description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
    });

    expect(controller.getAboutMetadata()).toEqual({
      title: "O nas",
      description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
    });

    expect(controller.getContactMetadata()).toEqual({
      title: "Kontakt",
      description:
        "Skontaktuj się z naszym studiem gier mobilnych w sprawie współpracy lub wsparcia dla graczy.",
    });

    expect(controller.getNasaMetadata()).toEqual({
      title: "NASA",
      description:
        "Przeglądaj artykuły naukowe i zdjęcia kosmosu pobierane z API NASA.",
    });
  });

  it("delegates layout, home, about, contact, and NASA view models to the repository", () => {
    const model = SiteContentModel.getInstance();
    const mockRepo: SiteContentRepository = {
      getLayoutContent: jest.fn(() => model.getLayoutContent()),
      getHomeContent: jest.fn(() => model.getHomeContent()),
      getAboutContent: jest.fn(() => model.getAboutContent()),
      getContactContent: jest.fn(() => model.getContactContent()),
      getNasaContent: jest.fn(() => model.getNasaContent()),
    };

    const controller = PageController.getInstance(mockRepo);

    expect(controller.getLayoutViewModel()).toEqual(model.getLayoutContent());
    expect(controller.getHomeViewModel()).toEqual(model.getHomeContent());
    expect(controller.getAboutViewModel()).toEqual(model.getAboutContent());
    expect(controller.getContactViewModel()).toEqual(model.getContactContent());
    expect(controller.getNasaViewModel()).toEqual(model.getNasaContent());

    expect(mockRepo.getLayoutContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getHomeContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getAboutContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getContactContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getNasaContent).toHaveBeenCalledTimes(1);
  });
});
