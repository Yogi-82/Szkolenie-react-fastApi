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

  it("returns root, about, and contact metadata mapped from the model", () => {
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
  });

  it("delegates layout, home, about, and contact view models to the repository", () => {
    const model = SiteContentModel.getInstance();
    const mockRepo: SiteContentRepository = {
      getLayoutContent: jest.fn(() => model.getLayoutContent()),
      getHomeContent: jest.fn(() => model.getHomeContent()),
      getAboutContent: jest.fn(() => model.getAboutContent()),
      getContactContent: jest.fn(() => model.getContactContent()),
    };

    const controller = PageController.getInstance(mockRepo);

    expect(controller.getLayoutViewModel()).toEqual(model.getLayoutContent());
    expect(controller.getHomeViewModel()).toEqual(model.getHomeContent());
    expect(controller.getAboutViewModel()).toEqual(model.getAboutContent());
    expect(controller.getContactViewModel()).toEqual(model.getContactContent());

    expect(mockRepo.getLayoutContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getHomeContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getAboutContent).toHaveBeenCalledTimes(1);
    expect(mockRepo.getContactContent).toHaveBeenCalledTimes(1);
  });
});
