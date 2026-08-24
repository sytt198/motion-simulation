import { describe, expect, it } from "vitest";
import { staticAssetPath } from "../lib/static-asset-path";

describe("staticAssetPath", () => {
  it("prefixes public images for a repository-hosted GitHub Pages site", () => {
    expect(staticAssetPath("/images/02.jpg", "/motion-simulation")).toBe(
      "/motion-simulation/images/02.jpg",
    );
  });
});
