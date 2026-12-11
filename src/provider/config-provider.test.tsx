import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ConfigProvider } from "./config-provider";

const root = document.documentElement;
const primary = () => root.style.getPropertyValue("--primary");

describe("ConfigProvider", () => {
  beforeEach(() => {
    root.className = "";
    root.removeAttribute("style");
  });

  it("applies darkToken over token in dark mode", () => {
    render(
      <ConfigProvider mode="dark" theme={{ token: { primary: "red", chart1: "blue" }, darkToken: { primary: "pink" } }}>
        x
      </ConfigProvider>,
    );
    expect(root.classList.contains("dark")).toBe(true);
    expect(primary()).toBe("pink");
    expect(root.style.getPropertyValue("--chart-1")).toBe("blue");
  });

  it("lets a nested provider follow the parent's mode", () => {
    render(
      <ConfigProvider mode="dark">
        <ConfigProvider theme={{ token: { primary: "red" }, darkToken: { primary: "pink" } }}>x</ConfigProvider>
      </ConfigProvider>,
    );
    expect(root.classList.contains("dark")).toBe(true);
    expect(primary()).toBe("pink");
  });

  it("restores the outer provider's tokens when a nested one unmounts", () => {
    const { rerender } = render(
      <ConfigProvider theme={{ token: { primary: "red" } }}>
        <ConfigProvider theme={{ token: { primary: "blue" } }}>x</ConfigProvider>
      </ConfigProvider>,
    );
    expect(primary()).toBe("blue");
    rerender(<ConfigProvider theme={{ token: { primary: "red" } }}>x</ConfigProvider>);
    expect(primary()).toBe("red");
  });
});
